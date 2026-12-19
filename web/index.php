<?php
/**
 * ISMA STUDIO — Main Entry Point (PHP)
 *
 * [AI AGENT NOTES]
 * - 다른 사이트(WordPress 등)의 Header / Content / Footer 구조 안에서 Content 영역으로
 *   임베드할 경우, 아래 <div class="isma-embed-wrap">...</div> 블록과 <link>/<script> 및
 *   window.ISMA_SERVER_CONFIG 스크립트만 페이지 템플릿의 Content 위치에 포함하면 됩니다.
 * - DB 연결 정보(wp-config.php), 테이블명, 사용자 인증은 db-config.php에서 일괄 관리합니다.
 */
declare(strict_types=1);

$ismaUser = [
    'userId'      => 0,
    'displayName' => 'Guest',
    'isLoggedIn'  => false,
];
$ismaWpLoaded = false;

if (is_file(__DIR__ . '/db-config.php')) {
    require_once __DIR__ . '/db-config.php';
    if (function_exists('isma_get_current_user')) {
        $ismaUser = isma_get_current_user();
    }
    $ismaWpLoaded = !empty($wpConfigLoaded);
}

$ismaServerConfig = [
    'mode'           => 'api',
    'apiBaseUrl'     => './api.php',
    'wpConfigLoaded' => $ismaWpLoaded,
    'user'           => $ismaUser,
];
?>
<!DOCTYPE html>
<html lang="ko" data-theme="sorrento">

