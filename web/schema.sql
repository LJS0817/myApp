-- ============================================================================
-- ISMA STUDIO — Database Schema Template (MySQL / MariaDB)
-- ============================================================================
-- [AI AGENT INSTRUCTIONS]
-- 이 스키마를 실제 서버 DB에 적용하기 전에, 대상 서버의 환경(wp-config.php 및 기존 DB)을
-- 조회하여 아래 항목을 서버 환경에 맞게 치환/조정한 뒤 실행하세요.
--
-- 1) 스키마명 (Database / Schema Name)
--    - {{SCHEMA_NAME}} : wp-config.php의 DB_NAME 또는 이 앱을 배치할 대상 스키마명
--
-- 2) 테이블명 및 접두사 (Table Prefix & Names)
--    - {{TABLE_PREFIX}} : wp-config.php의 $table_prefix (예: wp_, g5_, custom_)
--    - 변경한 테이블명은 반드시 web/db-config.php 의 $ISMA_TABLES 와 동일하게 맞추세요.
--
-- 3) 참조 키 / 외래키 (Foreign Key -> 기존 회원 테이블)
--    - {{USERS_TABLE}}   : 기존 서버의 사용자 테이블명 (예: wp_users, members, users)
--    - {{USERS_PK_COL}}  : 사용자 테이블의 기본키 컬럼명 (예: ID, user_id, mb_no)
--    - {{USERS_PK_TYPE}} : 사용자 테이블 PK의 정확한 데이터 타입 (예: BIGINT UNSIGNED, INT, VARCHAR(64))
--      * 주의: 외래키(FOREIGN KEY)를 활성화하려면 user_id 컬럼 타입이 {{USERS_PK_TYPE}}과
--              정확히 일치해야 하며, 참조 대상 테이블({{USERS_TABLE}})의 엔진도 InnoDB여야 합니다.
--      * 기존 회원 테이블이 MyISAM이거나 비로그인 게스트(user_id=NULL/0) 저장을 허용해야 한다면
--        FOREIGN KEY 제약조건은 제거하고 일반 INDEX만 유지하세요.
--
-- 4) JSON 컬럼 호환성
--    - MySQL 5.7.8+ / MariaDB 10.2.7+ 는 JSON 타입을 지원합니다.
--    - 구버전 DB라면 `JSON`을 `LONGTEXT`로 치환하세요 (PHP api.php는 문자열 JSON과 동일하게 처리).
-- ============================================================================

-- TODO [AGENT]: 대상 스키마 선택 (wp-config.php의 DB_NAME으로 치환)
-- USE `{{SCHEMA_NAME}}`;

-- ----------------------------------------------------------------------------
-- 1. 오일 마스터 및 사용자 커스텀 오일 테이블
--    (db-config.php 매핑 키: $ISMA_TABLES['oils'])
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `{{SCHEMA_NAME}}`.`{{TABLE_PREFIX}}isma_oils` (
  `id`          BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '오일 고유 ID',
  `user_id`     BIGINT UNSIGNED NULL DEFAULT NULL       COMMENT 'TODO [AGENT]: {{USERS_PK_TYPE}} 맞춤. NULL(또는 0)=기본 마스터 오일, 값 있음=사용자 커스텀 오일',
  `is_default`  TINYINT(1)      NOT NULL DEFAULT 0      COMMENT '1=기본 74종 마스터, 0=사용자 등록 오일',
  `korean`      VARCHAR(120)    NOT NULL                COMMENT '오일 한글명',
  `english`     VARCHAR(120)    NOT NULL DEFAULT ''     COMMENT '오일 영문명',
  `naoh`        DECIMAL(8,5)    NOT NULL DEFAULT 0.00000 COMMENT 'NaOH 비누화값',
  `koh`         DECIMAL(8,5)    NOT NULL DEFAULT 0.00000 COMMENT 'KOH 비누화값',
  `fat_json`    JSON            NOT NULL                COMMENT '지방산 9종 JSON: {"lauric":0,"myristic":0,"palmitic":0,"stearic":0,"palmitoleic":0,"ricinoleic":0,"oleic":0,"linoleic":0,"linolenic":0}',
  `created_at`  DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at`  DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_isma_oils_user` (`user_id`, `is_default`)
  -- TODO [AGENT]: 기존 회원 테이블({{USERS_TABLE}})이 InnoDB이고 FK가 필요하면 아래 주석을 해제하고 치환하세요.
  -- , CONSTRAINT `fk_isma_oils_user`
  --     FOREIGN KEY (`user_id`)
  --     REFERENCES `{{SCHEMA_NAME}}`.`{{USERS_TABLE}}` (`{{USERS_PK_COL}}`)
  --     ON DELETE CASCADE
  --     ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 2. 유화제 마스터 테이블 (기본 13종 + 필요 시 확장)
--    (db-config.php 매핑 키: $ISMA_TABLES['emulsifiers'])
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `{{SCHEMA_NAME}}`.`{{TABLE_PREFIX}}isma_emulsifiers` (
  `id`          BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '유화제 고유 ID',
  `is_default`  TINYINT(1)      NOT NULL DEFAULT 1      COMMENT '1=기본 13종, 0=관리자/사용자 추가',
  `korean`      VARCHAR(120)    NOT NULL                COMMENT '유화제 한글명',
  `english`     VARCHAR(160)    NOT NULL DEFAULT ''     COMMENT '유화제 영문명',
  `created_at`  DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 3. 사용자 비누/화장품 레시피 테이블
--    (db-config.php 매핑 키: $ISMA_TABLES['recipes'])
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `{{SCHEMA_NAME}}`.`{{TABLE_PREFIX}}isma_recipes` (
  `id`           BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '레시피 고유 ID',
  `user_id`      BIGINT UNSIGNED NULL DEFAULT NULL       COMMENT 'TODO [AGENT]: {{USERS_PK_TYPE}} 맞춤. 소유 사용자 ID (비로그인 허용 시 NULL 또는 0)',
  `category`     ENUM('soap','cosmetic') NOT NULL DEFAULT 'soap' COMMENT 'soap=비누, cosmetic=화장품',
  `name`         VARCHAR(180)    NOT NULL DEFAULT ''     COMMENT '레시피 이름',
  `recipe_date`  DATE            NULL                    COMMENT '작성/제조 일자 (YYYY-MM-DD)',
  `payload_json` JSON            NOT NULL                COMMENT '레시피 전체 JSON (soapType, isLyeWater, params, oils, superfats, additives, ratios, items, memo 등)',
  `created_at`   DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at`   DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_isma_recipes_user_cat` (`user_id`, `category`, `updated_at`)
  -- TODO [AGENT]: 기존 회원 테이블({{USERS_TABLE}})이 InnoDB이고 FK가 필요하면 아래 주석을 해제하고 치환하세요.
  -- , CONSTRAINT `fk_isma_recipes_user`
  --     FOREIGN KEY (`user_id`)
  --     REFERENCES `{{SCHEMA_NAME}}`.`{{USERS_TABLE}}` (`{{USERS_PK_COL}}`)
  --     ON DELETE CASCADE
  --     ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
