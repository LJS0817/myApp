/**
 * ISMA 비누·화장품 계산기 비즈니스 로직 엔진
 * 기존 Flutter 앱(lib/mng/Mng.dart, DataMng.dart, PageMng.dart)의 계산 수식을 그대로 포팅
 */
(function (global) {
  'use strict';

  const FATTY_ACID_KEYS = [
    'lauric',
    'myristic',
    'palmitic',
    'stearic',
    'palmitoleic',
    'ricinoleic',
    'oleic',
    'linoleic',
    'linolenic',
  ];

  const FATTY_ACID_META = [
    { key: 'lauric', label: 'Lauric', code: 'C12:0', group: 'saturated' },
    { key: 'myristic', label: 'Myristic', code: 'C14:0', group: 'saturated' },
    { key: 'palmitic', label: 'Palmitic', code: 'C16:0', group: 'saturated' },
    { key: 'stearic', label: 'Stearic', code: 'C18:0', group: 'saturated' },
    { key: 'oleic', label: 'Oleic', code: 'C18:1', group: 'unsaturated' },
    { key: 'linoleic', label: 'Linoleic', code: 'C18:2', group: 'unsaturated' },
    { key: 'palmitoleic', label: 'Palmitoleic', code: 'C16:1', group: 'unsaturated' },
    { key: 'ricinoleic', label: 'Ricinoleic', code: 'C18:1*', group: 'unsaturated' },
    { key: 'linolenic', label: 'Linolenic', code: 'C18:3', group: 'unsaturated' },
  ];

  function toNum(v, fallback = 0) {
    const n = Number(v);
    return Number.isFinite(n) ? n : fallback;
  }

  /**
   * 비누 유형 및 비누화수 여부에 따른 기본 파라미터 반환 (DataMng.dart default_values 기준)
   */
  function getDefaultSoapParams(soapType, isLyeWater) {
    const useLyeWater = Boolean(isLyeWater) && soapType !== 'HOT';
    return {
      lyePurity: useLyeWater ? 49 : 100,
      lyeCount: 100,
      waterPct: useLyeWater ? 30 : 100,
      pureSoapPct: 55,
      glycerinePct: 10,
      sugarPct: 8,
      solventPct: 45,
      ethanolPct: 30,
    };
  }

  /**
   * 비누 레시피 계산 (Mng.dart calculateLye / calculateFat / calculateWater / calculateHotData)
   * @param {Object} recipe
   * @param {Map|Object} oilsById
   */
  function calculateSoap(recipe, oilsById) {
    const soapType = recipe.soapType || 'COLD';
    const isLyeWater = soapType === 'HOT' ? false : Boolean(recipe.isLyeWater);
    const defaults = getDefaultSoapParams(soapType, isLyeWater);
    const p = recipe.params || {};

    const lyePurity = p.lyePurity !== '' && p.lyePurity != null ? toNum(p.lyePurity, defaults.lyePurity) : defaults.lyePurity;
    const lyeCount = p.lyeCount !== '' && p.lyeCount != null ? toNum(p.lyeCount, defaults.lyeCount) : defaults.lyeCount;
    const waterPct = p.waterPct !== '' && p.waterPct != null ? toNum(p.waterPct, defaults.waterPct) : defaults.waterPct;
    const pureSoapPct = p.pureSoapPct !== '' && p.pureSoapPct != null ? toNum(p.pureSoapPct, defaults.pureSoapPct) : defaults.pureSoapPct;
    const glycerinePct = p.glycerinePct !== '' && p.glycerinePct != null ? toNum(p.glycerinePct, defaults.glycerinePct) : defaults.glycerinePct;
    const sugarPct = p.sugarPct !== '' && p.sugarPct != null ? toNum(p.sugarPct, defaults.sugarPct) : defaults.sugarPct;
    const solventPct = p.solventPct !== '' && p.solventPct != null ? toNum(p.solventPct, defaults.solventPct) : defaults.solventPct;
    const ethanolPct = p.ethanolPct !== '' && p.ethanolPct != null ? toNum(p.ethanolPct, defaults.ethanolPct) : defaults.ethanolPct;

    const getOil = (id) => {
      if (!oilsById) return null;
      return oilsById instanceof Map ? oilsById.get(id) : oilsById[id];
    };

    const baseOils = Array.isArray(recipe.oils) ? recipe.oils : [];
    const superfats = soapType === 'HOT' ? [] : (Array.isArray(recipe.superfats) ? recipe.superfats : []);
    const additives = Array.isArray(recipe.additives) ? recipe.additives : [];

    let oilWeight = 0;
    let rawLye = 0;
    const oilDetails = baseOils.map((item) => {
      const weight = Math.max(0, toNum(item.weight, 0));
      const oil = getOil(item.oilId);
      const sap = oil ? (soapType === 'PASTE' ? toNum(oil.koh) : toNum(oil.naoh)) : 0;
      const lye = Math.round(weight * sap);
      oilWeight += weight;
      rawLye += lye;
      return {
        oilId: item.oilId,
        oil,
        weight,
        sap,
        lye,
        percent: 0,
      };
    });

    oilDetails.forEach((d) => {
      d.percent = oilWeight > 0 ? Math.round((d.weight / oilWeight) * 100) : 0;
    });

    let superfatWeight = 0;
    const superfatDetails = superfats.map((item) => {
      const weight = Math.max(0, toNum(item.weight, 0));
      const oil = getOil(item.oilId);
      superfatWeight += weight;
      return {
        oilId: item.oilId,
        oil,
        weight,
      };
    });

    let additiveWeight = 0;
    const additiveDetails = additives.map((item) => {
      const weight = Math.max(0, toNum(item.weight, 0));
      additiveWeight += weight;
      return {
        name: item.name || '',
        weight,
      };
    });

    const totalOilWeight = oilWeight + superfatWeight;

    // Lye 계산 (Mng.dart:153-158)
    const resultLye = lyePurity !== 0 ? (rawLye * lyeCount) / lyePurity : 0;
    const lyeRounded = Math.round(resultLye);

    // Water 계산 (Mng.dart:207-217)
    let resultWater = 0;
    if (soapType === 'COLD') {
      resultWater = Math.round((waterPct * 0.01) * oilWeight);
    } else if (soapType === 'PASTE') {
      resultWater = Math.round(resultLye * 3);
    } else {
      resultWater = Math.round(resultLye * 1.5);
    }

    // 비누화수 분해 계산 (sResultView.dart:325-408)
    const lyeWaterBreakdown = isLyeWater
      ? {
          lyeWaterTotal: lyeRounded,
          waterInLyeWater: Math.round(resultLye * 0.5),
          lyeInLyeWater: Math.round(resultLye * 0.5),
          totalWater: Math.round(resultWater),
          neededAdditionalWater: Math.round(resultWater - resultLye * 0.5),
        }
      : null;

    // HP 투명비누 용제 계산 (Mng.dart:117-132)
    let hotBreakdown = null;
    if (soapType === 'HOT') {
      const pureSoap = Math.round(resultLye + oilWeight + superfatWeight);
      const solvent = pureSoapPct !== 0 ? Math.round((pureSoap * solventPct) / pureSoapPct) : 0;
      const ethanol = Math.round(pureSoap * (ethanolPct * 0.01));
      const sugar = Math.round((pureSoap + solvent) * sugarPct * 0.01);
      const totalWeightForGlycerine = pureSoap + solvent + sugar;
      const glycerine = Math.round((glycerinePct * 0.01) * totalWeightForGlycerine);
      const sugarWater = Math.round(solvent - ethanol - glycerine - resultWater);
      hotBreakdown = {
        pureSoap,
        solvent,
        ethanol,
        glycerine,
        sugar,
        sugarWater,
      };
    }

    // 지방산 비율 계산 (Mng.dart:161-187)
    const fatAccum = {};
    FATTY_ACID_KEYS.forEach((k) => {
      fatAccum[k] = 0;
    });

    const addFatFromItems = (items) => {
      items.forEach((item) => {
        if (!item.oil || !item.oil.fat) return;
        const factor = item.weight * 0.01;
        FATTY_ACID_KEYS.forEach((k) => {
          fatAccum[k] += toNum(item.oil.fat[k], 0) * factor;
        });
      });
    };

    addFatFromItems(oilDetails);
    addFatFromItems(superfatDetails);

    const fattyAcids = {};
    FATTY_ACID_KEYS.forEach((k) => {
      if (totalOilWeight === 0) {
        fattyAcids[k] = 0;
      } else {
        const val = Math.round((fatAccum[k] / totalOilWeight) * 100);
        fattyAcids[k] = Number.isFinite(val) ? val : 0;
      }
    });

    const saturatedTotal =
      fattyAcids.lauric + fattyAcids.myristic + fattyAcids.palmitic + fattyAcids.stearic;
    const unsaturatedTotal =
      fattyAcids.palmitoleic +
      fattyAcids.ricinoleic +
      fattyAcids.oleic +
      fattyAcids.linoleic +
      fattyAcids.linolenic;

    const batchTotalWeight =
      soapType === 'HOT' && hotBreakdown
        ? hotBreakdown.pureSoap + hotBreakdown.solvent + hotBreakdown.sugar + additiveWeight
        : totalOilWeight + lyeRounded + Math.round(resultWater) + additiveWeight;

    return {
      soapType,
      isLyeWater,
      params: {
        lyePurity,
        lyeCount,
        waterPct,
        pureSoapPct,
        glycerinePct,
        sugarPct,
        solventPct,
        ethanolPct,
      },
      oilWeight,
      superfatWeight,
      additiveWeight,
      totalOilWeight,
      rawLye,
      resultLye,
      lyeRounded,
      resultWater: Math.round(resultWater),
      lyeWaterBreakdown,
      hotBreakdown,
      fattyAcids,
      saturatedTotal,
      unsaturatedTotal,
      batchTotalWeight,
      oilDetails,
      superfatDetails,
      additiveDetails,
    };
  }

  /**
   * 화장품 레시피 계산 (PageMng.dart:125-185, bResultView.dart)
   */
  function calculateCosmetic(recipe) {
    const totalWeight = Math.max(0, toNum(recipe.totalWeight, 0));
    const r = recipe.ratios || {};
    const waterPct = Math.max(0, toNum(r.waterPct, 0));
    const oilPct = Math.max(0, toNum(r.oilPct, 0));
    const emulsifierPct = Math.max(0, toNum(r.emulsifierPct, 0));

    const waterTarget = Math.round(waterPct * totalWeight * 0.01);
    const oilTarget = Math.round(oilPct * totalWeight * 0.01);
    const emulsifierTarget = Math.round(emulsifierPct * totalWeight * 0.01);
    const ratioSum = waterPct + oilPct + emulsifierPct;

    const sumWeight = (arr) =>
      (Array.isArray(arr) ? arr : []).reduce((acc, it) => acc + Math.max(0, toNum(it.weight, 0)), 0);

    const waterActual = sumWeight(recipe.waterItems);
    const additiveActual = sumWeight(recipe.additiveItems);
    const waterPhaseActual = waterActual + additiveActual;
    const emulsifierActual = sumWeight(recipe.emulsifierItems);
    const oilActual = sumWeight(recipe.oilItems);
    const eoDrops = sumWeight(recipe.eoItems);

    const actualTotalGram = waterPhaseActual + emulsifierActual + oilActual;

    return {
      cosmeticType: recipe.cosmeticType || 'SKIN',
      skinType: recipe.skinType || 'MINGAM',
      totalWeight,
      ratios: { waterPct, oilPct, emulsifierPct, sum: ratioSum },
      targets: {
        water: waterTarget,
        oil: oilTarget,
        emulsifier: emulsifierTarget,
      },
      actuals: {
        water: waterActual,
        additives: additiveActual,
        waterPhase: waterPhaseActual,
        emulsifier: emulsifierActual,
        oil: oilActual,
        eoDrops,
        totalGram: actualTotalGram,
      },
      diffs: {
        waterPhase: waterPhaseActual - waterTarget,
        emulsifier: emulsifierActual - emulsifierTarget,
        oil: oilActual - oilTarget,
      },
    };
  }

  global.IsmaCalculator = {
    FATTY_ACID_KEYS,
    FATTY_ACID_META,
    getDefaultSoapParams,
    calculateSoap,
    calculateCosmetic,
  };
})(window);