<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>ISMA STUDIO: 비누와 화장품 포뮬레이션 계산기</title>
  <meta name="description" content="비누 비누화값(NaOH, KOH), 지방산 조성, 화장품 층별 배합 비율을 단계별로 계산하고 오일과 레시피를 관리하는 포뮬레이션 스튜디오입니다." />
  <meta name="theme-color" content="#0D4C92" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-status-bar-style" content="default" />
  <meta name="apple-mobile-web-app-title" content="ISMA STUDIO" />
  <link rel="manifest" href="./manifest.json" />
  <link rel="icon" type="image/png" href="./icon.png" />
  <link rel="apple-touch-icon" href="./icon.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@100..900&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="./css/style.css" />
  <script>
    window.ISMA_SERVER_CONFIG = <?= json_encode($ismaServerConfig, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?>;
  </script>
</head>

<body>
  <div class="isma-embed-wrap">
    <div class="isma-app-frame">
      <!-- App Window Frame Bar (Desktop Embed Chrome) -->
      <div class="app-window-bar" aria-hidden="true">
        <div class="win-dots">
          <span class="win-dot win-dot-red"></span>
          <span class="win-dot win-dot-yellow"></span>
          <span class="win-dot win-dot-green"></span>
        </div>
        <div class="win-title">
          <span class="win-title-root">ISMA Studio</span>
          <span class="win-title-sep">/</span>
          <span class="win-title-cur" id="winFrameTabTitle">비누 계산기</span>
        </div>
        <div class="win-meta mono" id="winFrameMeta">74 Oils</div>
      </div>

      <div class="app-shell">
    <!-- ==================== LEFT 62% WORKSPACE ==================== -->
    <div class="shell-left">
      <header class="left-topbar">
        <h1 class="brand-title">ISMA STUDIO</h1>

        <nav class="nav-links" role="tablist" aria-label="Main navigation">
          <button class="nav-btn active" data-tab="soap" role="tab" aria-selected="true" type="button"
            data-i18n="navSoap">비누</button>
          <button class="nav-btn" data-tab="cosmetic" role="tab" aria-selected="false" type="button"
            data-i18n="navCosmetic">화장품</button>
          <button class="nav-btn" data-tab="oils" role="tab" aria-selected="false" type="button" data-i18n="navOils">오일
            DB</button>
          <button class="nav-btn" data-tab="recipes" role="tab" aria-selected="false" type="button">
            <span data-i18n="navRecipes">레시피</span>
            <span class="nav-count" id="navRecipeCount">0</span>
          </button>
        </nav>

        <div class="topbar-right">
          <button class="btn-ghost btn-sm" id="openShortcutBtn" type="button" data-i18n="navShortcut">바로가기</button>
          <button class="btn-ghost btn-sm" id="openSettingsBtn" type="button" data-i18n="navSettings">설정</button>
        </div>
      </header>

      <!-- ---------- LEFT VIEW 1: SOAP WIZARD ---------- -->
      <section class="left-view active" id="left-soap">
        <div class="step-stage">
          <div class="step-header">
            <div>
              <h2 class="step-title" id="soapStepTitle">기본 설정</h2>
              <p class="step-subtitle hidden" id="soapStepDesc"></p>
            </div>
            <span class="step-counter" id="soapStepCounter">01 / 04</span>
          </div>

          <!-- Soap Step 1: Basics & Params -->
          <div class="step-pane active" data-soap-step="0">
            <label class="field">
              <span class="field-label" data-i18n="recipeName">레시피 이름</span>
              <input type="text" id="soapName" class="input" placeholder="예: 올리브 카스틸 고형비누" />
            </label>

            <div class="field">
              <span class="field-label" data-i18n="soapType">비누 유형</span>
              <div class="segmented" id="soapTypeGroup">
                <button type="button" class="seg-btn active" data-value="COLD" data-i18n="typeCP">고형비누 C.P.</button>
                <button type="button" class="seg-btn" data-value="HOT" data-i18n="typeHP">HP 투명비누</button>
                <button type="button" class="seg-btn" data-value="PASTE" data-i18n="typePaste">연비누 Paste</button>
              </div>
            </div>

            <div id="soapLyeModeRow">
              <div class="toggle-banner" id="soapLyeModeToggle" role="button" tabindex="0">
                <div class="toggle-banner-info">
                  <strong id="soapLyeModeTitle">가성소다 일반 계산</strong>
                  <span id="soapLyeModeDesc">클릭하여 50% 비누화수(Lye 순도 49%, 정제수 30%) 기준으로 전환</span>
                </div>
                <span class="toggle-switch" id="soapLyeSwitch"></span>
              </div>
            </div>

            <div>
              <div class="section-subhead">
                <h3 data-i18n="soapParamsTitle">계산 기준값 (%)</h3>
                <button type="button" class="btn-link" id="soapResetParamsBtn" data-i18n="resetDefaults">기본값 복원</button>
              </div>
              <div class="param-grid">
                <label class="field">
                  <span class="field-label" data-i18n="lyePurity">Lye 순도 (%)</span>
                  <input type="number" step="any" min="0" id="paramLyePurity" class="input num-input" />
                </label>
                <label class="field">
                  <span class="field-label" data-i18n="lyeCount">Lye 카운트 (%)</span>
                  <input type="number" step="any" min="0" id="paramLyeCount" class="input num-input" />
                </label>
                <label class="field" id="paramWaterWrap">
                  <span class="field-label" data-i18n="waterPct">정제수 (%)</span>
                  <input type="number" step="any" min="0" id="paramWaterPct" class="input num-input" />
                </label>
              </div>

              <div class="hp-params hidden" id="soapHpParams">
                <div class="param-grid">
                  <label class="field">
                    <span class="field-label" data-i18n="pureSoap">순비누 (%)</span>
                    <input type="number" step="any" min="0" id="paramPureSoap" class="input num-input" />
                  </label>
                  <label class="field">
                    <span class="field-label" data-i18n="solvent">용제 (%)</span>
                    <input type="number" step="any" min="0" id="paramSolvent" class="input num-input" />
                  </label>
                  <label class="field">
                    <span class="field-label" data-i18n="ethanol">에탄올 (%)</span>
                    <input type="number" step="any" min="0" id="paramEthanol" class="input num-input" />
                  </label>
                  <label class="field">
                    <span class="field-label" data-i18n="glycerine">글리세린 (%)</span>
                    <input type="number" step="any" min="0" id="paramGlycerine" class="input num-input" />
                  </label>
                  <label class="field">
                    <span class="field-label" data-i18n="sugar">설탕 (%)</span>
                    <input type="number" step="any" min="0" id="paramSugar" class="input num-input" />
                  </label>
                </div>
              </div>
            </div>
          </div>

          <!-- Soap Step 2: Base Oils -->
          <div class="step-pane" data-soap-step="1">
            <div class="list-action-bar">
              <span class="field-label"><span data-i18n="baseOils">베이스 오일</span> (<span
                  id="soapOilCount">0</span>)</span>
              <button type="button" class="btn-primary btn-sm" id="addSoapOilBtn">+ <span data-i18n="addOil">오일
                  추가</span></button>
            </div>
            <div class="item-list" id="soapOilList"></div>
          </div>

          <!-- Soap Step 3: Superfat -->
          <div class="step-pane" data-soap-step="2">
            <div class="list-action-bar">
              <span class="field-label"><span data-i18n="superfatOils">슈퍼팻 (SuperFat)</span> (<span
                  id="soapSuperfatCount">0</span>)</span>
              <button type="button" class="btn-secondary btn-sm" id="addSoapSuperfatBtn">+ <span
                  data-i18n="addSuperfat">슈퍼팻 추가</span></button>
            </div>
            <div class="item-list" id="soapSuperfatList"></div>
          </div>

          <!-- Soap Step 4: Additives & Memo -->
          <div class="step-pane" data-soap-step="3">
            <div class="list-action-bar">
              <span class="field-label"><span data-i18n="additives">첨가물</span> (<span
                  id="soapAdditiveCount">0</span>)</span>
              <button type="button" class="btn-secondary btn-sm" id="addSoapAdditiveBtn">+ <span
                  data-i18n="addAdditive">첨가물 추가</span></button>
            </div>
            <div class="item-list" id="soapAdditiveList"></div>
            <label class="field">
              <span class="field-label" data-i18n="memo">작업 메모</span>
              <textarea id="soapMemo" class="textarea" rows="3"
                placeholder="작업 온도, 숙성 메모, 트레이스 상태 등을 기록하세요."></textarea>
            </label>
          </div>
        </div>

        <footer class="step-footer">
          <button type="button" class="btn-prev-text" id="soapPrevBtn">&larr; 이전 단계</button>
          <div class="step-progress-bars" id="soapStepPips"></div>
          <button type="button" class="btn-primary" id="soapNextBtn">다음 단계 &rarr;</button>
        </footer>
      </section>

      <!-- ---------- LEFT VIEW 2: COSMETIC WIZARD ---------- -->
      <section class="left-view" id="left-cosmetic">
        <div class="step-stage">
          <div class="step-header">
            <div>
              <h2 class="step-title" id="cosStepTitle">기본 설정</h2>
              <p class="step-subtitle hidden" id="cosStepDesc"></p>
            </div>
            <span class="step-counter" id="cosStepCounter">01 / 05</span>
          </div>

          <!-- Cosmetic Step 1: Basics -->
          <div class="step-pane active" data-cos-step="0">
            <label class="field">
              <span class="field-label" data-i18n="cosName">화장품 이름</span>
              <input type="text" id="cosName" class="input" placeholder="예: 수분 진정 로션" />
            </label>

            <div class="field">
              <span class="field-label" data-i18n="cosType">화장품 유형</span>
              <div class="segmented" id="cosTypeGroup">
                <button type="button" class="seg-btn active" data-value="SKIN" data-i18n="typeSkin">스킨</button>
                <button type="button" class="seg-btn" data-value="ESSENCE" data-i18n="typeEssence">에센스</button>
                <button type="button" class="seg-btn" data-value="LOTION" data-i18n="typeLotion">로션</button>
                <button type="button" class="seg-btn" data-value="CREAM" data-i18n="typeCream">크림</button>
              </div>
            </div>

            <div class="field">
              <span class="field-label" data-i18n="skinType">피부 유형</span>
              <div class="pill-group" id="cosSkinTypeGroup">
                <button type="button" class="pill-btn active" data-value="MINGAM" data-i18n="skinSensitive">민감성</button>
                <button type="button" class="pill-btn" data-value="GUN" data-i18n="skinDry">건성</button>
                <button type="button" class="pill-btn" data-value="ATOPI" data-i18n="skinAtopy">아토피</button>
                <button type="button" class="pill-btn" data-value="JOONG" data-i18n="skinCombo">복합성</button>
                <button type="button" class="pill-btn" data-value="JI" data-i18n="skinOily">지성</button>
                <button type="button" class="pill-btn" data-value="YEO" data-i18n="skinAcne">여드름</button>
              </div>
            </div>

            <div>
              <div class="param-grid param-grid-4">
                <label class="field">
                  <span class="field-label" data-i18n="cosTotalWeight">총 용량 (g)</span>
                  <input type="number" step="any" min="0" id="cosTotalWeight" class="input num-input" />
                </label>
                <label class="field">
                  <span class="field-label" data-i18n="waterPhasePct">수상층 (%)</span>
                  <input type="number" step="any" min="0" id="cosWaterPct" class="input num-input" />
                </label>
                <label class="field">
                  <span class="field-label" data-i18n="oilPhasePct">유상층 (%)</span>
                  <input type="number" step="any" min="0" id="cosOilPct" class="input num-input" />
                </label>
                <label class="field">
                  <span class="field-label" data-i18n="emulsifierPct">유화제 (%)</span>
                  <input type="number" step="any" min="0" id="cosEmulsifierPct" class="input num-input" />
                </label>
              </div>
              <div class="ratio-hint mt-12" id="cosRatioHint">비율 합계 100%</div>
            </div>
          </div>

          <!-- Cosmetic Step 2: Water + Additives -->
          <div class="step-pane" data-cos-step="1">
            <div class="list-action-bar">
              <span class="field-label" id="cosWaterTargetHint">수상층 목표 75g, 현재 0g</span>
              <div class="btn-group">
                <button type="button" class="btn-primary btn-sm" id="addCosWaterBtn">+ <span
                    data-i18n="addWater">워터</span></button>
                <button type="button" class="btn-secondary btn-sm" id="addCosAdditiveBtn">+ <span
                    data-i18n="addAdditive">첨가물</span></button>
              </div>
            </div>
            <div class="field-label" data-i18n="water">워터</div>
            <div class="item-list" id="cosWaterList"></div>
            <div class="field-label mt-12" data-i18n="additives">첨가물</div>
            <div class="item-list" id="cosAdditiveList"></div>
          </div>

          <!-- Cosmetic Step 3: Emulsifiers -->
          <div class="step-pane" data-cos-step="2">
            <div class="list-action-bar">
              <span class="field-label" id="cosEmulsifierTargetHint">유화제 목표 5g, 현재 0g</span>
              <div class="btn-group">
                <button type="button" class="btn-primary btn-sm" id="pickCosEmulsifierBtn">+ <span
                    data-i18n="pickEmulsifier">유화제 선택</span></button>
                <button type="button" class="btn-secondary btn-sm" id="addCosEmulsifierCustomBtn">+ <span
                    data-i18n="customAdd">직접 입력</span></button>
              </div>
            </div>
            <div class="item-list" id="cosEmulsifierList"></div>
          </div>

          <!-- Cosmetic Step 4: Oil Phase -->
          <div class="step-pane" data-cos-step="3">
            <div class="list-action-bar">
              <span class="field-label" id="cosOilTargetHint">유상층 목표 20g, 현재 0g</span>
              <div class="btn-group">
                <button type="button" class="btn-primary btn-sm" id="pickCosOilBtn">+ <span data-i18n="addOil">오일
                    선택</span></button>
                <button type="button" class="btn-secondary btn-sm" id="addCosOilCustomBtn">+ <span
                    data-i18n="customAdd">직접 입력</span></button>
              </div>
            </div>
            <div class="item-list" id="cosOilList"></div>
          </div>

          <!-- Cosmetic Step 5: EO & Memo -->
          <div class="step-pane" data-cos-step="4">
            <div class="list-action-bar">
              <span class="field-label" data-i18n="eo">에센셜 오일 (EO, dr)</span>
              <button type="button" class="btn-secondary btn-sm" id="addCosEoBtn">+ <span data-i18n="addEo">EO
                  추가</span></button>
            </div>
            <div class="item-list" id="cosEoList"></div>
            <label class="field">
              <span class="field-label" data-i18n="memo">작업 메모</span>
              <textarea id="cosMemo" class="textarea" rows="3" placeholder="유화 온도, 점도, 사용감 등을 기록하세요."></textarea>
            </label>
          </div>
        </div>

        <footer class="step-footer">
          <button type="button" class="btn-prev-text" id="cosPrevBtn">&larr; 이전 단계</button>
          <div class="step-progress-bars" id="cosStepPips"></div>
          <button type="button" class="btn-primary" id="cosNextBtn">다음 단계 &rarr;</button>
        </footer>
      </section>

      <!-- ---------- LEFT VIEW 3: OIL DATABASE ---------- -->
      <section class="left-view left-view-list" id="left-oils">
        <div class="list-toolbar">
          <div class="btn-group">
            <input type="search" id="oilSearchInput" class="input input-box" style="width:220px;"
              placeholder="오일 검색 (한글 / 영문)" />
            <div class="pill-group" id="oilFilterGroup">
              <button type="button" class="pill-btn active" data-value="all" data-i18n="filterAll">전체</button>
              <button type="button" class="pill-btn" data-value="default" data-i18n="filterDefault">기본 74종</button>
              <button type="button" class="pill-btn" data-value="user" data-i18n="filterUser">사용자</button>
            </div>
          </div>
          <button type="button" class="btn-primary btn-sm" id="newUserOilBtn">+ <span data-i18n="addUserOil">오일
              등록</span></button>
        </div>

        <div class="scroll-table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th data-i18n="colOilName">오일명</th>
                <th class="num-col">NaOH</th>
                <th class="num-col">KOH</th>
                <th class="num-col" data-i18n="colSat">포화</th>
                <th class="num-col" data-i18n="colUnsat">불포화</th>
              </tr>
            </thead>
            <tbody id="oilTableBody"></tbody>
          </table>
        </div>
      </section>

      <!-- ---------- LEFT VIEW 4: SAVED RECIPES ---------- -->
      <section class="left-view left-view-list" id="left-recipes">
        <div class="list-toolbar">
          <div class="btn-group">
            <input type="search" id="recipeSearchInput" class="input input-box" style="width:200px;"
              placeholder="레시피 이름 또는 메모 검색" />
            <div class="pill-group" id="recipeFilterGroup">
              <button type="button" class="pill-btn active" data-value="all" data-i18n="filterAll">전체</button>
              <button type="button" class="pill-btn" data-value="soap" data-i18n="navSoap">비누</button>
              <button type="button" class="pill-btn" data-value="cosmetic" data-i18n="navCosmetic">화장품</button>
            </div>
          </div>
          <button type="button" class="btn-secondary btn-sm" id="flutterImportQuickBtn"
            data-i18n="flutterImportBtn">Flutter 불러오기</button>
        </div>
        <div class="scroll-table-wrap" id="recipeListWrap"></div>
      </section>
    </div>

    <!-- Mobile Bottom Sheet Scrim -->
    <div class="sheet-scrim" id="sheetScrim" aria-hidden="true"></div>

    <!-- ==================== RIGHT 38% FULL-GRADIENT PANEL (3-A SPEC + 3-D 50:50 GRAPH) ==================== -->
    <aside class="pane-right" id="rightSheet">
      <div class="sheet-handle-bar" id="sheetHandle" role="button" tabindex="0" aria-label="결과 시트 열기 및 닫기">
        <span class="sheet-handle-pill"></span>
      </div>
      <!-- ---------- RIGHT VIEW 1: SOAP LIVE SPEC ---------- -->
      <div class="right-view active" id="right-soap">
        <div class="right-upper">
          <div class="right-top-bar">
            <span class="mono" id="soapRightStep">01 / 04</span>
            <span class="type-pill" id="soapTypePill">C.P. SOAP</span>
          </div>

          <div class="spec-kicker" id="soapModeSub">FORMULATION</div>
          <h2 class="spec-title" id="soapResultTitle">새 비누 레시피</h2>

          <dl class="kv-list">
            <div>
              <dt data-i18n="totalOilWeight">총 오일량</dt>
              <dd id="resTotalOil">0 g</dd>
            </div>
            <div>
              <dt id="resLyeLabel">가성소다 (NaOH 100%)</dt>
              <dd id="resLyeValue">0 g</dd>
            </div>
            <div>
              <dt id="resWaterLabel">정제수 (100%)</dt>
              <dd id="resWaterValue">0 g</dd>
            </div>
            <div>
              <dt data-i18n="superfatOils">슈퍼팻</dt>
              <dd id="resSuperfatValue">0 g</dd>
            </div>
            <div>
              <dt data-i18n="additiveWeight">첨가물</dt>
              <dd id="resAdditiveValue">0 g</dd>
            </div>
            <div class="kv-accent">
              <dt data-i18n="batchTotal">예상 총 배치</dt>
              <dd id="resBatchValue">0 g</dd>
            </div>
          </dl>

          <div class="right-subblock hidden" id="resLyeWaterPanel">
            <h3 class="right-subblock-title" data-i18n="lyeWaterDetail">비누화수 (50%) 분해</h3>
            <dl class="kv-list">
              <div>
                <dt data-i18n="lwWater">비누화수 내 물</dt>
                <dd id="resLwWater">0 g</dd>
              </div>
              <div>
                <dt data-i18n="lwLye">비누화수 내 Lye</dt>
                <dd id="resLwLye">0 g</dd>
              </div>
              <div class="kv-accent">
                <dt data-i18n="lwNeedWater">필요 추가 물</dt>
                <dd id="resLwNeedWater">0 g</dd>
              </div>
            </dl>
          </div>

          <div class="right-subblock hidden" id="resHpPanel">
            <h3 class="right-subblock-title" data-i18n="hpDetail">HP 투명비누 용제</h3>
            <dl class="kv-list">
              <div>
                <dt data-i18n="pureSoapShort">순비누 / 용제</dt>
                <dd id="resHpPair">0 g / 0 g</dd>
              </div>
              <div>
                <dt data-i18n="ethanolShort">에탄올 / 글리세린</dt>
                <dd id="resHpEthGly">0 g / 0 g</dd>
              </div>
              <div class="kv-accent">
                <dt data-i18n="sugarWater">설탕 / 설탕 녹일 물</dt>
                <dd id="resHpSugWater">0 g / 0 g</dd>
              </div>
            </dl>
          </div>
        </div>

        <div class="right-lower">
          <!-- 3-D 50:50 Saturated vs Unsaturated Graph -->
          <div class="fat-split-block">
            <div class="fat-split-grid">
              <div>
                <div class="fat-col-head">
                  <strong data-i18n="saturated">포화지방산</strong>
                  <span id="resSatTotal">0%</span>
                </div>
                <div class="fat-col-list" id="soapSatBars"></div>
              </div>
              <div>
                <div class="fat-col-head">
                  <strong data-i18n="unsaturated">불포화지방산</strong>
                  <span id="resUnsatTotal">0%</span>
                </div>
                <div class="fat-col-list" id="soapUnsatBars"></div>
              </div>
            </div>
          </div>

          <div class="right-actions">
            <div>
              <button type="button" class="btn-right-ghost sheet-close-btn" data-sheet-close data-i18n="closeSheet">닫기</button>
            </div>
            <div class="btn-group">
              <button type="button" class="btn-right-ghost" id="copySoapSummaryBtn" data-i18n="copySummary">요약
                복사</button>
              <button type="button" class="btn-right-ghost" id="newSoapRecipeBtn" data-i18n="newRecipe">초기화</button>
            </div>
          </div>
        </div>
      </div>

      <!-- ---------- RIGHT VIEW 2: COSMETIC LIVE SPEC ---------- -->
      <div class="right-view" id="right-cosmetic">
        <div class="right-upper">
          <div class="right-top-bar">
            <span class="mono" id="cosRightStep">01 / 05</span>
            <span class="type-pill" id="cosTypePill">TONER</span>
          </div>

          <div class="spec-kicker" id="cosSkinSub">민감성 피부</div>
          <h2 class="spec-title" id="cosResultTitle">새 화장품 레시피</h2>

          <dl class="kv-list">
            <div>
              <dt data-i18n="cosTotalWeight">총 용량</dt>
              <dd id="resCosTargetTotal">100 g</dd>
            </div>
            <div>
              <dt data-i18n="waterPhase">수상층 (워터 + 첨가물)</dt>
              <dd id="resCosWaterKv">0 / 75 g</dd>
            </div>
            <div>
              <dt data-i18n="oilPhase">유상층 (오일)</dt>
              <dd id="resCosOilKv">0 / 20 g</dd>
            </div>
            <div>
              <dt data-i18n="emulsifier">유화제</dt>
              <dd id="resCosEmulKv">0 / 5 g</dd>
            </div>
            <div>
              <dt data-i18n="eoTotal">에센셜 오일 (EO)</dt>
              <dd id="resCosEoTotal">0 dr</dd>
            </div>
            <div class="kv-accent">
              <dt data-i18n="actualTotalGram">실제 배합 합계</dt>
              <dd id="resCosActualTotal">0 g</dd>
            </div>
          </dl>
        </div>

        <div class="right-lower">
          <div class="fat-split-block" id="cosPhaseBars"></div>

          <div class="right-actions">
            <div>
              <button type="button" class="btn-right-ghost sheet-close-btn" data-sheet-close data-i18n="closeSheet">닫기</button>
            </div>
            <div class="btn-group">
              <button type="button" class="btn-right-ghost" id="copyCosSummaryBtn" data-i18n="copySummary">요약
                복사</button>
              <button type="button" class="btn-right-ghost" id="newCosRecipeBtn" data-i18n="newRecipe">초기화</button>
            </div>
          </div>
        </div>
      </div>

      <!-- ---------- RIGHT VIEW 3: OIL INSPECTOR ---------- -->
      <div class="right-view" id="right-oils">
        <div class="right-upper">
          <div class="right-top-bar">
            <span class="mono" id="oilDetailId">#01</span>
            <span class="type-pill" id="oilTypePill">DEFAULT OIL</span>
          </div>

          <div class="spec-kicker" id="oilDetailSub">Green Tea Seed Oil</div>
          <h2 class="spec-title" id="oilDetailTitle">녹차씨</h2>

          <dl class="kv-list">
            <div>
              <dt>NaOH 비누화값</dt>
              <dd id="oilSpecNaoh">0.137</dd>
            </div>
            <div>
              <dt>KOH 비누화값</dt>
              <dd id="oilSpecKoh">0.1918</dd>
            </div>
          </dl>
        </div>

        <div class="right-lower">
          <div class="fat-split-block">
            <div class="fat-split-grid">
              <div>
                <div class="fat-col-head">
                  <strong data-i18n="saturated">포화지방산</strong>
                  <span id="oilSatTotal">0%</span>
                </div>
                <div class="fat-col-list" id="oilSatBars"></div>
              </div>
              <div>
                <div class="fat-col-head">
                  <strong data-i18n="unsaturated">불포화지방산</strong>
                  <span id="oilUnsatTotal">0%</span>
                </div>
                <div class="fat-col-list" id="oilUnsatBars"></div>
              </div>
            </div>
          </div>

          <div class="right-actions">
            <div>
              <button type="button" class="btn-right-ghost sheet-close-btn" data-sheet-close data-i18n="closeSheet">닫기</button>
            </div>
            <div class="btn-group" id="oilDetailActions"></div>
          </div>
        </div>
      </div>

      <!-- ---------- RIGHT VIEW 4: SAVED RECIPE INSPECTOR ---------- -->
      <div class="right-view" id="right-recipes">
        <div id="recipeInspectorBody"
          style="display:flex;flex-direction:column;justify-content:space-between;flex:1;gap:16px;"></div>
        <div class="right-actions">
          <div>
            <button type="button" class="btn-right-ghost sheet-close-btn" data-sheet-close data-i18n="closeSheet">닫기</button>
          </div>
          <div class="btn-group" id="recipeInspectorActions"></div>
        </div>
      </div>
    </aside>
  </div>
    </div>
  </div>

  <!-- ==================== MODAL: PICKER (OIL / EMULSIFIER) ==================== -->
  <div class="modal-backdrop hidden" id="pickerModal" role="dialog" aria-modal="true">
    <div class="modal">
      <div class="modal-header">
        <h2 class="modal-title" id="pickerModalTitle">오일 선택</h2>
        <button type="button" class="icon-close" data-close-modal="pickerModal" aria-label="닫기">&times;</button>
      </div>
      <div class="modal-body">
        <input type="search" id="pickerSearchInput" class="input input-box" placeholder="이름 검색..." />
        <div class="picker-list" id="pickerList"></div>
      </div>
    </div>
  </div>

  <!-- ==================== MODAL: CUSTOM OIL EDITOR ==================== -->
  <div class="modal-backdrop hidden" id="oilModal" role="dialog" aria-modal="true">
    <div class="modal">
      <div class="modal-header">
        <h2 class="modal-title" id="oilModalTitle">사용자 오일 등록</h2>
        <button type="button" class="icon-close" data-close-modal="oilModal" aria-label="닫기">&times;</button>
      </div>
      <div class="modal-body" id="oilModalBody"></div>
    </div>
  </div>

  <!-- ==================== MODAL: SETTINGS POPUP ==================== -->
  <div class="modal-backdrop hidden" id="settingsModal" role="dialog" aria-modal="true">
    <div class="modal">
      <div class="modal-header">
        <h2 class="modal-title" data-i18n="settingsTitle">설정</h2>
        <button type="button" class="icon-close" data-close-modal="settingsModal" aria-label="닫기">&times;</button>
      </div>
      <div class="modal-body">
        <div class="settings-group">
          <span class="field-label" data-i18n="serverStatusLabel">연결 및 사용자 상태</span>
          <div class="shortcut-note" id="serverStatusBadge">확인 중...</div>
        </div>

        <div class="settings-group">
          <span class="field-label" data-i18n="themeSetting">색 테마 설정</span>
          <div class="pill-group" id="themeModeGroup">
            <button type="button" class="pill-btn active" data-theme-pref="auto">탭별 자동 (비누1 / 화장품2 / 오일3)</button>
            <button type="button" class="pill-btn" data-theme-pref="sorrento">테마 1 (Sorrento)</button>
            <button type="button" class="pill-btn" data-theme-pref="lemon">테마 2 (Lemon Sorbet)</button>
            <button type="button" class="pill-btn" data-theme-pref="firstlight">테마 3 (First Light)</button>
            <button type="button" class="pill-btn" data-theme-pref="teal">Teal Twilight</button>
          </div>
        </div>

        <div class="settings-group">
          <span class="field-label" data-i18n="langSetting">언어 (Language)</span>
          <div class="pill-group" id="langGroup">
            <button type="button" class="pill-btn active" data-set-lang="ko">한국어</button>
            <button type="button" class="pill-btn" data-set-lang="en">English</button>
          </div>
        </div>

        <div class="settings-group">
          <span class="field-label" data-i18n="flutterImportTitle">기존 Flutter 앱 데이터 불러오기</span>
          <div class="btn-group">
            <button type="button" class="btn-primary btn-sm" id="flutterImportFilesBtn" data-i18n="flutterImportFiles">파일 선택 (.txt / .csv)</button>
            <button type="button" class="btn-secondary btn-sm" id="flutterImportFolderBtn" data-i18n="flutterImportFolder">폴더 전체 선택</button>
          </div>
          <p class="shortcut-note" data-i18n="flutterImportDesc">Flutter 앱의 UserData_Recipe, UserData_Beauty, UserData_Oil 파일 또는 폴더를 선택하면 비누/화장품 레시피와 사용자 오일을 한 번에 서버로 가져옵니다.</p>
          <input type="file" id="flutterImportFilesInput" multiple accept=".txt,.csv" class="hidden" />
          <input type="file" id="flutterImportFolderInput" webkitdirectory multiple class="hidden" />
        </div>

        <div class="settings-group">
          <span class="field-label" data-i18n="dataSetting">JSON 데이터 백업 및 복원</span>
          <div class="btn-group">
            <button type="button" class="btn-secondary btn-sm" id="exportDataBtn" data-i18n="exportJson">데이터 백업</button>
            <button type="button" class="btn-secondary btn-sm" id="importDataBtn" data-i18n="importJson">데이터 복원</button>
            <input type="file" id="importFileInput" accept="application/json" class="hidden" />
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- ==================== MODAL: SHORTCUT (MAC / WIN / IOS / ANDROID) ==================== -->
  <div class="modal-backdrop hidden" id="shortcutModal" role="dialog" aria-modal="true">
    <div class="modal">
      <div class="modal-header">
        <h2 class="modal-title" data-i18n="shortcutTitle">바탕화면 바로가기 만들기</h2>
        <button type="button" class="icon-close" data-close-modal="shortcutModal" aria-label="닫기">&times;</button>
      </div>
      <div class="modal-body">
        <div class="settings-group">
          <span class="field-label" data-i18n="shortcutCurrentUrl">현재 연결 주소</span>
          <div class="shortcut-url-row">
            <input type="text" id="shortcutUrlInput" class="input input-box mono" readonly />
            <button type="button" class="btn-secondary btn-sm" id="copyShortcutUrlBtn" data-i18n="copyUrl">주소 복사</button>
          </div>
        </div>

        <div class="settings-group">
          <span class="field-label" id="shortcutDetectedLabel">기기 선택</span>
          <div class="pill-group" id="shortcutPlatformGroup">
            <button type="button" class="pill-btn" data-platform="mac">macOS</button>
            <button type="button" class="pill-btn" data-platform="win">Windows</button>
            <button type="button" class="pill-btn" data-platform="ios">iPhone / iPad</button>
            <button type="button" class="pill-btn" data-platform="android">Android</button>
          </div>
        </div>

        <div class="shortcut-panel" id="shortcutPlatformBody"></div>
      </div>
    </div>
  </div>

  <!-- Toast Notification -->
  <div class="toast-container" id="toastContainer"></div>

  <!-- Scripts -->
  <script src="./js/default-data.js"></script>
  <script src="./js/calculator.js"></script>
  <script src="./js/flutter-importer.js"></script>
  <script src="./js/data-service.js"></script>
  <script src="./js/app.js"></script>
</body>

</html>
