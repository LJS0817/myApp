/**
 * ISMA 데이터 서비스 계층 (Repository Abstraction)
 *
 * - index.php 에서 주입한 window.ISMA_SERVER_CONFIG 를 감지하면 기본 'api' 모드로 동작합니다.
 * - wp-config.php 미설정(HTTP 503) 또는 비-PHP 로컬 실행 환경에서는 자동으로 localStorage 폴백하여
 *   UI 및 계산 기능이 중단 없이 동작하도록 처리합니다.
 *
 * PHP API 엔드포인트 (web/api.php):
 *   GET    api.php?resource=me
 *   GET    api.php?resource=oils
 *   POST   api.php?resource=oils
 *   PUT    api.php?resource=oils&id={id}
 *   DELETE api.php?resource=oils&id={id}
 *   GET    api.php?resource=emulsifiers
 *   GET    api.php?resource=recipes[&category={soap|cosmetic}]
 *   POST   api.php?resource=recipes
 *   PUT    api.php?resource=recipes&id={id}
 *   DELETE api.php?resource=recipes&id={id}
 *   POST   api.php?resource=import_flutter
 */
(function (global) {
  'use strict';

  const STORAGE_KEYS = {
    USER_OILS: 'isma_web_user_oils_v1',
    RECIPES: 'isma_web_recipes_v1',
    PREFS: 'isma_web_prefs_v1',
  };

  class DataService {
    constructor(options = {}) {
      const serverCfg = global.ISMA_SERVER_CONFIG || null;
      this.mode = options.mode || (serverCfg && serverCfg.mode) || 'local';
      this.apiBaseUrl = options.apiBaseUrl || (serverCfg && serverCfg.apiBaseUrl) || './api.php';
      this.user = (serverCfg && serverCfg.user) || { userId: 0, displayName: 'Guest', isLoggedIn: false };
      this.wpConfigLoaded = Boolean(serverCfg && serverCfg.wpConfigLoaded);
      this.isServerConnected = false;
      this.fallbackReason = '';
    }

    getStatus() {
      return {
        mode: this.mode,
        isServerConnected: this.isServerConnected,
        wpConfigLoaded: this.wpConfigLoaded,
        user: this.user,
        fallbackReason: this.fallbackReason,
      };
    }

    // ---------- Internal Helpers ----------
    _readStorage(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch (e) {
        console.error('Storage read error:', e);
        return fallback;
      }
    }

    _writeStorage(key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch (e) {
        console.error('Storage write error:', e);
      }
    }

    async _apiRequest(resource, method = 'GET', body = null, query = {}) {
      const params = new URLSearchParams({ resource, ...query });
      const res = await fetch(`${this.apiBaseUrl}?${params.toString()}`, {
        method,
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: body !== null ? JSON.stringify(body) : undefined,
      });
      if (!res.ok) {
        const err = new Error(`API ${method} ${resource} failed (${res.status})`);
        err.status = res.status;
        throw err;
      }
      this.isServerConnected = true;
      this.fallbackReason = '';
      return res.json();
    }

    _handleApiFallback(err) {
      // Fallback to localStorage only when DB is not configured (503) or network/non-PHP environment fails
      if (!err || err.status === 503 || err.status === 404 || err.status === undefined) {
        this.isServerConnected = false;
        this.mode = 'local';
        this.fallbackReason = err && err.status === 503 ? 'db_unavailable' : 'offline_or_static';
        console.warn('[ISMA DataService] API unavailable, falling back to localStorage:', err ? err.message : '');
        return true;
      }
      return false;
    }

    // ---------- Current User ----------
    async fetchCurrentUser() {
      if (this.mode !== 'api') return this.user;
      try {
        const u = await this._apiRequest('me', 'GET');
        if (u && typeof u === 'object') this.user = u;
        return this.user;
      } catch (err) {
        this._handleApiFallback(err);
        return this.user;
      }
    }

    // ---------- Oils ----------
    async getOils() {
      const defaults = (global.ISMA_DEFAULT_OILS || []).map((o) => ({ ...o, isDefault: true }));
      if (this.mode === 'api') {
        try {
          const rows = await this._apiRequest('oils', 'GET');
          const hasDefaults = Array.isArray(rows) && rows.some((o) => o.isDefault);
          if (hasDefaults) return rows;
          const userOnly = Array.isArray(rows) ? rows.filter((o) => !o.isDefault) : [];
          return [...defaults, ...userOnly];
        } catch (err) {
          if (!this._handleApiFallback(err)) throw err;
        }
      }
      const userOils = this._readStorage(STORAGE_KEYS.USER_OILS, []).map((o) => ({
        ...o,
        isDefault: false,
      }));
      return [...defaults, ...userOils];
    }

    async saveUserOil(oil) {
      if (this.mode === 'api') {
        try {
          return oil.id
            ? await this._apiRequest('oils', 'PUT', oil, { id: oil.id })
            : await this._apiRequest('oils', 'POST', oil);
        } catch (err) {
          if (!this._handleApiFallback(err)) throw err;
        }
      }
      const userOils = this._readStorage(STORAGE_KEYS.USER_OILS, []);
      const now = new Date().toISOString();
      if (oil.id) {
        const idx = userOils.findIndex((o) => String(o.id) === String(oil.id));
        const updated = { ...oil, isDefault: false, updatedAt: now };
        if (idx >= 0) userOils[idx] = updated;
        else userOils.push(updated);
        this._writeStorage(STORAGE_KEYS.USER_OILS, userOils);
        return updated;
      } else {
        const maxId = userOils.reduce((m, o) => Math.max(m, Number(o.id) || 10000), 10000);
        const created = {
          ...oil,
          id: maxId + 1,
          isDefault: false,
          createdAt: now,
          updatedAt: now,
        };
        userOils.push(created);
        this._writeStorage(STORAGE_KEYS.USER_OILS, userOils);
        return created;
      }
    }

    async deleteUserOil(oilId) {
      if (this.mode === 'api') {
        try {
          return await this._apiRequest('oils', 'DELETE', null, { id: oilId });
        } catch (err) {
          if (!this._handleApiFallback(err)) throw err;
        }
      }
      const userOils = this._readStorage(STORAGE_KEYS.USER_OILS, []);
      const next = userOils.filter((o) => String(o.id) !== String(oilId));
      this._writeStorage(STORAGE_KEYS.USER_OILS, next);
      return { deleted: true, id: oilId };
    }

    // ---------- Emulsifiers ----------
    async getEmulsifiers() {
      const defaults = (global.ISMA_DEFAULT_EMULSIFIERS || []).map((e) => ({ ...e }));
      if (this.mode === 'api') {
        try {
          const rows = await this._apiRequest('emulsifiers', 'GET');
          return Array.isArray(rows) && rows.length > 0 ? rows : defaults;
        } catch (err) {
          if (!this._handleApiFallback(err)) throw err;
        }
      }
      return defaults;
    }

    // ---------- Recipes (Soap & Cosmetic) ----------
    async getRecipes(category = null) {
      if (this.mode === 'api') {
        try {
          return await this._apiRequest('recipes', 'GET', null, category ? { category } : {});
        } catch (err) {
          if (!this._handleApiFallback(err)) throw err;
        }
      }
      const all = this._readStorage(STORAGE_KEYS.RECIPES, []);
      const filtered = category ? all.filter((r) => r.category === category) : all;
      return filtered.sort((a, b) => (b.updatedAt || '').localeCompare(a.updatedAt || ''));
    }

    async saveRecipe(recipe) {
      if (this.mode === 'api') {
        try {
          return recipe.id
            ? await this._apiRequest('recipes', 'PUT', recipe, { id: recipe.id })
            : await this._apiRequest('recipes', 'POST', recipe);
        } catch (err) {
          if (!this._handleApiFallback(err)) throw err;
        }
      }
      const all = this._readStorage(STORAGE_KEYS.RECIPES, []);
      const now = new Date().toISOString();
      const today = now.slice(0, 10);
      if (recipe.id) {
        const idx = all.findIndex((r) => String(r.id) === String(recipe.id));
        const updated = { ...recipe, date: recipe.date || today, updatedAt: now };
        if (idx >= 0) all[idx] = updated;
        else all.push(updated);
        this._writeStorage(STORAGE_KEYS.RECIPES, all);
        return updated;
      } else {
        const created = {
          ...recipe,
          id: `rec_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          date: recipe.date || today,
          createdAt: now,
          updatedAt: now,
        };
        all.push(created);
        this._writeStorage(STORAGE_KEYS.RECIPES, all);
        return created;
      }
    }

    async deleteRecipe(recipeId) {
      if (this.mode === 'api') {
        try {
          return await this._apiRequest('recipes', 'DELETE', null, { id: recipeId });
        } catch (err) {
          if (!this._handleApiFallback(err)) throw err;
        }
      }
      const all = this._readStorage(STORAGE_KEYS.RECIPES, []);
      const next = all.filter((r) => String(r.id) !== String(recipeId));
      this._writeStorage(STORAGE_KEYS.RECIPES, next);
      return { deleted: true, id: recipeId };
    }

    // ---------- Bulk Import from Legacy Flutter Local Files ----------
    async importFlutterData(bundle) {
      const oils = Array.isArray(bundle && bundle.oils) ? bundle.oils : [];
      const recipes = Array.isArray(bundle && bundle.recipes) ? bundle.recipes : [];

      if (this.mode === 'api') {
        try {
          return await this._apiRequest('import_flutter', 'POST', { oils, recipes });
        } catch (err) {
          if (!this._handleApiFallback(err)) throw err;
        }
      }

      let importedOils = 0;
      let importedRecipes = 0;
      for (const o of oils) {
        await this.saveUserOil({ ...o, id: undefined });
        importedOils++;
      }
      for (const r of recipes) {
        await this.saveRecipe({ ...r, id: undefined });
        importedRecipes++;
      }
      return { importedOils, importedRecipes };
    }

    // ---------- Export / Import (JSON Backup) ----------
    exportAllLocalData() {
      return {
        exportedAt: new Date().toISOString(),
        userOils: this._readStorage(STORAGE_KEYS.USER_OILS, []),
        recipes: this._readStorage(STORAGE_KEYS.RECIPES, []),
      };
    }

    async exportAllData() {
      const [oils, recipes] = await Promise.all([this.getOils(), this.getRecipes()]);
      return {
        exportedAt: new Date().toISOString(),
        userOils: oils.filter((o) => !o.isDefault),
        recipes,
      };
    }

    async importAllData(payload) {
      if (!payload || typeof payload !== 'object') throw new Error('Invalid backup format');
      const userOils = Array.isArray(payload.userOils) ? payload.userOils : [];
      const recipes = Array.isArray(payload.recipes) ? payload.recipes : [];
      if (this.mode === 'api') {
        return this.importFlutterData({ oils: userOils, recipes });
      }
      this._writeStorage(STORAGE_KEYS.USER_OILS, userOils);
      this._writeStorage(STORAGE_KEYS.RECIPES, recipes);
      return { importedOils: userOils.length, importedRecipes: recipes.length };
    }

    importAllLocalData(payload) {
      if (!payload || typeof payload !== 'object') throw new Error('Invalid backup format');
      if (Array.isArray(payload.userOils)) {
        this._writeStorage(STORAGE_KEYS.USER_OILS, payload.userOils);
      }
      if (Array.isArray(payload.recipes)) {
        this._writeStorage(STORAGE_KEYS.RECIPES, payload.recipes);
      }
    }

    // ---------- Preferences ----------
    getPrefs() {
      return this._readStorage(STORAGE_KEYS.PREFS, { lang: 'ko' });
    }

    savePrefs(prefs) {
      this._writeStorage(STORAGE_KEYS.PREFS, prefs);
    }
  }

  global.IsmaDataService = new DataService();
  global.IsmaDataServiceClass = DataService;
})(window);
