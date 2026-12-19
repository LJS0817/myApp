<?php
/**
 * ISMA STUDIO — REST API Endpoint
 *
 * Endpoints:
 *   GET    api.php?resource=me
 *   GET    api.php?resource=oils
 *   POST   api.php?resource=oils
 *   PUT    api.php?resource=oils&id={id}
 *   DELETE api.php?resource=oils&id={id}
 *   GET    api.php?resource=emulsifiers
 *   GET    api.php?resource=recipes[&category=soap|cosmetic]
 *   POST   api.php?resource=recipes
 *   PUT    api.php?resource=recipes&id={id}
 *   DELETE api.php?resource=recipes&id={id}
 *   POST   api.php?resource=import_flutter   (Flutter 로컬 파일 일괄 업로드/저장)
 *
 * [AI AGENT NOTES]
 * - 스키마명($ISMA_SCHEMA), 테이블명($ISMA_TABLES), 참조 키($ISMA_REF_KEYS),
 *   사용자 식별(isma_get_current_user)은 모두 db-config.php에서 중앙 관리합니다.
 * - 쓰기 작업에 로그인 필수를 강제하려면 아래 TODO [AGENT] 인증 체크 주석을 해제하세요.
 */

declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate');

require_once __DIR__ . '/db-config.php';

