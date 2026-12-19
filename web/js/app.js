/**
 * ISMA Studio — Split Step-by-Step Formulation Controller
 */
(function () {
  'use strict';

  const Calc = window.IsmaCalculator;
  const Data = window.IsmaDataService;

  const TAB_DEFAULT_THEMES = {
    soap: 'sorrento',
    cosmetic: 'lemon',
    oils: 'firstlight',
    recipes: 'teal',
  };

  const THEME_LABELS = {
    sorrento: 'Sorrento',
    lemon: 'Lemon Sorbet',
    firstlight: 'First Light',
    teal: 'Teal Twilight',
  };

  const SOAP_STEPS = {
    ko: [
      { title: '비누 기본 설정', desc: '비누 유형과 가성소다 또는 비누화수 기준을 선택하세요.' },
      { title: '베이스 오일 배합', desc: '비누화 계산에 포함되는 주 오일과 무게(g)를 입력하세요.' },
      { title: '슈퍼팻 (SuperFat)', desc: '가성소다 계산에서 제외되며 지방산 조성과 총 오일량에 반영됩니다.' },
      { title: '첨가물 및 메모', desc: '분말, 에센셜 오일 등 첨가물과 작업 메모를 기록하세요.' },
    ],
    en: [
      { title: 'Soap Basics', desc: 'Choose soap process, lye mode, and formulation percentages.' },
      { title: 'Base Oils', desc: 'Select primary oils and enter gram weights for saponification.' },
      { title: 'SuperFat Oils', desc: 'Excluded from lye calculation, included in fatty acid profile.' },
      { title: 'Additives and Memo', desc: 'Record botanicals, fragrances, and curing notes.' },
    ],
  };

  const COS_STEPS = {
    ko: [
      { title: '화장품 기본 설정', desc: '제형, 피부 유형, 총 용량(g)과 각 층 목표 비율(%)을 입력하세요.' },
      { title: '수상층 (워터 + 첨가물)', desc: '정제수, 플로럴 워터와 수용성 첨가물을 입력하세요.' },
      { title: '유화제', desc: '기본 유화제 13종에서 선택하거나 직접 입력하세요.' },
      { title: '유상층 (오일)', desc: '오일 DB에서 선택하거나 직접 입력하세요.' },
      { title: '에센셜 오일 및 메모', desc: '방울(dr) 단위 EO와 제조 메모를 기록하세요.' },
    ],
    en: [
      { title: 'Cosmetic Basics', desc: 'Set product type, skin type, total weight, and phase ratios.' },
      { title: 'Water Phase', desc: 'Add hydrosols, purified water, and water-soluble additives.' },
      { title: 'Emulsifiers', desc: 'Pick from 13 built-in emulsifiers or add custom entries.' },
      { title: 'Oil Phase', desc: 'Pick carrier oils from the database or add custom entries.' },
      { title: 'Essential Oils and Memo', desc: 'Record essential oils in drops (dr) and batch notes.' },
    ],
  };

  const I18N = {
    ko: {
      navSoap: '비누',
      navCosmetic: '화장품',
      navOils: '오일',
      navRecipes: '레시피',
      navShortcut: '바로가기',
      navSettings: '설정',
      shortcutTitle: '바탕화면 바로가기 만들기',
      shortcutCurrentUrl: '현재 연결 주소',
      copyUrl: '주소 복사',
      recipeName: '레시피 이름',
      soapType: '비누 유형',
      typeCP: '고형비누 (C.P.)',
      typeHP: 'HP 투명비누 (H.P.)',
      typePaste: '연비누 (Paste)',
      soapParamsTitle: '계산 기준값 (%)',
      resetDefaults: '기본값 복원',
      lyePurity: 'Lye 순도 (%)',
      lyeCount: 'Lye 카운트 (%)',
      waterPct: '정제수 (%)',
      pureSoap: '순비누 (%)',
      solvent: '용제 (%)',
      ethanol: '에탄올 (%)',
      glycerine: '글리세린 (%)',
      sugar: '설탕 (%)',
      baseOils: '베이스 오일',
      addOil: '오일 추가',
      superfatOils: '슈퍼팻',
      addSuperfat: '슈퍼팻 추가',
      additives: '첨가물',
      addAdditive: '첨가물 추가',
      memo: '작업 메모',
      prevStep: '이전 단계',
      nextStep: '다음 단계',
      saveRecipe: '레시피 저장',
      additiveWeight: '첨가물',
      batchTotal: '예상 총 배치',
      lyeWaterDetail: '비누화수 (50%) 분해',
      lwWater: '비누화수 내 물',
      lwLye: '비누화수 내 Lye',
      lwNeedWater: '필요 추가 물 (식초 등)',
      hpDetail: 'HP 투명비누 용제',
      pureSoapShort: '순비누 / 용제',
      ethanolShort: '에탄올 / 글리세린',
      sugarWater: '설탕 / 설탕 녹일 물',
      saturated: '포화지방산',
      unsaturated: '불포화지방산',
      copySummary: '요약 복사',
      newRecipe: '초기화',
      closeSheet: '닫기',
      cosName: '화장품 이름',
      cosType: '화장품 유형',
      typeSkin: '스킨',
      typeEssence: '에센스',
      typeLotion: '로션',
      typeCream: '크림',
      skinType: '피부 유형',
      skinSensitive: '민감성',
      skinDry: '건성',
      skinAtopy: '아토피',
      skinCombo: '복합성',
      skinOily: '지성',
      skinAcne: '여드름',
      cosTotalWeight: '총 용량 (g)',
      waterPhasePct: '수상층 (%)',
      oilPhasePct: '유상층 (%)',
      emulsifierPct: '유화제 (%)',
      addWater: '워터',
      water: '워터',
      emulsifier: '유화제',
      pickEmulsifier: '유화제 선택',
      customAdd: '직접 입력',
      waterPhase: '수상층 (워터 + 첨가물)',
      oilPhase: '유상층 (오일)',
      eo: '에센셜 오일 (EO, dr)',
      addEo: 'EO 추가',
      eoTotal: '에센셜 오일 (EO)',
      actualTotalGram: '실제 배합 합계',
      filterAll: '전체',
      filterDefault: '기본 74종',
      filterUser: '사용자',
      addUserOil: '오일 등록',
      colOilName: '오일명',
      colSat: '포화',
      colUnsat: '불포화',
      settingsTitle: '설정',
      serverStatusLabel: '연결 및 사용자 상태',
      themeSetting: '색 테마 설정',
      langSetting: '언어 (Language)',
      flutterImportBtn: 'Flutter 불러오기',
      flutterImportTitle: '기존 Flutter 앱 데이터 불러오기',
      flutterImportFiles: '파일 선택 (.txt / .csv)',
      flutterImportFolder: '폴더 전체 선택',
      flutterImportDesc: 'Flutter 앱의 UserData_Recipe, UserData_Beauty, UserData_Oil 파일 또는 폴더를 선택하면 비누/화장품 레시피와 사용자 오일을 한 번에 서버로 가져옵니다.',
      dataSetting: 'JSON 데이터 백업 및 복원',
      exportJson: '데이터 백업',
      importJson: '데이터 복원',
    },
    en: {
      navSoap: 'Soap',
      navCosmetic: 'Cosmetic',
      navOils: 'Oils',
      navRecipes: 'Recipes',
      navShortcut: 'Shortcut',
      navSettings: 'Settings',
      shortcutTitle: 'Add Desktop / Home Shortcut',
      shortcutCurrentUrl: 'Current URL',
      copyUrl: 'Copy URL',
      recipeName: 'Recipe Name',
      soapType: 'Soap Process',
      typeCP: 'Cold Process (C.P.)',
      typeHP: 'Transparent (H.P.)',
      typePaste: 'Soap Paste',
      soapParamsTitle: 'Formulation Parameters (%)',
      resetDefaults: 'Reset Defaults',
      lyePurity: 'Lye Purity (%)',
      lyeCount: 'Lye Count (%)',
      waterPct: 'Purified Water (%)',
      pureSoap: 'Pure Soap (%)',
      solvent: 'Solvent (%)',
      ethanol: 'Ethanol (%)',
      glycerine: 'Glycerine (%)',
      sugar: 'Sugar (%)',
      baseOils: 'Base Oils',
      addOil: 'Select Oil',
      superfatOils: 'SuperFat',
      addSuperfat: 'Add SuperFat',
      additives: 'Additives',
      addAdditive: 'Add Additive',
      memo: 'Batch Memo',
      prevStep: 'Previous',
      nextStep: 'Next',
      saveRecipe: 'Save Recipe',
      additiveWeight: 'Additives',
      batchTotal: 'Estimated Batch',
      lyeWaterDetail: '50% Lye Water Breakdown',
      lwWater: 'Water in Lye Water',
      lwLye: 'Lye in Lye Water',
      lwNeedWater: 'Additional Water Needed',
      hpDetail: 'H.P. Solvent Breakdown',
      pureSoapShort: 'Pure Soap / Solvent',
      ethanolShort: 'Ethanol / Glycerine',
      sugarWater: 'Sugar / Sugar Water',
      saturated: 'Saturated',
      unsaturated: 'Unsaturated',
      copySummary: 'Copy Summary',
      newRecipe: 'Reset',
      closeSheet: 'Close',
      cosName: 'Cosmetic Name',
      cosType: 'Cosmetic Type',
      typeSkin: 'Toner',
      typeEssence: 'Serum',
      typeLotion: 'Lotion',
      typeCream: 'Cream',
      skinType: 'Skin Type',
      skinSensitive: 'Sensitive',
      skinDry: 'Dry',
      skinAtopy: 'Atopy',
      skinCombo: 'Combination',
      skinOily: 'Oily',
      skinAcne: 'Acne',
      cosTotalWeight: 'Total (g)',
      waterPhasePct: 'Water (%)',
      oilPhasePct: 'Oil (%)',
      emulsifierPct: 'Emulsifier (%)',
      addWater: 'Water',
      water: 'Water',
      emulsifier: 'Emulsifier',
      pickEmulsifier: 'Select Emulsifier',
      customAdd: 'Custom',
      waterPhase: 'Water Phase',
      oilPhase: 'Oil Phase',
      eo: 'Essential Oils (EO, dr)',
      addEo: 'Add EO',
      eoTotal: 'Essential Oils (EO)',
      actualTotalGram: 'Actual Total',
      filterAll: 'All',
      filterDefault: 'Default 74',
      filterUser: 'Custom',
      addUserOil: 'Add Oil',
      colOilName: 'Oil Name',
      colSat: 'Sat',
      colUnsat: 'Unsat',
      settingsTitle: 'Settings',
      serverStatusLabel: 'Connection & User Status',
      themeSetting: 'Color Theme',
      langSetting: 'Language',
      flutterImportBtn: 'Import Flutter',
      flutterImportTitle: 'Import Legacy Flutter App Data',
      flutterImportFiles: 'Select Files (.txt / .csv)',
      flutterImportFolder: 'Select Folder',
      flutterImportDesc: 'Select UserData_Recipe, UserData_Beauty, or UserData_Oil files/folders from the legacy Flutter app to import them directly into the server DB.',
      dataSetting: 'JSON Data Backup and Restore',
      exportJson: 'Export Backup',
      importJson: 'Import Backup',
    },
  };

  const TYPE_PILLS = {
    COLD: 'C.P. SOAP',
    HOT: 'H.P. SOAP',
    PASTE: 'PASTE SOAP',
    SKIN: 'TONER',
    ESSENCE: 'SERUM',
    LOTION: 'LOTION',
    CREAM: 'CREAM',
  };

  const SKIN_LABELS = {
    ko: { MINGAM: '민감성 피부', GUN: '건성 피부', ATOPI: '아토피 피부', JOONG: '복합성 피부', JI: '지성 피부', YEO: '여드름 피부' },
    en: { MINGAM: 'Sensitive Skin', GUN: 'Dry Skin', ATOPI: 'Atopy Skin', JOONG: 'Combination Skin', JI: 'Oily Skin', YEO: 'Acne Skin' },
  };

  const state = {
    lang: 'ko',
    themePref: 'auto', // 'auto' | 'sorrento' | 'lemon' | 'firstlight' | 'teal'
    activeTab: 'soap',
    soapStep: 0,
    cosStep: 0,
    oils: [],
    oilsById: new Map(),
    emulsifiers: [],
    recipes: [],
    selectedOilId: 1,
    selectedRecipeId: null,
    oilFilter: 'all',
    oilSearch: '',
    recipeFilter: 'all',
    recipeSearch: '',
    pickerContext: null,
    soap: createEmptySoapRecipe(),
    cosmetic: createEmptyCosmeticRecipe(),
  };

  function createEmptySoapRecipe() {
    const defaults = Calc.getDefaultSoapParams('COLD', false);
    return {
      id: null,
      category: 'soap',
      name: '',
      soapType: 'COLD',
      isLyeWater: false,
      params: { ...defaults },
      oils: [],
      superfats: [],
      additives: [],
      memo: '',
    };
  }

  function createEmptyCosmeticRecipe() {
    return {
      id: null,
      category: 'cosmetic',
      name: '',
      cosmeticType: 'SKIN',
      skinType: 'MINGAM',
      totalWeight: 100,
      ratios: { waterPct: 75, oilPct: 20, emulsifierPct: 5 },
      waterItems: [],
      additiveItems: [],
      emulsifierItems: [],
      oilItems: [],
      eoItems: [],
      memo: '',
    };
  }

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || key;
  }

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function oilTitle(oil) {
    if (!oil) return state.lang === 'en' ? 'Unknown Oil' : '알 수 없는 오일';
    return state.lang === 'en' ? oil.english || oil.korean : oil.korean || oil.english;
  }

  function oilSubTitle(oil) {
    if (!oil) return '';
    return state.lang === 'en' ? oil.korean || '' : oil.english || '';
  }

  function showToast(msg) {
    const c = document.getElementById('toastContainer');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    c.appendChild(el);
    setTimeout(() => el.remove(), 2400);
  }

  function openModal(id) {
    document.getElementById(id).classList.remove('hidden');
  }

  function closeModal(id) {
    document.getElementById(id).classList.add('hidden');
  }

  // ---------- Theme Management ----------
  function applyTheme() {
    const resolved = state.themePref === 'auto' ? (TAB_DEFAULT_THEMES[state.activeTab] || 'sorrento') : state.themePref;
    document.documentElement.setAttribute('data-theme', resolved);
    const label = THEME_LABELS[resolved] || resolved;
    document.querySelectorAll('[data-role="theme-label"]').forEach((el) => {
      el.textContent = label;
    });
    document.querySelectorAll('#themeModeGroup .pill-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.themePref === state.themePref);
    });
  }

  // ---------- Data Reload ----------
  async function reloadData() {
    state.oils = await Data.getOils();
    state.oilsById = new Map(state.oils.map((o) => [o.id, o]));
    state.emulsifiers = await Data.getEmulsifiers();
    state.recipes = await Data.getRecipes();
    document.getElementById('navRecipeCount').textContent = state.recipes.length;
    const winMeta = document.getElementById('winFrameMeta');
    if (winMeta) winMeta.textContent = `${state.oils.length} Oils · ${state.recipes.length} Recipes`;
    if (!state.oilsById.has(state.selectedOilId) && state.oils.length) {
      state.selectedOilId = state.oils[0].id;
    }
    if ((!state.selectedRecipeId || !state.recipes.some((r) => r.id === state.selectedRecipeId)) && state.recipes.length) {
      state.selectedRecipeId = state.recipes[0].id;
    }
  }

  // ---------- 3-D Split Fatty Acid Renderer (50:50 Sat / Unsat) ----------
  function renderFattyAcidSplit(fatObj, satContainerId, unsatContainerId, satTotalId, unsatTotalId) {
    const satKeys = [
      { key: 'lauric', label: 'Lauric' },
      { key: 'myristic', label: 'Myristic' },
      { key: 'palmitic', label: 'Palmitic' },
      { key: 'stearic', label: 'Stearic' },
    ];
    const unsatKeys = [
      { key: 'oleic', label: 'Oleic' },
      { key: 'linoleic', label: 'Linoleic' },
      { key: 'palmitoleic', label: 'Palmitol.' },
      { key: 'ricinoleic', label: 'Ricinoleic' },
      { key: 'linolenic', label: 'Linolenic' },
    ];

    const satSum = Math.round(satKeys.reduce((a, k) => a + (Number(fatObj[k.key]) || 0), 0));
    const unsatSum = Math.round(unsatKeys.reduce((a, k) => a + (Number(fatObj[k.key]) || 0), 0));

    document.getElementById(satTotalId).textContent = `${satSum}%`;
    document.getElementById(unsatTotalId).textContent = `${unsatSum}%`;

    const rowHtml = (list, isUnsat) =>
      list
        .map((m) => {
          const val = Math.round(Number(fatObj[m.key]) || 0);
          return `
            <div class="fat-mini-row">
              <span class="fat-mini-name">${m.label}</span>
              <div class="fat-mini-track"><div class="fat-mini-fill ${isUnsat ? 'unsat' : ''}" style="width:${Math.min(100, val)}%"></div></div>
              <span class="fat-mini-val">${val}%</span>
            </div>`;
        })
        .join('');

    document.getElementById(satContainerId).innerHTML = rowHtml(satKeys, false);
    document.getElementById(unsatContainerId).innerHTML = rowHtml(unsatKeys, true);
  }

  // ---------- SOAP WIZARD & LIVE SPEC ----------
  function getActiveSoapSteps() {
    return state.soap.soapType === 'HOT' ? [0, 1, 3] : [0, 1, 2, 3];
  }

  function renderSoapStepUI() {
    const steps = getActiveSoapSteps();
    if (!steps.includes(state.soapStep)) state.soapStep = steps[0];
    const pos = steps.indexOf(state.soapStep);
    const total = steps.length;
    const meta = SOAP_STEPS[state.lang][state.soapStep];

    const counterStr = `0${pos + 1} / 0${total}`;
    document.getElementById('soapStepTitle').textContent = meta.title;
    document.getElementById('soapStepDesc').textContent = meta.desc;
    document.getElementById('soapStepCounter').textContent = counterStr;
    document.getElementById('soapRightStep').textContent = counterStr;

    document.querySelectorAll('[data-soap-step]').forEach((pane) => {
      pane.classList.toggle('active', Number(pane.dataset.soapStep) === state.soapStep);
    });

    document.getElementById('soapStepPips').innerHTML = steps
      .map(
        (stepId, i) =>
          `<button type="button" class="step-pip ${i < pos ? 'done' : i === pos ? 'active' : ''}" data-jump-soap="${stepId}" aria-label="Step ${i + 1}"></button>`
      )
      .join('');

    document.getElementById('soapPrevBtn').disabled = pos === 0;
    document.getElementById('soapPrevBtn').textContent = `← ${t('prevStep')}`;
    document.getElementById('soapNextBtn').textContent = pos === total - 1 ? t('saveRecipe') : `${t('nextStep')} →`;
  }

  function syncSoapInputs() {
    const s = state.soap;
    document.getElementById('soapName').value = s.name;
    document.getElementById('soapMemo').value = s.memo;

    document.querySelectorAll('#soapTypeGroup .seg-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.value === s.soapType);
    });

    const isHot = s.soapType === 'HOT';
    document.getElementById('soapLyeModeRow').classList.toggle('hidden', isHot);
    document.getElementById('soapHpParams').classList.toggle('hidden', !isHot);
    document.getElementById('paramWaterWrap').classList.toggle('hidden', s.soapType !== 'COLD');

    const toggleEl = document.getElementById('soapLyeModeToggle');
    toggleEl.classList.toggle('active', s.isLyeWater && !isHot);
    document.getElementById('soapLyeModeTitle').textContent =
      s.isLyeWater && !isHot
        ? state.lang === 'en'
          ? '50% Lye Water Mode Active'
          : '비누화수(50%) 계산 적용 중'
        : state.lang === 'en'
          ? 'Normal Lye Calculation'
          : '가성소다 일반 계산';
    document.getElementById('soapLyeModeDesc').textContent =
      s.isLyeWater && !isHot
        ? state.lang === 'en'
          ? 'Click to switch back to normal lye calculation'
          : '클릭하여 가성소다 일반 계산 기준으로 전환'
        : state.lang === 'en'
          ? 'Click to switch to 50% lye water (Purity 49%, Water 30%)'
          : '클릭하여 50% 비누화수(Lye 순도 49%, 정제수 30%) 기준으로 전환';

    document.getElementById('paramLyePurity').value = s.params.lyePurity;
    document.getElementById('paramLyeCount').value = s.params.lyeCount;
    document.getElementById('paramWaterPct').value = s.params.waterPct;
    document.getElementById('paramPureSoap').value = s.params.pureSoapPct;
    document.getElementById('paramSolvent').value = s.params.solventPct;
    document.getElementById('paramEthanol').value = s.params.ethanolPct;
    document.getElementById('paramGlycerine').value = s.params.glycerinePct;
    document.getElementById('paramSugar').value = s.params.sugarPct;
  }

  function renderSoapLists() {
    const s = state.soap;
    const calc = Calc.calculateSoap(s, state.oilsById);

    document.getElementById('soapOilCount').textContent = s.oils.length;
    const oilListEl = document.getElementById('soapOilList');
    oilListEl.innerHTML =
      s.oils.length === 0
        ? `<div class="empty-list">${state.lang === 'en' ? 'Add base oils to calculate.' : '오일 추가 버튼을 눌러 베이스 오일을 선택하세요.'}</div>`
        : s.oils
            .map((item, idx) => {
              const d = calc.oilDetails[idx];
              return `
                <div class="item-row">
                  <div class="item-row-info">
                    <div class="item-row-name">${esc(oilTitle(d.oil))}</div>
                    <div class="item-row-meta">${esc(oilSubTitle(d.oil))}, ${d.percent}%, Lye ${d.lye}g</div>
                  </div>
                  <div class="unit-input-wrap">
                    <input type="number" min="0" step="1" value="${esc(item.weight)}" data-soap-oil-idx="${idx}" aria-label="Weight" />
                    <span class="unit-tag">g</span>
                  </div>
                  <button type="button" class="btn-remove" data-remove-soap-oil="${idx}" aria-label="Remove">&times;</button>
                </div>`;
            })
            .join('');

    document.getElementById('soapSuperfatCount').textContent = s.superfats.length;
    const sfEl = document.getElementById('soapSuperfatList');
    sfEl.innerHTML =
      s.superfats.length === 0
        ? `<div class="empty-list">${state.lang === 'en' ? 'No superfat oils added.' : '추가된 슈퍼팻 오일이 없습니다.'}</div>`
        : s.superfats
            .map((item, idx) => {
              const oil = state.oilsById.get(item.oilId);
              return `
                <div class="item-row">
                  <div class="item-row-info">
                    <div class="item-row-name">${esc(oilTitle(oil))}</div>
                    <div class="item-row-meta">${esc(oilSubTitle(oil))}</div>
                  </div>
                  <div class="unit-input-wrap">
                    <input type="number" min="0" step="1" value="${esc(item.weight)}" data-soap-sf-idx="${idx}" aria-label="Weight" />
                    <span class="unit-tag">g</span>
                  </div>
                  <button type="button" class="btn-remove" data-remove-soap-sf="${idx}" aria-label="Remove">&times;</button>
                </div>`;
            })
            .join('');

    document.getElementById('soapAdditiveCount').textContent = s.additives.length;
    const addEl = document.getElementById('soapAdditiveList');
    addEl.innerHTML =
      s.additives.length === 0
        ? `<div class="empty-list">${state.lang === 'en' ? 'No additives added.' : '추가된 첨가물이 없습니다.'}</div>`
        : s.additives
            .map(
              (item, idx) => `
              <div class="item-row">
                <div class="item-row-info">
                  <input type="text" class="input" value="${esc(item.name)}" placeholder="${state.lang === 'en' ? 'Additive name' : '첨가물명'}" data-soap-add-name="${idx}" />
                </div>
                <div class="unit-input-wrap">
                  <input type="number" min="0" step="1" value="${esc(item.weight)}" data-soap-add-weight="${idx}" aria-label="Weight" />
                  <span class="unit-tag">g</span>
                </div>
                <button type="button" class="btn-remove" data-remove-soap-add="${idx}" aria-label="Remove">&times;</button>
              </div>`
            )
            .join('');
  }

  function renderSoapSummary() {
    const s = state.soap;
    const res = Calc.calculateSoap(s, state.oilsById);

    document.getElementById('soapTypePill').textContent = TYPE_PILLS[res.soapType] || 'C.P. SOAP';
    document.getElementById('soapResultTitle').textContent =
      s.name.trim() || (state.lang === 'en' ? 'Untitled Soap Recipe' : '새 비누 레시피');
    document.getElementById('soapModeSub').textContent = res.isLyeWater
      ? state.lang === 'en'
        ? 'FORMULATION (50% LYE WATER)'
        : 'FORMULATION · 비누화수(50%)'
      : 'FORMULATION';

    document.getElementById('resTotalOil').textContent = `${res.totalOilWeight} g`;
    document.getElementById('resLyeLabel').textContent = res.isLyeWater
      ? state.lang === 'en'
        ? '50% Lye Water'
        : '비누화수량'
      : `${state.lang === 'en' ? 'Lye' : '가성소다'} (${res.soapType === 'PASTE' ? 'KOH' : 'NaOH'} ${res.params.lyePurity}%)`;
    document.getElementById('resLyeValue').textContent = `${res.lyeRounded} g`;

    document.getElementById('resWaterLabel').textContent =
      res.soapType === 'COLD'
        ? `${state.lang === 'en' ? 'Purified Water' : '정제수'} (${res.params.waterPct}%)`
        : `${state.lang === 'en' ? 'Purified Water' : '정제수'} (${res.soapType === 'PASTE' ? 'Lye x 3' : 'Lye x 1.5'})`;
    document.getElementById('resWaterValue').textContent = `${res.resultWater} g`;
    document.getElementById('resSuperfatValue').textContent = `${res.superfatWeight} g`;
    document.getElementById('resAdditiveValue').textContent = `${res.additiveWeight} g`;
    document.getElementById('resBatchValue').textContent = `${res.batchTotalWeight} g`;

    const lwPanel = document.getElementById('resLyeWaterPanel');
    if (res.lyeWaterBreakdown) {
      lwPanel.classList.remove('hidden');
      document.getElementById('resLwWater').textContent = `${res.lyeWaterBreakdown.waterInLyeWater} g`;
      document.getElementById('resLwLye').textContent = `${res.lyeWaterBreakdown.lyeInLyeWater} g`;
      document.getElementById('resLwNeedWater').textContent = `${res.lyeWaterBreakdown.neededAdditionalWater} g`;
    } else {
      lwPanel.classList.add('hidden');
    }

    const hpPanel = document.getElementById('resHpPanel');
    if (res.hotBreakdown) {
      hpPanel.classList.remove('hidden');
      document.getElementById('resHpPair').textContent = `${res.hotBreakdown.pureSoap} g / ${res.hotBreakdown.solvent} g`;
      document.getElementById('resHpEthGly').textContent = `${res.hotBreakdown.ethanol} g / ${res.hotBreakdown.glycerine} g`;
      document.getElementById('resHpSugWater').textContent = `${res.hotBreakdown.sugar} g / ${res.hotBreakdown.sugarWater} g`;
    } else {
      hpPanel.classList.add('hidden');
    }

    renderFattyAcidSplit(res.fattyAcids, 'soapSatBars', 'soapUnsatBars', 'resSatTotal', 'resUnsatTotal');
  }

  function renderSoapAll() {
    syncSoapInputs();
    renderSoapStepUI();
    renderSoapLists();
    renderSoapSummary();
  }

  // ---------- COSMETIC WIZARD & LIVE SPEC ----------
  function renderCosStepUI() {
    const total = 5;
    const meta = COS_STEPS[state.lang][state.cosStep];
    const counterStr = `0${state.cosStep + 1} / 0${total}`;

    document.getElementById('cosStepTitle').textContent = meta.title;
    document.getElementById('cosStepDesc').textContent = meta.desc;
    document.getElementById('cosStepCounter').textContent = counterStr;
    document.getElementById('cosRightStep').textContent = counterStr;

    document.querySelectorAll('[data-cos-step]').forEach((pane) => {
      pane.classList.toggle('active', Number(pane.dataset.cosStep) === state.cosStep);
    });

    document.getElementById('cosStepPips').innerHTML = [0, 1, 2, 3, 4]
      .map(
        (i) =>
          `<button type="button" class="step-pip ${i < state.cosStep ? 'done' : i === state.cosStep ? 'active' : ''}" data-jump-cos="${i}" aria-label="Step ${i + 1}"></button>`
      )
      .join('');

    document.getElementById('cosPrevBtn').disabled = state.cosStep === 0;
    document.getElementById('cosPrevBtn').textContent = `← ${t('prevStep')}`;
    document.getElementById('cosNextBtn').textContent = state.cosStep === total - 1 ? t('saveRecipe') : `${t('nextStep')} →`;
  }

  function syncCosInputs() {
    const c = state.cosmetic;
    document.getElementById('cosName').value = c.name;
    document.getElementById('cosMemo').value = c.memo;
    document.getElementById('cosTotalWeight').value = c.totalWeight;
    document.getElementById('cosWaterPct').value = c.ratios.waterPct;
    document.getElementById('cosOilPct').value = c.ratios.oilPct;
    document.getElementById('cosEmulsifierPct').value = c.ratios.emulsifierPct;

    document.querySelectorAll('#cosTypeGroup .seg-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.value === c.cosmeticType);
    });
    document.querySelectorAll('#cosSkinTypeGroup .pill-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.value === c.skinType);
    });
  }

  function renderCosList(id, items, group, unit = 'g', ph = '재료명') {
    const el = document.getElementById(id);
    el.innerHTML =
      items.length === 0
        ? `<div class="empty-list">${state.lang === 'en' ? 'No items added.' : '등록된 항목이 없습니다.'}</div>`
        : items
            .map(
              (item, idx) => `
              <div class="item-row">
                <div class="item-row-info">
                  ${
                    item.lockedName
                      ? `<div class="item-row-name">${esc(item.name)}</div><div class="item-row-meta">${esc(item.subName || '')}</div>`
                      : `<input type="text" class="input" value="${esc(item.name)}" placeholder="${esc(ph)}" data-cos-name="${group}:${idx}" />`
                  }
                </div>
                <div class="unit-input-wrap">
                  <input type="number" min="0" step="any" value="${esc(item.weight)}" data-cos-weight="${group}:${idx}" aria-label="Weight" />
                  <span class="unit-tag">${unit}</span>
                </div>
                <button type="button" class="btn-remove" data-remove-cos="${group}:${idx}" aria-label="Remove">&times;</button>
              </div>`
            )
            .join('');
  }

  function renderCosSummary() {
    const c = state.cosmetic;
    const res = Calc.calculateCosmetic(c);

    document.getElementById('cosRatioHint').textContent =
      state.lang === 'en'
        ? `Ratio Sum ${res.ratios.sum}% ${res.ratios.sum === 100 ? '(Balanced)' : '(Target 100%)'}`
        : `비율 합계 ${res.ratios.sum}% ${res.ratios.sum === 100 ? '(적정)' : '(권장 100%)'}`;

    document.getElementById('cosWaterTargetHint').textContent = `${t('waterPhase')} ${res.actuals.waterPhase}g / ${res.targets.water}g`;
    document.getElementById('cosEmulsifierTargetHint').textContent = `${t('emulsifier')} ${res.actuals.emulsifier}g / ${res.targets.emulsifier}g`;
    document.getElementById('cosOilTargetHint').textContent = `${t('oilPhase')} ${res.actuals.oil}g / ${res.targets.oil}g`;

    document.getElementById('cosTypePill').textContent = TYPE_PILLS[c.cosmeticType] || 'TONER';
    document.getElementById('cosResultTitle').textContent =
      c.name.trim() || (state.lang === 'en' ? 'Untitled Cosmetic Recipe' : '새 화장품 레시피');
    document.getElementById('cosSkinSub').textContent = SKIN_LABELS[state.lang][c.skinType] || '';
    document.getElementById('resCosTargetTotal').textContent = `${res.totalWeight} g`;

    document.getElementById('resCosWaterKv').textContent = `${res.actuals.waterPhase} / ${res.targets.water} g`;
    document.getElementById('resCosOilKv').textContent = `${res.actuals.oil} / ${res.targets.oil} g`;
    document.getElementById('resCosEmulKv').textContent = `${res.actuals.emulsifier} / ${res.targets.emulsifier} g`;
    document.getElementById('resCosEoTotal').textContent = `${res.actuals.eoDrops} dr`;
    document.getElementById('resCosActualTotal').textContent = `${res.actuals.totalGram} g`;

    const bars = [
      { label: state.lang === 'en' ? 'Water' : '수상층', actual: res.actuals.waterPhase, target: res.targets.water },
      { label: state.lang === 'en' ? 'Oil' : '유상층', actual: res.actuals.oil, target: res.targets.oil },
      { label: state.lang === 'en' ? 'Emul.' : '유화제', actual: res.actuals.emulsifier, target: res.targets.emulsifier },
    ];
    document.getElementById('cosPhaseBars').innerHTML = `
      <div class="fat-col-head"><strong>${state.lang === 'en' ? 'Phase Progress' : '층별 배합 진행률'}</strong><span>${res.actuals.totalGram} / ${res.totalWeight}g</span></div>
      <div class="fat-col-list">
        ${bars
          .map((b) => {
            const pct = b.target > 0 ? Math.min(100, Math.round((b.actual / b.target) * 100)) : 0;
            return `<div class="fat-mini-row"><span class="fat-mini-name">${b.label}</span><div class="fat-mini-track"><div class="fat-mini-fill" style="width:${pct}%"></div></div><span class="fat-mini-val">${pct}%</span></div>`;
          })
          .join('')}
      </div>`;
  }

  function renderCosAll() {
    syncCosInputs();
    renderCosStepUI();
    const c = state.cosmetic;
    renderCosList('cosWaterList', c.waterItems, 'waterItems', 'g', state.lang === 'en' ? 'Water / Hydrosol' : '정제수 / 워터');
    renderCosList('cosAdditiveList', c.additiveItems, 'additiveItems', 'g', state.lang === 'en' ? 'Additive' : '첨가물명');
    renderCosList('cosEmulsifierList', c.emulsifierItems, 'emulsifierItems', 'g', state.lang === 'en' ? 'Emulsifier' : '유화제명');
    renderCosList('cosOilList', c.oilItems, 'oilItems', 'g', state.lang === 'en' ? 'Oil' : '오일명');
    renderCosList('cosEoList', c.eoItems, 'eoItems', 'dr', state.lang === 'en' ? 'Essential oil' : '에센셜 오일명');
    renderCosSummary();
  }

  // ---------- OIL DB SPLIT VIEW ----------
  function renderOilInspector() {
    const o = state.oilsById.get(state.selectedOilId) || state.oils[0];
    if (!o) return;
    document.getElementById('oilDetailId').textContent = `#${String(o.id).padStart(2, '0')}`;
    document.getElementById('oilTypePill').textContent = o.isDefault ? 'DEFAULT OIL' : 'USER OIL';
    document.getElementById('oilDetailTitle').textContent = oilTitle(o);
    document.getElementById('oilDetailSub').textContent = oilSubTitle(o);
    document.getElementById('oilSpecNaoh').textContent = String(o.naoh);
    document.getElementById('oilSpecKoh').textContent = String(o.koh);

    renderFattyAcidSplit(o.fat || {}, 'oilSatBars', 'oilUnsatBars', 'oilSatTotal', 'oilUnsatTotal');

    const actionsEl = document.getElementById('oilDetailActions');
    actionsEl.innerHTML = o.isDefault
      ? ''
      : `<button type="button" class="btn-right-ghost" data-edit-oil="${o.id}">${state.lang === 'en' ? 'Edit' : '수정'}</button>
         <button type="button" class="btn-right-ghost" data-delete-oil="${o.id}">${state.lang === 'en' ? 'Delete' : '삭제'}</button>`;
  }

  function renderOilTable() {
    const q = state.oilSearch.trim().toLowerCase();
    const filtered = state.oils.filter((o) => {
      if (state.oilFilter === 'default' && !o.isDefault) return false;
      if (state.oilFilter === 'user' && o.isDefault) return false;
      if (!q) return true;
      return (o.korean || '').toLowerCase().includes(q) || (o.english || '').toLowerCase().includes(q);
    });

    const tbody = document.getElementById('oilTableBody');
    tbody.innerHTML =
      filtered.length === 0
        ? `<tr><td colspan="5" style="padding:24px;color:var(--color-muted);">${state.lang === 'en' ? 'No oils found.' : '검색된 오일이 없습니다.'}</td></tr>`
        : filtered
            .map((o) => {
              const f = o.fat || {};
              const sat = Math.round((f.lauric || 0) + (f.myristic || 0) + (f.palmitic || 0) + (f.stearic || 0));
              const unsat = Math.round(
                (f.palmitoleic || 0) + (f.ricinoleic || 0) + (f.oleic || 0) + (f.linoleic || 0) + (f.linolenic || 0)
              );
              const sel = o.id === state.selectedOilId ? 'selected' : '';
              return `
                <tr class="${sel}" data-select-oil="${o.id}">
                  <td><strong>${esc(oilTitle(o))}</strong><div style="font-size:12px;color:var(--color-muted);">${esc(oilSubTitle(o))}</div></td>
                  <td class="num-col">${o.naoh}</td>
                  <td class="num-col">${o.koh}</td>
                  <td class="num-col">${sat}%</td>
                  <td class="num-col">${unsat}%</td>
                </tr>`;
            })
            .join('');
    renderOilInspector();
  }

  function openOilEditorModal(oil = null) {
    const isEdit = Boolean(oil && oil.id);
    document.getElementById('oilModalTitle').textContent = isEdit
      ? state.lang === 'en'
        ? 'Edit Custom Oil'
        : '사용자 오일 수정'
      : state.lang === 'en'
        ? 'Add Custom Oil'
        : '사용자 오일 등록';

    const f = (oil && oil.fat) || {};
    document.getElementById('oilModalBody').innerHTML = `
      <form id="customOilForm" style="display:flex;flex-direction:column;gap:14px;">
        <div class="param-grid param-grid-2">
          <label class="field"><span class="field-label">${state.lang === 'en' ? 'Korean Name' : '한글 오일명'}</span><input type="text" name="korean" class="input" required value="${esc(oil ? oil.korean : '')}" /></label>
          <label class="field"><span class="field-label">${state.lang === 'en' ? 'English Name' : '영문 오일명'}</span><input type="text" name="english" class="input" value="${esc(oil ? oil.english : '')}" placeholder="User's Oil" /></label>
        </div>
        <div class="param-grid param-grid-2">
          <label class="field"><span class="field-label">NaOH</span><input type="number" step="any" min="0" name="naoh" class="input num-input" required value="${esc(oil ? oil.naoh : 0)}" /></label>
          <label class="field"><span class="field-label">KOH</span><input type="number" step="any" min="0" name="koh" class="input num-input" required value="${esc(oil ? oil.koh : 0)}" /></label>
        </div>
        <div class="param-grid">
          ${Calc.FATTY_ACID_META.map(
            (m) => `<label class="field"><span class="field-label">${m.label} (${m.code})</span><input type="number" step="any" min="0" name="fat_${m.key}" class="input num-input" value="${esc(f[m.key] || 0)}" /></label>`
          ).join('')}
        </div>
        <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:8px;">
          <button type="button" class="btn-secondary" data-close-modal="oilModal">${state.lang === 'en' ? 'Cancel' : '취소'}</button>
          <button type="submit" class="btn-primary">${state.lang === 'en' ? 'Save Oil' : '오일 저장'}</button>
        </div>
      </form>`;

    document.getElementById('customOilForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const fat = {};
      Calc.FATTY_ACID_KEYS.forEach((k) => {
        fat[k] = Number(fd.get(`fat_${k}`)) || 0;
      });
      const saved = await Data.saveUserOil({
        id: isEdit ? oil.id : null,
        korean: String(fd.get('korean') || '').trim(),
        english: String(fd.get('english') || '').trim() || "User's Oil",
        naoh: Number(fd.get('naoh')) || 0,
        koh: Number(fd.get('koh')) || 0,
        fat,
      });
      await reloadData();
      state.selectedOilId = saved.id;
      renderOilTable();
      renderSoapAll();
      closeModal('oilModal');
      showToast(state.lang === 'en' ? 'Custom oil saved.' : '사용자 오일이 저장되었습니다.');
    });

    openModal('oilModal');
  }

  // ---------- SAVED RECIPES SPLIT VIEW ----------
  function renderRecipeInspector() {
    const r = state.recipes.find((x) => String(x.id) === String(state.selectedRecipeId));
    const body = document.getElementById('recipeInspectorBody');
    const actions = document.getElementById('recipeInspectorActions');

    if (!r) {
      body.innerHTML = `
        <div class="right-upper">
          <div class="right-top-bar"><span class="mono">00</span><span class="type-pill">RECIPES</span></div>
          <div class="spec-kicker">SAVED FORMULA</div>
          <h2 class="spec-title">${state.lang === 'en' ? 'No recipe selected' : '선택된 레시피 없음'}</h2>
          <p style="font-size:13.5px;color:var(--right-top-muted);">${
            state.lang === 'en' ? 'Save a soap or cosmetic recipe to inspect it here.' : '비누 또는 화장품 계산기에서 레시피를 저장하면 이곳에서 확인할 수 있습니다.'
          }</p>
        </div>`;
      actions.innerHTML = '';
      return;
    }

    if (r.category === 'soap') {
      const calc = Calc.calculateSoap(r, state.oilsById);
      body.innerHTML = `
        <div class="right-upper">
          <div class="right-top-bar"><span class="mono">${esc(r.date || '')}</span><span class="type-pill">${TYPE_PILLS[r.soapType] || 'C.P. SOAP'}</span></div>
          <div class="spec-kicker">FORMULATION</div>
          <h2 class="spec-title">${esc(r.name || '[이름없음]')}</h2>
          <dl class="kv-list">
            <div><dt>${state.lang === 'en' ? 'Total Oils' : '총 오일량'}</dt><dd>${calc.totalOilWeight} g</dd></div>
            <div><dt>${state.lang === 'en' ? 'Lye' : '가성소다'}</dt><dd>${calc.lyeRounded} g</dd></div>
            <div><dt>${state.lang === 'en' ? 'Water' : '정제수'}</dt><dd>${calc.resultWater} g</dd></div>
            <div><dt>${t('superfatOils')}</dt><dd>${calc.superfatWeight} g</dd></div>
            <div><dt>${t('additiveWeight')}</dt><dd>${calc.additiveWeight} g</dd></div>
            <div class="kv-accent"><dt>${t('batchTotal')}</dt><dd>${calc.batchTotalWeight} g</dd></div>
          </dl>
          ${r.memo ? `<p style="margin-top:14px;font-size:13px;color:var(--right-top-muted);white-space:pre-line;">${esc(r.memo)}</p>` : ''}
        </div>`;
    } else {
      const calc = Calc.calculateCosmetic(r);
      body.innerHTML = `
        <div class="right-upper">
          <div class="right-top-bar"><span class="mono">${esc(r.date || '')}</span><span class="type-pill">${TYPE_PILLS[r.cosmeticType] || 'COSMETIC'}</span></div>
          <div class="spec-kicker">${SKIN_LABELS[state.lang][r.skinType] || 'COSMETIC'}</div>
          <h2 class="spec-title">${esc(r.name || '[이름없음]')}</h2>
          <dl class="kv-list">
            <div><dt>${t('cosTotalWeight')}</dt><dd>${calc.totalWeight} g</dd></div>
            <div><dt>${t('waterPhase')}</dt><dd>${calc.actuals.waterPhase} / ${calc.targets.water} g</dd></div>
            <div><dt>${t('oilPhase')}</dt><dd>${calc.actuals.oil} / ${calc.targets.oil} g</dd></div>
            <div><dt>${t('emulsifier')}</dt><dd>${calc.actuals.emulsifier} / ${calc.targets.emulsifier} g</dd></div>
            <div><dt>EO</dt><dd>${calc.actuals.eoDrops} dr</dd></div>
            <div class="kv-accent"><dt>${t('actualTotalGram')}</dt><dd>${calc.actuals.totalGram} g</dd></div>
          </dl>
          ${r.memo ? `<p style="margin-top:14px;font-size:13px;color:var(--right-top-muted);white-space:pre-line;">${esc(r.memo)}</p>` : ''}
        </div>`;
    }

    actions.innerHTML = `
      <button type="button" class="btn-right-ghost" data-load-recipe="${esc(r.id)}">${state.lang === 'en' ? 'Open in Editor' : '편집기로 불러오기'}</button>
      <button type="button" class="btn-right-ghost" data-delete-recipe="${esc(r.id)}">${state.lang === 'en' ? 'Delete' : '삭제'}</button>`;
  }

  function renderRecipeList() {
    const q = state.recipeSearch.trim().toLowerCase();
    const filtered = state.recipes.filter((r) => {
      if (state.recipeFilter !== 'all' && r.category !== state.recipeFilter) return false;
      if (!q) return true;
      return (r.name || '').toLowerCase().includes(q) || (r.memo || '').toLowerCase().includes(q);
    });

    const wrap = document.getElementById('recipeListWrap');
    wrap.innerHTML =
      filtered.length === 0
        ? `<div class="empty-list">${state.lang === 'en' ? 'No saved recipes.' : '저장된 레시피가 없습니다.'}</div>`
        : filtered
            .map((r) => {
              const sel = String(r.id) === String(state.selectedRecipeId) ? 'selected' : '';
              const pill = r.category === 'soap' ? TYPE_PILLS[r.soapType] : TYPE_PILLS[r.cosmeticType];
              return `
                <div class="recipe-list-item ${sel}" data-select-recipe="${esc(r.id)}">
                  <div>
                    <strong>${esc(r.name || '[이름없음]')}</strong>
                    <div style="font-size:12px;color:var(--color-muted);">${esc(pill || '')}</div>
                  </div>
                  <span class="mono" style="font-size:12px;color:var(--color-muted);">${esc(r.date || '')}</span>
                </div>`;
            })
            .join('');
    renderRecipeInspector();
  }

  // ---------- PICKER MODAL ----------
  function openPicker(mode, target) {
    state.pickerContext = { mode, target };
    document.getElementById('pickerModalTitle').textContent =
      mode === 'oil' ? (state.lang === 'en' ? 'Select Oil' : '오일 선택') : state.lang === 'en' ? 'Select Emulsifier' : '유화제 선택';
    const inp = document.getElementById('pickerSearchInput');
    inp.value = '';
    renderPickerList('');
    openModal('pickerModal');
    setTimeout(() => inp.focus(), 40);
  }

  function renderPickerList(query) {
    const ctx = state.pickerContext;
    if (!ctx) return;
    const q = query.trim().toLowerCase();
    const el = document.getElementById('pickerList');

    if (ctx.mode === 'oil') {
      const existing = new Set(
        ctx.target === 'soapOil' ? state.soap.oils.map((x) => x.oilId) : ctx.target === 'soapSuperfat' ? state.soap.superfats.map((x) => x.oilId) : []
      );
      el.innerHTML = state.oils
        .filter((o) => !q || (o.korean || '').toLowerCase().includes(q) || (o.english || '').toLowerCase().includes(q))
        .map(
          (o) => `
          <button type="button" class="picker-item ${existing.has(o.id) ? 'disabled' : ''}" data-pick-oil="${o.id}">
            <div><strong>${esc(oilTitle(o))}</strong><div style="font-size:12px;color:var(--color-muted);">${esc(oilSubTitle(o))}</div></div>
            <span class="mono" style="font-size:12px;color:var(--color-muted);">NaOH ${o.naoh}</span>
          </button>`
        )
        .join('');
    } else {
      el.innerHTML = state.emulsifiers
        .filter((e) => !q || (e.korean || '').toLowerCase().includes(q) || (e.english || '').toLowerCase().includes(q))
        .map(
          (e) => `
          <button type="button" class="picker-item" data-pick-emulsifier="${e.id}">
            <div><strong>${esc(e.korean)}</strong><div style="font-size:12px;color:var(--color-muted);">${esc(e.english)}</div></div>
          </button>`
        )
        .join('');
    }
  }

  // ---------- COPY SUMMARIES ----------
  function copySoapSummary() {
    const s = state.soap;
    const res = Calc.calculateSoap(s, state.oilsById);
    const lines = [
      `[${s.name || '비누 레시피'}] (${TYPE_PILLS[res.soapType]})`,
      `총 오일량: ${res.totalOilWeight}g / Lye: ${res.lyeRounded}g / 정제수: ${res.resultWater}g / 예상 총량: ${res.batchTotalWeight}g`,
      `지방산: 포화 ${res.saturatedTotal}% / 불포화 ${res.unsaturatedTotal}%`,
      ...res.oilDetails.map((d) => `- ${oilTitle(d.oil)}: ${d.weight}g (${d.percent}%, Lye ${d.lye}g)`),
      ...res.superfatDetails.map((d) => `- [슈퍼팻] ${oilTitle(d.oil)}: ${d.weight}g`),
      ...res.additiveDetails.map((d) => `- [첨가물] ${d.name || '-'}: ${d.weight}g`),
      ...(s.memo ? [`메모: ${s.memo}`] : []),
    ];
    navigator.clipboard.writeText(lines.join('\n')).then(() => showToast(state.lang === 'en' ? 'Copied.' : '요약이 복사되었습니다.'));
  }

  function copyCosSummary() {
    const c = state.cosmetic;
    const res = Calc.calculateCosmetic(c);
    const lines = [
      `[${c.name || '화장품 레시피'}] (${TYPE_PILLS[c.cosmeticType]})`,
      `목표 용량: ${res.totalWeight}g / 실제 배합: ${res.actuals.totalGram}g / EO: ${res.actuals.eoDrops}dr`,
      `수상층: ${res.actuals.waterPhase}/${res.targets.water}g, 유상층: ${res.actuals.oil}/${res.targets.oil}g, 유화제: ${res.actuals.emulsifier}/${res.targets.emulsifier}g`,
      ...(c.memo ? [`메모: ${c.memo}`] : []),
    ];
    navigator.clipboard.writeText(lines.join('\n')).then(() => showToast(state.lang === 'en' ? 'Copied.' : '요약이 복사되었습니다.'));
  }

  // ---------- TAB & I18N ----------
  function switchTab(tab) {
    state.activeTab = tab;
    document.querySelectorAll('.nav-btn').forEach((b) => {
      const on = b.dataset.tab === tab;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', String(on));
    });
    ['soap', 'cosmetic', 'oils', 'recipes'].forEach((name) => {
      document.getElementById(`left-${name}`).classList.toggle('active', name === tab);
      document.getElementById(`right-${name}`).classList.toggle('active', name === tab);
    });
    applyTheme();
    const winTitle = document.getElementById('winFrameTabTitle');
    if (winTitle) {
      const names = {
        ko: { soap: '비누 계산기', cosmetic: '화장품 계산기', oils: '오일 DB', recipes: '저장된 레시피' },
        en: { soap: 'Soap Calculator', cosmetic: 'Cosmetic Calculator', oils: 'Oil DB', recipes: 'Saved Recipes' },
      };
      winTitle.textContent = (names[state.lang] && names[state.lang][tab]) || tab;
    }
    if (tab === 'oils') renderOilTable();
    if (tab === 'recipes') renderRecipeList();
  }

  function applyI18n() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (I18N[state.lang][k]) el.textContent = I18N[state.lang][k];
    });
    document.querySelectorAll('#langGroup .pill-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.setLang === state.lang);
    });
    renderSoapAll();
    renderCosAll();
    renderOilTable();
    renderRecipeList();
  }

  // ---------- EVENT BINDINGS ----------
  function bindEvents() {
    document.querySelectorAll('.nav-btn').forEach((b) => b.addEventListener('click', () => switchTab(b.dataset.tab)));
    document.getElementById('openSettingsBtn').addEventListener('click', () => {
      renderServerStatus();
      openModal('settingsModal');
    });

    document.addEventListener('click', (e) => {
      const closeBtn = e.target.closest('[data-close-modal]');
      if (closeBtn) { closeModal(closeBtn.getAttribute('data-close-modal')); return; }
      if (e.target.classList.contains('modal-backdrop')) e.target.classList.add('hidden');
    });

    // Settings Modal
    document.getElementById('themeModeGroup').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-theme-pref]');
      if (!btn) return;
      state.themePref = btn.dataset.themePref;
      Data.savePrefs({ lang: state.lang, themePref: state.themePref });
      applyTheme();
    });

    document.getElementById('langGroup').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-set-lang]');
      if (!btn) return;
      state.lang = btn.dataset.setLang;
      Data.savePrefs({ lang: state.lang, themePref: state.themePref });
      applyI18n();
    });

    // Soap Step Navigation
    document.getElementById('soapPrevBtn').addEventListener('click', () => {
      const steps = getActiveSoapSteps();
      const pos = steps.indexOf(state.soapStep);
      if (pos > 0) { state.soapStep = steps[pos - 1]; renderSoapStepUI(); }
    });
    document.getElementById('soapNextBtn').addEventListener('click', async () => {
      const steps = getActiveSoapSteps();
      const pos = steps.indexOf(state.soapStep);
      if (pos < steps.length - 1) {
        state.soapStep = steps[pos + 1];
        renderSoapStepUI();
      } else {
        const saved = await Data.saveRecipe(JSON.parse(JSON.stringify(state.soap)));
        state.soap.id = saved.id;
        state.selectedRecipeId = saved.id;
        await reloadData();
        renderRecipeList();
        showToast(state.lang === 'en' ? 'Soap recipe saved.' : '비누 레시피가 저장되었습니다.');
      }
    });
    document.getElementById('soapStepPips').addEventListener('click', (e) => {
      const pip = e.target.closest('[data-jump-soap]');
      if (pip) { state.soapStep = Number(pip.dataset.jumpSoap); renderSoapStepUI(); }
    });

    // Soap Inputs
    document.getElementById('soapName').addEventListener('input', (e) => { state.soap.name = e.target.value; renderSoapSummary(); });
    document.getElementById('soapMemo').addEventListener('input', (e) => { state.soap.memo = e.target.value; });
    document.querySelectorAll('#soapTypeGroup .seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.soap.soapType = btn.dataset.value;
        if (state.soap.soapType === 'HOT') state.soap.isLyeWater = false;
        renderSoapAll();
      });
    });

    const toggleLye = () => {
      if (state.soap.soapType === 'HOT') return;
      state.soap.isLyeWater = !state.soap.isLyeWater;
      const defs = Calc.getDefaultSoapParams(state.soap.soapType, state.soap.isLyeWater);
      state.soap.params.lyePurity = defs.lyePurity;
      state.soap.params.waterPct = defs.waterPct;
      renderSoapAll();
    };
    document.getElementById('soapLyeModeToggle').addEventListener('click', toggleLye);
    document.getElementById('soapLyeModeToggle').addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleLye(); }
    });
    document.getElementById('soapResetParamsBtn').addEventListener('click', () => {
      state.soap.params = Calc.getDefaultSoapParams(state.soap.soapType, state.soap.isLyeWater);
      renderSoapAll();
    });

    [
      ['paramLyePurity', 'lyePurity'],
      ['paramLyeCount', 'lyeCount'],
      ['paramWaterPct', 'waterPct'],
      ['paramPureSoap', 'pureSoapPct'],
      ['paramSolvent', 'solventPct'],
      ['paramEthanol', 'ethanolPct'],
      ['paramGlycerine', 'glycerinePct'],
      ['paramSugar', 'sugarPct'],
    ].forEach(([id, key]) => {
      document.getElementById(id).addEventListener('input', (e) => {
        state.soap.params[key] = e.target.value === '' ? '' : Number(e.target.value);
        renderSoapSummary();
      });
    });

    document.getElementById('addSoapOilBtn').addEventListener('click', () => openPicker('oil', 'soapOil'));
    document.getElementById('addSoapSuperfatBtn').addEventListener('click', () => openPicker('oil', 'soapSuperfat'));
    document.getElementById('addSoapAdditiveBtn').addEventListener('click', () => {
      state.soap.additives.push({ name: '', weight: 0 });
      renderSoapLists();
      renderSoapSummary();
    });

    document.getElementById('left-soap').addEventListener('input', (e) => {
      if (e.target.hasAttribute('data-soap-oil-idx')) {
        const idx = Number(e.target.getAttribute('data-soap-oil-idx'));
        state.soap.oils[idx].weight = Number(e.target.value) || 0;
        renderSoapSummary();
        const calc = Calc.calculateSoap(state.soap, state.oilsById);
        const metas = document.querySelectorAll('#soapOilList .item-row-meta');
        calc.oilDetails.forEach((d, i) => { if (metas[i]) metas[i].textContent = `${oilSubTitle(d.oil)}, ${d.percent}%, Lye ${d.lye}g`; });
      } else if (e.target.hasAttribute('data-soap-sf-idx')) {
        state.soap.superfats[Number(e.target.getAttribute('data-soap-sf-idx'))].weight = Number(e.target.value) || 0;
        renderSoapSummary();
      } else if (e.target.hasAttribute('data-soap-add-name')) {
        state.soap.additives[Number(e.target.getAttribute('data-soap-add-name'))].name = e.target.value;
      } else if (e.target.hasAttribute('data-soap-add-weight')) {
        state.soap.additives[Number(e.target.getAttribute('data-soap-add-weight'))].weight = Number(e.target.value) || 0;
        renderSoapSummary();
      }
    });

    document.getElementById('left-soap').addEventListener('click', (e) => {
      const rmOil = e.target.closest('[data-remove-soap-oil]');
      if (rmOil) { state.soap.oils.splice(Number(rmOil.getAttribute('data-remove-soap-oil')), 1); renderSoapAll(); return; }
      const rmSf = e.target.closest('[data-remove-soap-sf]');
      if (rmSf) { state.soap.superfats.splice(Number(rmSf.getAttribute('data-remove-soap-sf')), 1); renderSoapAll(); return; }
      const rmAdd = e.target.closest('[data-remove-soap-add]');
      if (rmAdd) { state.soap.additives.splice(Number(rmAdd.getAttribute('data-remove-soap-add')), 1); renderSoapAll(); }
    });

    document.getElementById('copySoapSummaryBtn').addEventListener('click', copySoapSummary);
    document.getElementById('newSoapRecipeBtn').addEventListener('click', () => {
      state.soap = createEmptySoapRecipe();
      state.soapStep = 0;
      renderSoapAll();
    });

    // Cosmetic Step Navigation
    document.getElementById('cosPrevBtn').addEventListener('click', () => {
      if (state.cosStep > 0) { state.cosStep--; renderCosStepUI(); }
    });
    document.getElementById('cosNextBtn').addEventListener('click', async () => {
      if (state.cosStep < 4) {
        state.cosStep++;
        renderCosStepUI();
      } else {
        const saved = await Data.saveRecipe(JSON.parse(JSON.stringify(state.cosmetic)));
        state.cosmetic.id = saved.id;
        state.selectedRecipeId = saved.id;
        await reloadData();
        renderRecipeList();
        showToast(state.lang === 'en' ? 'Cosmetic recipe saved.' : '화장품 레시피가 저장되었습니다.');
      }
    });
    document.getElementById('cosStepPips').addEventListener('click', (e) => {
      const pip = e.target.closest('[data-jump-cos]');
      if (pip) { state.cosStep = Number(pip.dataset.jumpCos); renderCosStepUI(); }
    });

    // Cosmetic Inputs
    document.getElementById('cosName').addEventListener('input', (e) => { state.cosmetic.name = e.target.value; renderCosSummary(); });
    document.getElementById('cosMemo').addEventListener('input', (e) => { state.cosmetic.memo = e.target.value; });
    document.getElementById('cosTotalWeight').addEventListener('input', (e) => { state.cosmetic.totalWeight = Number(e.target.value) || 0; renderCosSummary(); });
    document.getElementById('cosWaterPct').addEventListener('input', (e) => { state.cosmetic.ratios.waterPct = Number(e.target.value) || 0; renderCosSummary(); });
    document.getElementById('cosOilPct').addEventListener('input', (e) => { state.cosmetic.ratios.oilPct = Number(e.target.value) || 0; renderCosSummary(); });
    document.getElementById('cosEmulsifierPct').addEventListener('input', (e) => { state.cosmetic.ratios.emulsifierPct = Number(e.target.value) || 0; renderCosSummary(); });

    document.querySelectorAll('#cosTypeGroup .seg-btn').forEach((btn) => btn.addEventListener('click', () => { state.cosmetic.cosmeticType = btn.dataset.value; renderCosAll(); }));
    document.querySelectorAll('#cosSkinTypeGroup .pill-btn').forEach((btn) => btn.addEventListener('click', () => { state.cosmetic.skinType = btn.dataset.value; renderCosAll(); }));

    document.getElementById('addCosWaterBtn').addEventListener('click', () => { state.cosmetic.waterItems.push({ name: '', weight: 0 }); renderCosAll(); });
    document.getElementById('addCosAdditiveBtn').addEventListener('click', () => { state.cosmetic.additiveItems.push({ name: '', weight: 0 }); renderCosAll(); });
    document.getElementById('pickCosEmulsifierBtn').addEventListener('click', () => openPicker('emulsifier', 'cosEmulsifier'));
    document.getElementById('addCosEmulsifierCustomBtn').addEventListener('click', () => { state.cosmetic.emulsifierItems.push({ name: '', weight: 0 }); renderCosAll(); });
    document.getElementById('pickCosOilBtn').addEventListener('click', () => openPicker('oil', 'cosOil'));
    document.getElementById('addCosOilCustomBtn').addEventListener('click', () => { state.cosmetic.oilItems.push({ name: '', weight: 0 }); renderCosAll(); });
    document.getElementById('addCosEoBtn').addEventListener('click', () => { state.cosmetic.eoItems.push({ name: '', weight: 0 }); renderCosAll(); });

    document.getElementById('left-cosmetic').addEventListener('input', (e) => {
      if (e.target.hasAttribute('data-cos-name')) {
        const [g, idx] = e.target.getAttribute('data-cos-name').split(':');
        state.cosmetic[g][Number(idx)].name = e.target.value;
      } else if (e.target.hasAttribute('data-cos-weight')) {
        const [g, idx] = e.target.getAttribute('data-cos-weight').split(':');
        state.cosmetic[g][Number(idx)].weight = Number(e.target.value) || 0;
        renderCosSummary();
      }
    });
    document.getElementById('left-cosmetic').addEventListener('click', (e) => {
      const rm = e.target.closest('[data-remove-cos]');
      if (rm) {
        const [g, idx] = rm.getAttribute('data-remove-cos').split(':');
        state.cosmetic[g].splice(Number(idx), 1);
        renderCosAll();
      }
    });

    document.getElementById('copyCosSummaryBtn').addEventListener('click', copyCosSummary);
    document.getElementById('newCosRecipeBtn').addEventListener('click', () => {
      state.cosmetic = createEmptyCosmeticRecipe();
      state.cosStep = 0;
      renderCosAll();
    });

    // Picker Modal
    document.getElementById('pickerSearchInput').addEventListener('input', (e) => renderPickerList(e.target.value));
    document.getElementById('pickerList').addEventListener('click', (e) => {
      const oilBtn = e.target.closest('[data-pick-oil]');
      if (oilBtn && state.pickerContext) {
        const oilId = Number(oilBtn.getAttribute('data-pick-oil'));
        const oil = state.oilsById.get(oilId);
        if (state.pickerContext.target === 'soapOil') { state.soap.oils.push({ oilId, weight: 100 }); renderSoapAll(); }
        else if (state.pickerContext.target === 'soapSuperfat') { state.soap.superfats.push({ oilId, weight: 20 }); renderSoapAll(); }
        else if (state.pickerContext.target === 'cosOil' && oil) {
          state.cosmetic.oilItems.push({ oilId, name: oilTitle(oil), subName: oilSubTitle(oil), lockedName: true, weight: 0 });
          renderCosAll();
        }
        closeModal('pickerModal');
        return;
      }
      const emBtn = e.target.closest('[data-pick-emulsifier]');
      if (emBtn && state.pickerContext) {
        const em = state.emulsifiers.find((x) => x.id === Number(emBtn.getAttribute('data-pick-emulsifier')));
        if (em) {
          state.cosmetic.emulsifierItems.push({ emulsifierId: em.id, name: em.korean, subName: em.english, lockedName: true, weight: 0 });
          renderCosAll();
        }
        closeModal('pickerModal');
      }
    });

    // Oil DB Events
    document.getElementById('oilSearchInput').addEventListener('input', (e) => { state.oilSearch = e.target.value; renderOilTable(); });
    document.querySelectorAll('#oilFilterGroup .pill-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.oilFilter = btn.dataset.value;
        document.querySelectorAll('#oilFilterGroup .pill-btn').forEach((b) => b.classList.toggle('active', b === btn));
        renderOilTable();
      });
    });
    document.getElementById('newUserOilBtn').addEventListener('click', () => openOilEditorModal(null));
    document.getElementById('oilTableBody').addEventListener('click', (e) => {
      const row = e.target.closest('[data-select-oil]');
      if (row) {
        state.selectedOilId = Number(row.dataset.selectOil);
        renderOilTable();
        if (mobileSheetCtrl) mobileSheetCtrl.expandOnSelect();
      }
    });
    document.getElementById('oilDetailActions').addEventListener('click', async (e) => {
      const ed = e.target.closest('[data-edit-oil]');
      if (ed) { const o = state.oilsById.get(Number(ed.dataset.editOil)); if (o) openOilEditorModal(o); return; }
      const del = e.target.closest('[data-delete-oil]');
      if (del && confirm(state.lang === 'en' ? 'Delete this custom oil?' : '이 사용자 오일을 삭제하시겠습니까?')) {
        await Data.deleteUserOil(Number(del.dataset.deleteOil));
        await reloadData();
        renderOilTable();
        renderSoapAll();
        showToast(state.lang === 'en' ? 'Deleted.' : '삭제되었습니다.');
      }
    });

    // Saved Recipes Events
    document.getElementById('recipeSearchInput').addEventListener('input', (e) => { state.recipeSearch = e.target.value; renderRecipeList(); });
    document.querySelectorAll('#recipeFilterGroup .pill-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.recipeFilter = btn.dataset.value;
        document.querySelectorAll('#recipeFilterGroup .pill-btn').forEach((b) => b.classList.toggle('active', b === btn));
        renderRecipeList();
      });
    });
    document.getElementById('recipeListWrap').addEventListener('click', (e) => {
      const item = e.target.closest('[data-select-recipe]');
      if (item) {
        state.selectedRecipeId = item.dataset.selectRecipe;
        renderRecipeList();
        if (mobileSheetCtrl) mobileSheetCtrl.expandOnSelect();
      }
    });
    document.getElementById('recipeInspectorActions').addEventListener('click', async (e) => {
      const load = e.target.closest('[data-load-recipe]');
      if (load) {
        const r = state.recipes.find((x) => String(x.id) === String(load.dataset.loadRecipe));
        if (!r) return;
        const clone = JSON.parse(JSON.stringify(r));
        if (clone.category === 'soap') { state.soap = clone; state.soapStep = 0; renderSoapAll(); switchTab('soap'); }
        else { state.cosmetic = clone; state.cosStep = 0; renderCosAll(); switchTab('cosmetic'); }
        showToast(state.lang === 'en' ? 'Loaded into editor.' : '편집기로 불러왔습니다.');
        return;
      }
      const del = e.target.closest('[data-delete-recipe]');
      if (del && confirm(state.lang === 'en' ? 'Delete this recipe?' : '이 레시피를 삭제하시겠습니까?')) {
        const id = del.dataset.deleteRecipe;
        await Data.deleteRecipe(id);
        if (String(state.soap.id) === String(id)) state.soap.id = null;
        if (String(state.cosmetic.id) === String(id)) state.cosmetic.id = null;
        await reloadData();
        renderRecipeList();
        showToast(state.lang === 'en' ? 'Deleted.' : '삭제되었습니다.');
      }
    });

    // Legacy Flutter 1-Click Data Import
    const handleFlutterImportFiles = async (fileList, inputEl) => {
      if (!fileList || fileList.length === 0) return;
      if (!window.IsmaFlutterImporter) {
        showToast(state.lang === 'en' ? 'Importer module not loaded.' : 'Flutter 파서 모듈을 불러오지 못했습니다.');
        return;
      }
      try {
        const parsed = await window.IsmaFlutterImporter.parseFlutterFiles(fileList);
        const totalFound = parsed.oils.length + parsed.recipes.length;
        if (totalFound === 0) {
          showToast(
            state.lang === 'en'
              ? 'No valid Flutter recipe or oil files found.'
              : '유효한 Flutter 레시피/오일 파일을 찾지 못했습니다.'
          );
          return;
        }
        await Data.importFlutterData({ oils: parsed.oils, recipes: parsed.recipes });
        await reloadData();
        renderOilTable();
        renderSoapAll();
        renderCosAll();
        renderRecipeList();
        renderServerStatus();
        const st = parsed.stats;
        showToast(
          state.lang === 'en'
            ? `Imported: ${st.soap} soap, ${st.cosmetic} cosmetic, ${st.oils} oils.`
            : `Flutter 불러오기 완료: 비누 ${st.soap}개, 화장품 ${st.cosmetic}개, 오일 ${st.oils}개`
        );
      } catch (err) {
        console.error('Flutter import error:', err);
        alert(state.lang === 'en' ? 'Failed to import Flutter data.' : 'Flutter 데이터 불러오기에 실패했습니다.');
      } finally {
        if (inputEl) inputEl.value = '';
      }
    };

    const flutterQuickBtn = document.getElementById('flutterImportQuickBtn');
    const flutterFilesBtn = document.getElementById('flutterImportFilesBtn');
    const flutterFolderBtn = document.getElementById('flutterImportFolderBtn');
    const flutterFilesInput = document.getElementById('flutterImportFilesInput');
    const flutterFolderInput = document.getElementById('flutterImportFolderInput');

    if (flutterQuickBtn && flutterFilesInput) {
      flutterQuickBtn.addEventListener('click', () => flutterFilesInput.click());
    }
    if (flutterFilesBtn && flutterFilesInput) {
      flutterFilesBtn.addEventListener('click', () => flutterFilesInput.click());
    }
    if (flutterFolderBtn && flutterFolderInput) {
      flutterFolderBtn.addEventListener('click', () => flutterFolderInput.click());
    }
    if (flutterFilesInput) {
      flutterFilesInput.addEventListener('change', (e) => handleFlutterImportFiles(e.target.files, e.target));
    }
    if (flutterFolderInput) {
      flutterFolderInput.addEventListener('change', (e) => handleFlutterImportFiles(e.target.files, e.target));
    }

    // Backup / Restore
    document.getElementById('exportDataBtn').addEventListener('click', async () => {
      const payload = await Data.exportAllData();
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `isma-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
    });
    document.getElementById('importDataBtn').addEventListener('click', () => document.getElementById('importFileInput').click());
    document.getElementById('importFileInput').addEventListener('change', async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      try {
        await Data.importAllData(JSON.parse(await file.text()));
        await reloadData();
        renderOilTable();
        renderRecipeList();
        showToast(state.lang === 'en' ? 'Backup restored.' : '백업이 복원되었습니다.');
      } catch (err) {
        alert(state.lang === 'en' ? 'Invalid JSON file.' : '올바른 백업 파일이 아닙니다.');
      } finally {
        e.target.value = '';
      }
    });
  }

  // ---------- Mobile DraggableScrollableSheet Controller ----------
  let mobileSheetCtrl = null;

  function initMobileBottomSheet() {
    const sheet = document.getElementById('rightSheet');
    const handle = document.getElementById('sheetHandle');
    const scrim = document.getElementById('sheetScrim');
    if (!sheet || !handle || !scrim) return null;

    const mq = window.matchMedia('(max-width: 62rem)');
    const PEEK_VISIBLE_PX = 122;
    let sheetState = 'peek'; // 'peek' | 'full'
    let currentY = 0;
    let dragging = false;
    let startY = 0;
    let startTranslate = 0;
    let lastY = 0;
    let lastTime = 0;
    let velocity = 0;
    let moved = false;

    const getSnapOffsets = () => {
      const h = sheet.offsetHeight || window.innerHeight * 0.86;
      const peek = Math.max(0, h - PEEK_VISIBLE_PX);
      return { peek, full: 0 };
    };

    const applyY = (y) => {
      currentY = y;
      sheet.style.transform = `translateY(${y}px)`;
    };

    const snapTo = (targetState) => {
      if (!mq.matches) {
        sheet.style.transform = '';
        sheet.removeAttribute('data-sheet-state');
        scrim.classList.remove('visible');
        return;
      }
      sheetState = targetState === 'full' ? 'full' : 'peek';
      const snaps = getSnapOffsets();
      sheet.classList.remove('is-dragging');
      sheet.setAttribute('data-sheet-state', sheetState);
      applyY(snaps[sheetState]);
      scrim.classList.toggle('visible', sheetState === 'full');
    };

    const onStart = (clientY, allowFromBody) => {
      if (!mq.matches) return;
      if (allowFromBody) {
        const activeView = sheet.querySelector('.right-view.active');
        if (sheetState !== 'peek' && activeView && activeView.scrollTop > 2) return;
      }
      dragging = true;
      moved = false;
      startY = clientY;
      lastY = clientY;
      lastTime = performance.now();
      velocity = 0;
      startTranslate = currentY;
      sheet.classList.add('is-dragging');
    };

    const onMove = (clientY, ev) => {
      if (!dragging) return;
      const delta = clientY - startY;
      if (Math.abs(delta) > 5) moved = true;

      if (ev && ev.cancelable && moved) {
        if (sheetState === 'peek' || delta > 0) ev.preventDefault();
      }

      const snaps = getSnapOffsets();
      const nextY = Math.max(0, Math.min(snaps.peek, startTranslate + delta));
      const now = performance.now();
      const dt = now - lastTime;
      if (dt > 0) velocity = (clientY - lastY) / dt;
      lastY = clientY;
      lastTime = now;
      applyY(nextY);
    };

    const onEnd = () => {
      if (!dragging) return;
      dragging = false;
      sheet.classList.remove('is-dragging');
      if (!moved) return;

      const snaps = getSnapOffsets();
      if (velocity < -0.35) {
        snapTo('full');
        return;
      }
      if (velocity > 0.35) {
        snapTo('peek');
        return;
      }

      snapTo(currentY < snaps.peek * 0.5 ? 'full' : 'peek');
    };

    handle.addEventListener('pointerdown', (e) => {
      handle.setPointerCapture(e.pointerId);
      onStart(e.clientY, false);
    });
    handle.addEventListener('pointermove', (e) => onMove(e.clientY, e));
    handle.addEventListener('pointerup', onEnd);
    handle.addEventListener('pointercancel', onEnd);

    sheet.addEventListener(
      'touchstart',
      (e) => {
        if (e.target.closest('#sheetHandle') || e.target.closest('button')) return;
        onStart(e.touches[0].clientY, true);
      },
      { passive: true }
    );
    sheet.addEventListener(
      'touchmove',
      (e) => {
        if (!dragging) return;
        onMove(e.touches[0].clientY, e);
      },
      { passive: false }
    );
    sheet.addEventListener('touchend', onEnd);
    sheet.addEventListener('touchcancel', onEnd);

    handle.addEventListener('click', () => {
      if (moved) return;
      snapTo(sheetState === 'peek' ? 'full' : 'peek');
    });
    handle.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        snapTo(sheetState === 'peek' ? 'full' : 'peek');
      }
    });

    sheet.addEventListener('click', (e) => {
      if (e.target.closest('[data-sheet-close]')) {
        snapTo('peek');
      }
    });

    scrim.addEventListener('click', () => snapTo('peek'));

    window.addEventListener('resize', () => snapTo(sheetState));
    snapTo('peek');

    return {
      snapTo,
      expandOnSelect: () => {
        if (mq.matches && sheetState === 'peek') snapTo('full');
      },
    };
  }

  // ---------- Desktop & Mobile Shortcut Controller (1-Click PWA First) ----------
  let deferredInstallPrompt = null;
  let selectedShortcutPlatform = 'mac';

  function detectPlatform() {
    const ua = navigator.userAgent || '';
    const platform = navigator.platform || '';
    if (/iPhone|iPad|iPod/i.test(ua) || (platform === 'MacIntel' && navigator.maxTouchPoints > 1)) return 'ios';
    if (/Android/i.test(ua)) return 'android';
    if (/Win/i.test(platform) || /Windows/i.test(ua)) return 'win';
    return 'mac';
  }

  async function triggerOneClickInstall() {
    if (!deferredInstallPrompt) return false;
    const isEn = state.lang === 'en';
    deferredInstallPrompt.prompt();
    const choice = await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    if (choice && choice.outcome === 'accepted') {
      showToast(isEn ? 'Shortcut added.' : '바탕화면/홈 화면 바로가기가 추가되었습니다.');
    }
    return true;
  }

  function renderShortcutPlatform(platformKey) {
    selectedShortcutPlatform = platformKey;
    const isEn = state.lang === 'en';
    document.getElementById('shortcutUrlInput').value = window.location.href;

    document.querySelectorAll('#shortcutPlatformGroup .pill-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.platform === platformKey);
    });

    const body = document.getElementById('shortcutPlatformBody');
    const isLocalFile = location.protocol === 'file:';

    if (platformKey === 'mac') {
      body.innerHTML = `
        <ol class="shortcut-steps">
          <li>${isEn ? '<strong>Chrome / Edge (HTTPS):</strong> Click the <strong>Install</strong> icon on the right side of the address bar, or use Menu → Save and Share → Create Shortcut.' : '<strong>Chrome / Edge (HTTPS 배포 시):</strong> 상단 바로가기 버튼 원클릭 또는 주소창 우측 <strong>설치 아이콘</strong>으로 바로 추가됩니다.'}</li>
          <li>${isEn ? '<strong>Safari:</strong> Click top menu <strong>File → Add to Dock</strong>.' : '<strong>Safari:</strong> 상단 메뉴 <strong>파일 → Dock에 추가</strong>를 선택하세요.'}</li>
        </ol>
        <p class="shortcut-note">${
          isLocalFile
            ? isEn
              ? 'One-click install requires HTTPS (or localhost). It will activate automatically once deployed.'
              : '현재 file:// 로컬 실행 중입니다. 실제 서버(HTTPS)에 올리면 Chrome/Edge에서 원클릭 추가가 자동 활성화됩니다.'
            : isEn
              ? 'If already installed, open it directly from Applications or Dock.'
              : '이미 설치되어 있거나 Safari/Firefox인 경우 위 브라우저 메뉴를 이용해 주세요.'
        }</p>`;
    } else if (platformKey === 'win') {
      body.innerHTML = `
        <ol class="shortcut-steps">
          <li>${isEn ? '<strong>Chrome / Edge (HTTPS):</strong> Click the <strong>Install</strong> icon in the address bar, or Menu (⋮) → Save and share → <strong>Create shortcut</strong>.' : '<strong>Chrome / Edge (HTTPS 배포 시):</strong> 상단 바로가기 버튼 원클릭 또는 메뉴(⋮) → 저장 및 공유 → <strong>바로가기 만들기</strong>를 선택하세요.'}</li>
          <li>${isEn ? 'Check <strong>Open as window</strong> for an app-like experience on your Desktop.' : '<strong>창으로 열기</strong>를 체크하면 바탕화면에서 독립 앱처럼 바로 실행됩니다.'}</li>
        </ol>
        <p class="shortcut-note">${
          isLocalFile
            ? isEn
              ? 'One-click install activates automatically when served over HTTPS.'
              : '현재 file:// 로컬 실행 중입니다. HTTPS 서버에 배포하면 원클릭 설치 팝업이 바로 뜹니다.'
            : ''
        }</p>`;
    } else if (platformKey === 'android') {
      body.innerHTML = `
        <ol class="shortcut-steps">
          <li>${isEn ? 'In Chrome or Samsung Internet, tap the <strong>⋮ (Menu)</strong> button at the top right.' : 'Chrome 또는 삼성 인터넷 우측 상단 <strong>⋮ (메뉴)</strong> 버튼을 누르세요.'}</li>
          <li>${isEn ? 'Tap <strong>Add to Home screen</strong> (or <strong>Install app</strong>) and confirm.' : '<strong>홈 화면에 추가</strong>(또는 <strong>앱 설치</strong>)를 선택해 추가하세요.'}</li>
        </ol>
        <p class="shortcut-note">${
          isEn
            ? 'On HTTPS in Chrome/Samsung Internet, clicking the Shortcut button triggers 1-click install directly.'
            : '안내: HTTPS 환경의 Chrome/삼성 인터넷에서는 바로가기 버튼 클릭 즉시 원클릭 추가 팝업이 뜹니다.'
        }</p>`;
    } else {
      body.innerHTML = `
        <ol class="shortcut-steps">
          <li>${isEn ? 'Open this page in <strong>Safari</strong> on iPhone or iPad.' : '아이폰/아이패드의 <strong>Safari</strong>에서 현재 페이지를 여세요.'}</li>
          <li>${isEn ? 'Tap the <strong>Share (□↑)</strong> button at the bottom bar.' : '하단 중앙의 <strong>공유 (□↑)</strong> 버튼을 누르세요.'}</li>
          <li>${isEn ? 'Tap <strong>Add to Home Screen</strong>, then tap <strong>Add</strong>.' : '메뉴에서 <strong>홈 화면에 추가</strong>를 선택한 뒤 우측 상단 <strong>추가</strong>를 누르세요.'}</li>
        </ol>
        <p class="shortcut-note">${
          isEn
            ? 'iOS Safari does not support programmatic 1-click home screen shortcuts due to Apple platform policy.'
            : '안내: iOS Safari 정책상 웹 버튼 원클릭 자동 추가는 지원되지 않으며, Safari 공유 메뉴로만 추가할 수 있습니다.'
        }</p>`;
    }
  }

  function initShortcuts() {
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
    });

    document.getElementById('openShortcutBtn').addEventListener('click', async () => {
      // 1-Click native install immediately when supported (HTTPS + Chrome/Edge/Android)
      if (deferredInstallPrompt) {
        await triggerOneClickInstall();
        return;
      }
      const detected = detectPlatform();
      const labels = { mac: 'macOS', win: 'Windows', ios: 'iPhone / iPad', android: 'Android' };
      document.getElementById('shortcutDetectedLabel').textContent =
        state.lang === 'en' ? `Device (Detected: ${labels[detected]})` : `기기 안내 (현재 감지: ${labels[detected]})`;
      renderShortcutPlatform(detected);
      openModal('shortcutModal');
    });

    document.getElementById('shortcutPlatformGroup').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-platform]');
      if (btn) renderShortcutPlatform(btn.dataset.platform);
    });

    document.getElementById('copyShortcutUrlBtn').addEventListener('click', () => {
      navigator.clipboard
        .writeText(window.location.href)
        .then(() => showToast(state.lang === 'en' ? 'URL copied.' : '현재 주소가 복사되었습니다.'));
    });
  }

  function renderServerStatus() {
    const el = document.getElementById('serverStatusBadge');
    if (!el || typeof Data.getStatus !== 'function') return;
    const st = Data.getStatus();
    const userName = (st.user && st.user.displayName) || 'Guest';
    const isEn = state.lang === 'en';
    if (st.mode === 'api' && st.isServerConnected) {
      el.textContent = isEn
        ? `Server DB Connected · User: ${userName} (ID: ${st.user.userId})`
        : `서버 DB 연결됨 · 사용자: ${userName} (ID: ${st.user.userId})`;
    } else if (st.fallbackReason === 'db_unavailable') {
      el.textContent = isEn
        ? `Local Fallback (wp-config.php / DB not configured yet) · User: ${userName}`
        : `로컬 폴백 모드 (wp-config.php / DB 미연결) · 사용자: ${userName}`;
    } else {
      el.textContent = isEn
        ? `Local Storage Mode · User: ${userName}`
        : `로컬 저장소 모드 · 사용자: ${userName}`;
    }
  }

  async function init() {
    const prefs = Data.getPrefs();
    state.lang = prefs.lang || 'ko';
    state.themePref = prefs.themePref || 'auto';
    await reloadData();
    bindEvents();
    initShortcuts();
    mobileSheetCtrl = initMobileBottomSheet();
    renderServerStatus();
    applyTheme();
    applyI18n();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
