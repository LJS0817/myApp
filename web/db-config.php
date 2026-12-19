<?php
/**
 * ISMA STUDIO — Database, Schema, Table & Reference Key Configuration
 *
 * ============================================================================
 * [AI AGENT INTEGRATION GUIDE]
 * 이 파일은 실제 서버(WordPress 등) 배포 시 다른 AI 에이전트가
 * DB 연결 정보, 스키마명, 테이블명, 참조 키(외래키/컬럼명), 로그인 사용자 인증을
 * 한 곳에서 설정할 수 있도록 설계되었습니다.
 * 아래 TODO [AGENT] 1~4번 항목만 실제 서버 환경에 맞게 채우면 api.php가 자동 반영합니다.
 * ============================================================================
 */

declare(strict_types=1);

// ----------------------------------------------------------------------------
// 1. wp-config.php 경로 탐색 및 DB 상수 로드
// TODO [AGENT]: 실제 서버에서 wp-config.php 위치가 다르면 후보 경로 맨 앞에 추가하세요.
// ----------------------------------------------------------------------------
$wpConfigCandidates = [
    __DIR__ . '/wp-config.php',
    dirname(__DIR__) . '/wp-config.php',
    dirname(__DIR__, 2) . '/wp-config.php',
    dirname(__DIR__, 3) . '/wp-config.php',
    // TODO [AGENT]: 예) '/var/www/html/wp-config.php',
];

$wpConfigLoaded = false;
$table_prefix = $table_prefix ?? 'wp_';

foreach ($wpConfigCandidates as $candidate) {
    if (is_file($candidate) && is_readable($candidate)) {
        // wp-config.php 내부에서 wp-settings.php가 자동 실행되어 HTML 출력/리다이렉트되는 것을 방지하려면
        // 필요 시 상수만 파싱하거나 SHORTINIT을 사용하세요.
        if (!defined('SHORTINIT')) {
            define('SHORTINIT', true);
        }
        require_once $candidate;
        $wpConfigLoaded = true;
        break;
    }
}

// ----------------------------------------------------------------------------
// 2. 스키마명 및 테이블명 매핑
// TODO [AGENT]: schema.sql을 적용한 실제 스키마명과 테이블명에 맞게 수정하세요.
//               $ISMA_SCHEMA를 빈 문자열('')로 두면 PDO 접속 기본 DB(DB_NAME)를 사용합니다.
// ----------------------------------------------------------------------------
$ISMA_SCHEMA = defined('DB_NAME') && is_string(DB_NAME) ? DB_NAME : ''; // TODO [AGENT]: 별도 스키마 사용 시 스키마명 지정
$ISMA_TABLE_PREFIX = isset($table_prefix) && is_string($table_prefix) ? $table_prefix : 'wp_';

$ISMA_TABLES = [
    'oils'        => $ISMA_TABLE_PREFIX . 'isma_oils',         // TODO [AGENT]: 기본 + 사용자 오일 테이블명
    'emulsifiers' => $ISMA_TABLE_PREFIX . 'isma_emulsifiers',  // TODO [AGENT]: 유화제 마스터 테이블명
    'recipes'     => $ISMA_TABLE_PREFIX . 'isma_recipes',      // TODO [AGENT]: 비누/화장품 레시피 테이블명
    'users'       => $ISMA_TABLE_PREFIX . 'users',             // TODO [AGENT]: 참조 대상 기존 회원 테이블명 (예: wp_users, g5_member)
];

// ----------------------------------------------------------------------------
// 3. 참조 키(컬럼명) 및 비로그인 사용자 키 정책
// TODO [AGENT]: 서버의 회원 PK 컬럼명이나 FK 정책(NULL vs 0)에 맞게 조정하세요.
//               - user_id_col: oils/recipes 테이블에서 소유 사용자를 가리키는 FK 컬럼명
//               - users_pk_col: 참조 대상 회원 테이블($ISMA_TABLES['users'])의 PK 컬럼명
//               - guest_user_id: 비로그인(게스트) 상태일 때 user_id에 저장할 값
//                 * FOREIGN KEY 제약조건을 켠 경우 반드시 null 로 두세요 (0은 부모 테이블에 없어 FK 오류 발생).
//                 * FK 없이 NOT NULL DEFAULT 0 으로 운영할 경우 0 으로 설정하세요.
// ----------------------------------------------------------------------------
$ISMA_REF_KEYS = [
    'user_id_col'   => 'user_id', // TODO [AGENT]: oils/recipes의 사용자 참조 컬럼명 (예: user_id, member_id)
    'users_pk_col'  => 'ID',      // TODO [AGENT]: 회원 테이블의 PK 컬럼명 (예: WordPress는 ID, 일반은 id/mb_no)
    'guest_user_id' => null,      // TODO [AGENT]: FK 사용 시 null 권장, 비-FK 정수형 기본값 사용 시 0
];

