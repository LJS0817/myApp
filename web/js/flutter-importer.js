/**
 * ISMA STUDIO — Legacy Flutter Local Data Importer
 *
 * 기존 Flutter 앱(UserData_Recipe, UserData_Beauty, UserData_Oil)에서
 * 로컬 기기에 저장되던 .txt / .csv 파일을 브라우저에서 즉시 파싱하여
 * 웹/서버 DB 포맷(oils, recipes)으로 변환합니다.
 *
 * 지원 포맷 (lib/mng/DataMng.dart, OilMng.dart 기준):
 *  1) v2 레시피 (? 구분자): 비누(COLD/HOT/PASTE, 50% 비누화수 '-' 접두사 포함) 및 화장품(SKIN/ESSENCE/LOTION/CREAM)
 *  2) 구버전 레시피 (nul 포함 멀티라인 CSV)
 *  3) 사용자 오일 CSV/TXT (13컬럼 또는 선행 ID 포함 14컬럼)
 */
(function (global) {
  'use strict';

  const TYPE_MAP = {
    0: { category: 'soap', type: 'COLD' },
    1: { category: 'soap', type: 'HOT' },
    2: { category: 'soap', type: 'PASTE' },
    3: { category: 'cosmetic', type: 'SKIN' },
    4: { category: 'cosmetic', type: 'ESSENCE' },
    5: { category: 'cosmetic', type: 'LOTION' },
    6: { category: 'cosmetic', type: 'CREAM' },
  };

  const SKIN_TYPES = ['MINGAM', 'GUN', 'ATOPI', 'JOONG', 'JI', 'YEO'];

  function stripBom(text) {
    return typeof text === 'string' ? text.replace(/^\uFEFF/, '') : '';
  }

  function normalizeDate(raw) {
    const s = String(raw || '').trim();
    const m = s.match(/(\d{4})[-./](\d{1,2})[-./](\d{1,2})/);
    if (m) {
      return `${m[1]}-${m[2].padStart(2, '0')}-${m[3].padStart(2, '0')}`;
    }
    return new Date().toISOString().slice(0, 10);
  }

  function parseNumberMap(mapStr) {
    const out = {};
    if (!mapStr) return out;
    const re = /(-?\d+)\s*:\s*([-+]?\d*\.?\d+)/g;
    let m;
    while ((m = re.exec(mapStr)) !== null) {
      out[Number(m[1])] = Number(m[2]);
    }
    return out;
  }

  function splitDartListOfMaps(listStr) {
    const blocks = [];
    if (!listStr) return blocks;
    let depth = 0;
    let start = -1;
    for (let i = 0; i < listStr.length; i++) {
      const ch = listStr[i];
      if (ch === '{') {
        if (depth === 0) start = i + 1;
        depth++;
      } else if (ch === '}') {
        depth--;
        if (depth === 0 && start >= 0) {
          blocks.push(listStr.slice(start, i));
          start = -1;
        }
      }
    }
    return blocks;
  }

  function parseDartIntStringMap(innerStr) {
    const entries = [];
    if (!innerStr || !innerStr.trim()) return entries;

    // Locate all `(-?\d+):` keys at top level of the map body
    const keyRe = /(?:^|,\s*)(-?\d+)\s*:\s*/g;
    const matches = [];
    let m;
    while ((m = keyRe.exec(innerStr)) !== null) {
      matches.push({
        key: Number(m[1]),
        matchStart: m.index,
        valStart: m.index + m[0].length,
      });
    }

    for (let i = 0; i < matches.length; i++) {
      const cur = matches[i];
      const end = i + 1 < matches.length ? matches[i + 1].matchStart : innerStr.length;
      const value = innerStr.slice(cur.valStart, end).trim();
      entries.push({ key: cur.key, value });
    }
    return entries;
  }

  function parseBacktickItem(rawVal) {
    const parts = String(rawVal || '').split('`');
    const weight = parseFloat(parts[0]);
    const name = (parts[1] || '').trim();
    const extra = parts[2] !== undefined ? parseFloat(parts[2]) : null;
    return {
      weight: Number.isFinite(weight) ? weight : 0,
      name,
      extra: Number.isFinite(extra) ? extra : null,
    };
  }

  function mapFlutterOilId(flutterKey) {
    // Flutter default_oils uses 0-based keys (0..73), web default-data.js uses 1-based IDs (1..74)
    if (flutterKey >= 0 && flutterKey < 74) {
      return flutterKey + 1;
    }
    if (flutterKey >= 74 && flutterKey < 100000) {
      return flutterKey + 1;
    }
    return null;
  }

  function parseV2Recipe(text, fileName) {
    const parts = text.split('?');
    if (parts.length < 6) return null;

    const name = (parts[0] || '').trim() || (fileName ? fileName.replace(/\.(txt|csv)$/i, '') : '가져온 레시피');
    const typeRaw = (parts[1] || '').trim();
    if (!/^-?\d+$/.test(typeRaw)) return null;

    let isLyeWater = typeRaw.startsWith('-');
    const typeIdx = Math.abs(parseInt(typeRaw, 10));
    const typeInfo = TYPE_MAP[typeIdx];
    if (!typeInfo) return null;

    const date = normalizeDate(parts[2]);
    const weightsRaw = (parts[3] || '').trim();
    const values = parseNumberMap(parts[4] || '');
    const mapBlocks = splitDartListOfMaps(parts[5] || '');
    const memo = (parts[6] || '').replace(/\|/g, '\n').trim();

    if (typeInfo.category === 'soap') {
      if (typeInfo.type === 'HOT') isLyeWater = false;
      const defaultWater = typeInfo.type === 'COLD' ? (isLyeWater ? 30 : 33) : typeInfo.type === 'PASTE' ? (isLyeWater ? 30 : 33) : 33;
      const defaultPurity = isLyeWater ? 49 : 100;

      const baseOils = parseDartIntStringMap(mapBlocks[0] || []).map(({ key, value }) => {
        const item = parseBacktickItem(value);
        const oilId = mapFlutterOilId(key);
        return oilId ? { oilId, weight: item.weight } : null;
      }).filter(Boolean);

      const superfats = parseDartIntStringMap(mapBlocks[1] || []).map(({ key, value }) => {
        const item = parseBacktickItem(value);
        const oilId = mapFlutterOilId(key);
        return oilId ? { oilId, weight: item.weight } : null;
      }).filter(Boolean);

      const additives = parseDartIntStringMap(mapBlocks[2] || []).map(({ value }) => {
        const item = parseBacktickItem(value);
        return { name: item.name, weight: item.weight };
      });

      return {
        category: 'soap',
        name,
        date,
        soapType: typeInfo.type,
        isLyeWater,
        params: {
          lyePurity: values[0] !== undefined ? values[0] : defaultPurity,
          lyeCount: values[1] !== undefined ? values[1] : 100,
          waterPct: values[2] !== undefined ? values[2] : defaultWater,
          pureSoapPct: values[3] !== undefined ? values[3] : 55,
          glycerinePct: values[4] !== undefined ? values[4] : 12,
          sugarPct: values[5] !== undefined ? values[5] : 20,
          solventPct: values[6] !== undefined ? values[6] : 45,
          ethanolPct: values[7] !== undefined ? values[7] : 40,
        },
        oils: baseOils,
        superfats,
        additives,
        memo,
        importedFrom: 'flutter-v2',
      };
    }

    // Cosmetic recipe (typeIdx 3..6)
    const skinIdx = parseInt((parts[7] || '0').trim(), 10);
    const skinType = SKIN_TYPES[skinIdx] || 'MINGAM';

    let totalWeight = 100;
    const weightNums = (weightsRaw.match(/[-+]?\d*\.?\d+/g) || []).map(Number).filter((n) => n > 0);
    if (weightNums.length > 0) {
      totalWeight = weightNums[0];
    }

    const waterItems = parseDartIntStringMap(mapBlocks[0] || []).map(({ value }) => {
      const item = parseBacktickItem(value);
      return { name: item.name, weight: item.weight };
    });

    const additiveItems = parseDartIntStringMap(mapBlocks[1] || []).map(({ value }) => {
      const item = parseBacktickItem(value);
      return { name: item.name, weight: item.weight };
    });

    const emulsifierItems = parseDartIntStringMap(mapBlocks[2] || []).map(({ key, value }) => {
      const item = parseBacktickItem(value);
      if (key >= 100000) {
        return {
          emulsifierId: key - 100000 + 1,
          name: item.name,
          lockedName: true,
          weight: item.weight,
        };
      }
      return { name: item.name, weight: item.weight };
    });

    const oilItems = parseDartIntStringMap(mapBlocks[3] || []).map(({ key, value }) => {
      const item = parseBacktickItem(value);
      const oilId = mapFlutterOilId(key);
      if (oilId) {
        return {
          oilId,
          name: item.name,
          lockedName: true,
          weight: item.weight,
        };
      }
      return { name: item.name, weight: item.weight };
    });

    const eoItems = parseDartIntStringMap(mapBlocks[4] || []).map(({ value }) => {
      const item = parseBacktickItem(value);
      return { name: item.name, weight: item.weight };
    });

    return {
      category: 'cosmetic',
      name,
      date,
      cosmeticType: typeInfo.type,
      skinType,
      totalWeight,
      ratios: {
        waterPct: values[8] !== undefined ? values[8] : 75,
        oilPct: values[9] !== undefined ? values[9] : 20,
        emulsifierPct: values[10] !== undefined ? values[10] : 5,
      },
      waterItems,
      additiveItems,
      emulsifierItems,
      oilItems,
      eoItems,
      memo,
      importedFrom: 'flutter-v2',
    };
  }

  function parseLegacyNulSoapRecipe(text, fileName) {
    const lines = text.replace(/\r\n/g, '\n').split('\n');
    const meta = (lines[0] || '').split(',');
    if (meta.length < 7) return null;

    const name = (meta[0] || '').trim() || (fileName ? fileName.replace(/\.(txt|csv)$/i, '') : '구버전 비누 레시피');
    const date = normalizeDate(meta[1]);

    // meta[2]: additives separated by | or `
    const additives = [];
    const rawAdds = (meta[2] || '').trim();
    if (rawAdds && rawAdds !== 'nul') {
      rawAdds.split('|').forEach((entry) => {
        const cleaned = entry.trim();
        if (!cleaned || cleaned === 'nul') return;
        const p = cleaned.split('`');
        if (p.length >= 2) {
          additives.push({ name: p[0].trim(), weight: parseFloat(p[1]) || 0 });
        } else {
          additives.push({ name: cleaned, weight: 0 });
        }
      });
    }

    const typeRaw = (meta[3] || '0').trim();
    const isLyeWater = typeRaw.startsWith('-');
    const typeIdx = Math.abs(parseInt(typeRaw, 10)) || 0;
    const soapType = typeIdx === 1 ? 'HOT' : typeIdx === 2 ? 'PASTE' : 'COLD';

    const lyePurity = parseFloat(meta[4]);
    const lyeCount = parseFloat(meta[5]);
    const waterPct = parseFloat(meta[6]);

    const parseOilLine = (line) => {
      if (!line || line.trim() === '' || line.trim() === 'nul') return [];
      return line
        .split('`')
        .map((chunk) => chunk.trim())
        .filter((chunk) => chunk && chunk !== 'nul')
        .map((chunk) => {
          const kv = chunk.split(/[:=,]/);
          if (kv.length >= 2) {
            const idx = parseInt(kv[0], 10);
            const wt = parseFloat(kv[1]);
            const oilId = Number.isInteger(idx) ? mapFlutterOilId(idx) : null;
            if (oilId && Number.isFinite(wt)) {
              return { oilId, weight: wt };
            }
          }
          return null;
        })
        .filter(Boolean);
    };

    const oils = parseOilLine(lines[2] || '');
    const superfats = parseOilLine(lines[3] || '');

    const hpParts = (lines[5] || '').split(',').map((s) => parseFloat(s.trim()));
    const memo = meta.length > 10 ? meta.slice(10).join(',').replace(/\|/g, '\n').trim() : '';

    return {
      category: 'soap',
      name,
      date,
      soapType,
      isLyeWater: soapType === 'HOT' ? false : isLyeWater,
      params: {
        lyePurity: Number.isFinite(lyePurity) ? lyePurity : isLyeWater ? 49 : 100,
        lyeCount: Number.isFinite(lyeCount) ? lyeCount : 100,
        waterPct: Number.isFinite(waterPct) ? waterPct : isLyeWater ? 30 : 33,
        pureSoapPct: Number.isFinite(hpParts[0]) ? hpParts[0] : 55,
        solventPct: Number.isFinite(hpParts[1]) ? hpParts[1] : 45,
        ethanolPct: Number.isFinite(hpParts[2]) ? hpParts[2] : 40,
        glycerinePct: Number.isFinite(hpParts[3]) ? hpParts[3] : 12,
        sugarPct: Number.isFinite(hpParts[4]) ? hpParts[4] : 20,
      },
      oils,
      superfats,
      additives,
      memo: memo === 'nul' ? '' : memo,
      importedFrom: 'flutter-legacy-nul',
    };
  }

  function parseUserOilsCsv(text) {
    const lines = text.replace(/\r\n/g, '\n').split('\n').map((l) => l.trim()).filter(Boolean);
    const oils = [];
    for (const line of lines) {
      const cols = line.split(',').map((c) => c.trim());
      if (cols.length !== 13 && cols.length !== 14) continue;
      const offset = cols.length === 14 && /^\d+$/.test(cols[0]) ? 1 : 0;
      if (cols.length - offset < 13) continue;

      const korean = cols[offset];
      const english = cols[offset + 1] || "User's Oil";
      const naoh = parseFloat(cols[offset + 2]);
      const koh = parseFloat(cols[offset + 3]);
      if (!korean || !Number.isFinite(naoh) || !Number.isFinite(koh)) continue;

      const num = (i) => {
        const v = parseFloat(cols[offset + i]);
        return Number.isFinite(v) ? v : 0;
      };

      oils.push({
        korean,
        english,
        naoh,
        koh,
        fat: {
          lauric: num(4),
          myristic: num(5),
          palmitic: num(6),
          stearic: num(7),
          palmitoleic: num(8),
          ricinoleic: num(9),
          oleic: num(10),
          linoleic: num(11),
          linolenic: num(12),
        },
        isDefault: false,
      });
    }
    return oils;
  }

  function parseFlutterText(rawText, fileName = '', relativePath = '') {
    const text = stripBom(rawText).trim();
    if (!text) return { oils: [], recipes: [], matched: false };

    const pathHint = `${relativePath}/${fileName}`.toLowerCase();

    // 1. User Oil file (explicit folder hint or 13/14-column CSV without '?')
    if (pathHint.includes('userdata_oil') || (!text.includes('?') && !text.includes('nul'))) {
      const oils = parseUserOilsCsv(text);
      if (oils.length > 0) {
        return { oils, recipes: [], matched: true };
      }
    }

    // 2. v2 '?' delimited recipe (Soap or Cosmetic)
    if (text.includes('?')) {
      const recipe = parseV2Recipe(text, fileName);
      if (recipe) {
        return { oils: [], recipes: [recipe], matched: true };
      }
    }

    // 3. Legacy 'nul' multi-line Soap recipe
    if (text.includes('nul')) {
      const legacy = parseLegacyNulSoapRecipe(text, fileName);
      if (legacy) {
        return { oils: [], recipes: [legacy], matched: true };
      }
    }

    // 4. Fallback try user oils CSV
    const fallbackOils = parseUserOilsCsv(text);
    if (fallbackOils.length > 0) {
      return { oils: fallbackOils, recipes: [], matched: true };
    }

    return { oils: [], recipes: [], matched: false };
  }

  async function parseFlutterFiles(fileList) {
    const files = Array.from(fileList || []);
    const allOils = [];
    const allRecipes = [];
    let soapCount = 0;
    let cosmeticCount = 0;
    let skipped = 0;

    for (const file of files) {
      const name = file.name || '';
      const relPath = file.webkitRelativePath || '';
      if (name.startsWith('.')) continue;

      try {
        const text = await file.text();
        const res = parseFlutterText(text, name, relPath);
        if (!res.matched) {
          skipped++;
          continue;
        }
        allOils.push(...res.oils);
        for (const r of res.recipes) {
          allRecipes.push(r);
          if (r.category === 'soap') soapCount++;
          else cosmeticCount++;
        }
      } catch (err) {
        console.warn('Flutter file parse error:', name, err);
        skipped++;
      }
    }

    return {
      oils: allOils,
      recipes: allRecipes,
      stats: {
        soap: soapCount,
        cosmetic: cosmeticCount,
        oils: allOils.length,
        skipped,
      },
    };
  }

  const api = {
    parseFlutterText,
    parseFlutterFiles,
    parseV2Recipe,
    parseLegacyNulSoapRecipe,
    parseUserOilsCsv,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    global.IsmaFlutterImporter = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