function isma_json_response(mixed $data, int $status = 200): never
{
    http_response_code($status);
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function isma_read_json_body(): array
{
    $raw = file_get_contents('php://input');
    if ($raw === false || trim($raw) === '') {
        return [];
    }
    $decoded = json_decode($raw, true);
    if (!is_array($decoded)) {
        isma_json_response(['error' => 'Invalid JSON request body'], 400);
    }
    return $decoded;
}

/**
 * user_id가 NULL(FK 게스트 모드)인 경우와 일반 값(정수/문자열)인 경우를 모두 안전하게 비교하는 WHERE 절 생성
 */
function isma_user_where_clause(string $userColSql, mixed $userId, array &$params): string
{
    if ($userId === null) {
        return "{$userColSql} IS NULL";
    }
    $params[':uid'] = $userId;
    return "{$userColSql} = :uid";
}

$method   = strtoupper($_SERVER['REQUEST_METHOD'] ?? 'GET');
$resource = (string) ($_GET['resource'] ?? '');
$idParam  = isset($_GET['id']) ? (int) $_GET['id'] : 0;
$user     = isma_get_current_user();
$userId   = $user['userId'] ?? null;

// TODO [AGENT]: 로그인 사용자만 쓰기(POST/PUT/DELETE)를 허용하려면 아래 주석을 해제하세요.
// if ($method !== 'GET' && !$user['isLoggedIn']) {
//     isma_json_response(['error' => 'Authentication required'], 401);
// }

if ($resource === 'me') {
    isma_json_response($user);
}

try {
    $pdo = isma_get_pdo();
} catch (Throwable $e) {
    isma_json_response([
        'error'   => 'Database connection unavailable',
        'message' => $e->getMessage(),
    ], 503);
}

$tblOils        = isma_table_sql('oils');
$tblEmulsifiers = isma_table_sql('emulsifiers');
$tblRecipes     = isma_table_sql('recipes');
$userColSql     = isma_col_sql('user_id_col');

try {
    switch ($resource) {
        // ====================================================================
        // OILS (기본 오일 + 현재 사용자의 커스텀 오일)
        // ====================================================================
        case 'oils':
            if ($method === 'GET') {
                // TODO [AGENT]: 기본 오일을 DB에 시드하지 않고 프론트 default-data.js와 병합하려면
                //               WHERE is_default = 0 AND ({$userWhere}) 만 반환하도록 조정할 수 있습니다.
                $params = [];
                $userWhere = isma_user_where_clause($userColSql, $userId, $params);
                $stmt = $pdo->prepare(
                    "SELECT id, {$userColSql} AS owner_user_id, is_default, korean, english, naoh, koh, fat_json, created_at, updated_at
                     FROM {$tblOils}
                     WHERE is_default = 1 OR ({$userWhere})
                     ORDER BY is_default DESC, id ASC"
                );
                $stmt->execute($params);
                $rows = $stmt->fetchAll();

                $result = array_map(static function (array $r): array {
                    return [
                        'id'        => (int) $r['id'],
                        'korean'    => (string) $r['korean'],
                        'english'   => (string) $r['english'],
                        'naoh'      => (float) $r['naoh'],
                        'koh'       => (float) $r['koh'],
                        'fat'       => json_decode((string) $r['fat_json'], true) ?: [],
                        'isDefault' => (bool) $r['is_default'],
                        'updatedAt' => $r['updated_at'],
                    ];
                }, $rows);

                isma_json_response($result);
            }

            if ($method === 'POST') {
                $body = isma_read_json_body();
                $stmt = $pdo->prepare(
                    "INSERT INTO {$tblOils} ({$userColSql}, is_default, korean, english, naoh, koh, fat_json)
                     VALUES (:uid, 0, :korean, :english, :naoh, :koh, :fat_json)"
                );
                $stmt->execute([
                    ':uid'      => $userId,
                    ':korean'   => trim((string) ($body['korean'] ?? '')),
                    ':english'  => trim((string) ($body['english'] ?? "User's Oil")),
                    ':naoh'     => (float) ($body['naoh'] ?? 0),
                    ':koh'      => (float) ($body['koh'] ?? 0),
                    ':fat_json' => json_encode($body['fat'] ?? [], JSON_UNESCAPED_UNICODE),
                ]);
                $newId = (int) $pdo->lastInsertId();
                isma_json_response(array_merge($body, ['id' => $newId, 'isDefault' => false]), 201);
            }

            if ($method === 'PUT') {
                if ($idParam <= 0) isma_json_response(['error' => 'Missing oil id'], 400);
                $body = isma_read_json_body();
                $params = [
                    ':id'       => $idParam,
                    ':korean'   => trim((string) ($body['korean'] ?? '')),
                    ':english'  => trim((string) ($body['english'] ?? "User's Oil")),
                    ':naoh'     => (float) ($body['naoh'] ?? 0),
                    ':koh'      => (float) ($body['koh'] ?? 0),
                    ':fat_json' => json_encode($body['fat'] ?? [], JSON_UNESCAPED_UNICODE),
                ];
                $userWhere = isma_user_where_clause($userColSql, $userId, $params);
                $stmt = $pdo->prepare(
                    "UPDATE {$tblOils}
                     SET korean = :korean, english = :english, naoh = :naoh, koh = :koh, fat_json = :fat_json
                     WHERE id = :id AND is_default = 0 AND ({$userWhere})"
                );
                $stmt->execute($params);
                isma_json_response(array_merge($body, ['id' => $idParam, 'isDefault' => false]));
            }

            if ($method === 'DELETE') {
                if ($idParam <= 0) isma_json_response(['error' => 'Missing oil id'], 400);
                $params = [':id' => $idParam];
                $userWhere = isma_user_where_clause($userColSql, $userId, $params);
                $stmt = $pdo->prepare(
                    "DELETE FROM {$tblOils} WHERE id = :id AND is_default = 0 AND ({$userWhere})"
                );
                $stmt->execute($params);
                isma_json_response(['deleted' => true, 'id' => $idParam]);
            }

            isma_json_response(['error' => 'Method not allowed'], 405);

        // ====================================================================
        // EMULSIFIERS
        // ====================================================================
        case 'emulsifiers':
            if ($method !== 'GET') isma_json_response(['error' => 'Method not allowed'], 405);
            $stmt = $pdo->query(
                "SELECT id, is_default, korean, english FROM {$tblEmulsifiers} ORDER BY id ASC"
            );
            $rows = $stmt->fetchAll();
            $result = array_map(static fn(array $r): array => [
                'id'        => (int) $r['id'],
                'korean'    => (string) $r['korean'],
                'english'   => (string) $r['english'],
                'isDefault' => (bool) $r['is_default'],
            ], $rows);
            isma_json_response($result);

        // ====================================================================
        // RECIPES (비누 & 화장품)
        // ====================================================================
        case 'recipes':
            if ($method === 'GET') {
                $category = (string) ($_GET['category'] ?? '');
                $params = [];
                $userWhere = isma_user_where_clause($userColSql, $userId, $params);

                if ($category === 'soap' || $category === 'cosmetic') {
                    $params[':cat'] = $category;
                    $stmt = $pdo->prepare(
                        "SELECT id, category, name, recipe_date, payload_json, created_at, updated_at
                         FROM {$tblRecipes}
                         WHERE ({$userWhere}) AND category = :cat
                         ORDER BY updated_at DESC, id DESC"
                    );
                } else {
                    $stmt = $pdo->prepare(
                        "SELECT id, category, name, recipe_date, payload_json, created_at, updated_at
                         FROM {$tblRecipes}
                         WHERE ({$userWhere})
                         ORDER BY updated_at DESC, id DESC"
                    );
                }
                $stmt->execute($params);
                $rows = $stmt->fetchAll();
                $result = array_map(static function (array $r): array {
                    $payload = json_decode((string) $r['payload_json'], true) ?: [];
                    $payload['id']        = (int) $r['id'];
                    $payload['category']  = (string) $r['category'];
                    $payload['name']      = (string) $r['name'];
                    $payload['date']      = (string) ($r['recipe_date'] ?? ($payload['date'] ?? ''));
                    $payload['createdAt'] = $r['created_at'];
                    $payload['updatedAt'] = $r['updated_at'];
                    return $payload;
                }, $rows);
                isma_json_response($result);
            }

            if ($method === 'POST') {
                $body = isma_read_json_body();
                $cat  = ($body['category'] ?? 'soap') === 'cosmetic' ? 'cosmetic' : 'soap';
                $name = trim((string) ($body['name'] ?? ''));
                $date = (string) ($body['date'] ?? date('Y-m-d'));

                $stmt = $pdo->prepare(
                    "INSERT INTO {$tblRecipes} ({$userColSql}, category, name, recipe_date, payload_json)
                     VALUES (:uid, :cat, :name, :rdate, :payload)"
                );
                $stmt->execute([
                    ':uid'     => $userId,
                    ':cat'     => $cat,
                    ':name'    => $name,
                    ':rdate'   => $date !== '' ? $date : date('Y-m-d'),
                    ':payload' => json_encode($body, JSON_UNESCAPED_UNICODE),
                ]);
                $newId = (int) $pdo->lastInsertId();
                $body['id'] = $newId;
                $body['date'] = $date;
                isma_json_response($body, 201);
            }

            if ($method === 'PUT') {
                if ($idParam <= 0) isma_json_response(['error' => 'Missing recipe id'], 400);
                $body = isma_read_json_body();
                $cat  = ($body['category'] ?? 'soap') === 'cosmetic' ? 'cosmetic' : 'soap';
                $name = trim((string) ($body['name'] ?? ''));
                $date = (string) ($body['date'] ?? date('Y-m-d'));

                $params = [
                    ':id'      => $idParam,
                    ':cat'     => $cat,
                    ':name'    => $name,
                    ':rdate'   => $date !== '' ? $date : date('Y-m-d'),
                    ':payload' => json_encode($body, JSON_UNESCAPED_UNICODE),
                ];
                $userWhere = isma_user_where_clause($userColSql, $userId, $params);
                $stmt = $pdo->prepare(
                    "UPDATE {$tblRecipes}
                     SET category = :cat, name = :name, recipe_date = :rdate, payload_json = :payload
                     WHERE id = :id AND ({$userWhere})"
                );
                $stmt->execute($params);
                $body['id'] = $idParam;
                isma_json_response($body);
            }

            if ($method === 'DELETE') {
                if ($idParam <= 0) isma_json_response(['error' => 'Missing recipe id'], 400);
                $params = [':id' => $idParam];
                $userWhere = isma_user_where_clause($userColSql, $userId, $params);
                $stmt = $pdo->prepare("DELETE FROM {$tblRecipes} WHERE id = :id AND ({$userWhere})");
                $stmt->execute($params);
                isma_json_response(['deleted' => true, 'id' => $idParam]);
            }

            isma_json_response(['error' => 'Method not allowed'], 405);

        // ====================================================================
        // BULK IMPORT FROM FLUTTER LOCAL FILES (오일 + 비누 + 화장품 일괄 저장)
        // ====================================================================
        case 'import_flutter':
            if ($method !== 'POST') isma_json_response(['error' => 'Method not allowed'], 405);
            $body    = isma_read_json_body();
            $oils    = is_array($body['oils'] ?? null) ? $body['oils'] : [];
            $recipes = is_array($body['recipes'] ?? null) ? $body['recipes'] : [];

            $pdo->beginTransaction();
            $importedOils = 0;
            $importedRecipes = 0;

            $oilStmt = $pdo->prepare(
                "INSERT INTO {$tblOils} ({$userColSql}, is_default, korean, english, naoh, koh, fat_json)
                 VALUES (:uid, 0, :korean, :english, :naoh, :koh, :fat_json)"
            );
            foreach ($oils as $o) {
                $oilStmt->execute([
                    ':uid'      => $userId,
                    ':korean'   => trim((string) ($o['korean'] ?? '')),
                    ':english'  => trim((string) ($o['english'] ?? "User's Oil")),
                    ':naoh'     => (float) ($o['naoh'] ?? 0),
                    ':koh'      => (float) ($o['koh'] ?? 0),
                    ':fat_json' => json_encode($o['fat'] ?? [], JSON_UNESCAPED_UNICODE),
                ]);
                $importedOils++;
            }

            $recStmt = $pdo->prepare(
                "INSERT INTO {$tblRecipes} ({$userColSql}, category, name, recipe_date, payload_json)
                 VALUES (:uid, :cat, :name, :rdate, :payload)"
            );
            foreach ($recipes as $r) {
                $cat  = ($r['category'] ?? 'soap') === 'cosmetic' ? 'cosmetic' : 'soap';
                $date = (string) ($r['date'] ?? date('Y-m-d'));
                $recStmt->execute([
                    ':uid'     => $userId,
                    ':cat'     => $cat,
                    ':name'    => trim((string) ($r['name'] ?? '')),
                    ':rdate'   => $date !== '' ? $date : date('Y-m-d'),
                    ':payload' => json_encode($r, JSON_UNESCAPED_UNICODE),
                ]);
                $importedRecipes++;
            }

            $pdo->commit();
            isma_json_response([
                'importedOils'    => $importedOils,
                'importedRecipes' => $importedRecipes,
            ], 201);

        default:
            isma_json_response(['error' => 'Unknown resource'], 404);
    }
} catch (Throwable $e) {
    if ($pdo->inTransaction()) {
        $pdo->rollBack();
    }
    isma_json_response([
        'error'   => 'Server error',
        'message' => $e->getMessage(),
    ], 500);
}