/**
 * 스키마명 + 테이블명을 안전한 SQL 식별자(`schema`.`table` 또는 `table`)로 조합합니다.
 */
function isma_table_sql(string $tableKey): string
{
    global $ISMA_SCHEMA, $ISMA_TABLES;
    $table = $ISMA_TABLES[$tableKey] ?? '';
    if ($table === '' || !preg_match('/^[A-Za-z0-9_]+$/', $table)) {
        throw new RuntimeException("Invalid table mapping for key: {$tableKey}");
    }
    if (is_string($ISMA_SCHEMA) && $ISMA_SCHEMA !== '') {
        if (!preg_match('/^[A-Za-z0-9_]+$/', $ISMA_SCHEMA)) {
            throw new RuntimeException("Invalid schema name: {$ISMA_SCHEMA}");
        }
        return "`{$ISMA_SCHEMA}`.`{$table}`";
    }
    return "`{$table}`";
}

/**
 * 참조 컬럼명(예: user_id)을 안전한 SQL 식별자로 반환합니다.
 */
function isma_col_sql(string $refKey): string
{
    global $ISMA_REF_KEYS;
    $col = (string) ($ISMA_REF_KEYS[$refKey] ?? '');
    if ($col === '' || !preg_match('/^[A-Za-z0-9_]+$/', $col)) {
        throw new RuntimeException("Invalid column mapping for key: {$refKey}");
    }
    return "`{$col}`";
}

// ----------------------------------------------------------------------------
// 4. 현재 로그인 사용자 식별 함수
// TODO [AGENT]: WordPress 로그인 사용자(get_current_user_id()) 또는
//               사이트 세션($_SESSION['user_id'])과 연동하세요.
//               userId 타입은 $ISMA_TABLES['users'].$ISMA_REF_KEYS['users_pk_col'] 와 일치해야 합니다.
// ----------------------------------------------------------------------------
function isma_get_current_user(): array
{
    global $ISMA_REF_KEYS;

    // TODO [AGENT]: WordPress 환경 예시 (wp-load.php 로드 후):
    // if (function_exists('get_current_user_id')) {
    //     $uid = (int) get_current_user_id();
    //     $user = $uid > 0 && function_exists('wp_get_current_user') ? wp_get_current_user() : null;
    //     return [
    //         'userId'      => $uid > 0 ? $uid : $ISMA_REF_KEYS['guest_user_id'],
    //         'displayName' => $user ? (string) $user->display_name : 'Guest',
    //         'isLoggedIn'  => $uid > 0,
    //     ];
    // }

    // TODO [AGENT]: 일반 PHP 세션 환경 예시:
    // if (session_status() === PHP_SESSION_NONE) { session_start(); }
    // $uid = $_SESSION['user_id'] ?? $ISMA_REF_KEYS['guest_user_id'];

    return [
        'userId'      => $ISMA_REF_KEYS['guest_user_id'],
        'displayName' => 'Guest',
        'isLoggedIn'  => false,
    ];
}

// ----------------------------------------------------------------------------
// 5. PDO 데이터베이스 연결 생성 (wp-config.php의 DB_* 상수 사용)
// ----------------------------------------------------------------------------
function isma_get_pdo(): PDO
{
    static $pdo = null;
    if ($pdo instanceof PDO) {
        return $pdo;
    }

    if (!defined('DB_HOST') || !defined('DB_NAME') || !defined('DB_USER') || !defined('DB_PASSWORD')) {
        throw new RuntimeException(
            'wp-config.php를 찾지 못했거나 DB_HOST/DB_NAME/DB_USER/DB_PASSWORD 상수가 정의되지 않았습니다. db-config.php의 $wpConfigCandidates 경로를 확인하세요.'
        );
    }

    $host = (string) DB_HOST;
    $port = '';
    if (str_contains($host, ':')) {
        [$host, $port] = explode(':', $host, 2);
    }

    $charset = defined('DB_CHARSET') && DB_CHARSET ? (string) DB_CHARSET : 'utf8mb4';
    $dsn = sprintf('mysql:host=%s;%sdbname=%s;charset=%s', $host, $port !== '' ? "port={$port};" : '', DB_NAME, $charset);

    $pdo = new PDO($dsn, (string) DB_USER, (string) DB_PASSWORD, [
        PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES   => false,
    ]);

    return $pdo;
}
