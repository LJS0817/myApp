/**
 * ISMA 데이터 서비스 계층 (Repository Abstraction)
 *
 * - 현재(.html 단계): MODE = 'local' (localStorage + default-data.js)
 * - 추후(.php 전환 시): MODE = 'api' 로 전환하여 wp-config.php 기반 PHP API 엔드포인트와 통신
 *
 * 예정 PHP API 스펙 (전환 승인 후 구현):
 *   GET    api.php?resource=oils
 *   POST   api.php?resource=oils
 *   PUT    api.php?resource=oils&id={id}
 *   DELETE api.php?resource=oils&id={id}
 *   GET    api.php?resource=emulsifiers
 *   GET    api.php?resource=recipes&category={soap|cosmetic}
 *   POST   api.php?resource=recipes
 *   PUT    api.php?resource=recipes&id={id}
 *   DELETE api.php?resource=recipes&id={id}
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
      this.mode = options.mode || 'local'; // 'local' | 'api'
      this.apiBaseUrl = options.apiBaseUrl || './api.php';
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
        headers: { 'Content-Type': 'application/json' },
        body: body ? JSON.stringify(body) : undefined,
      });
      if (!res.ok) {
        throw new Error(`API ${method} ${resource} failed (${res.status})`);
      }
      return res.json();
    }

    // ---------- Oils ----------
    async getOils() {
      if (this.mode === 'api') {
        return this._apiRequest('oils', 'GET');
      }
      const defaults = (global.ISMA_DEFAULT_OILS || []).map((o) => ({ ...o, isDefault: true }));
      const userOils = this._readStorage(STORAGE_KEYS.USER_OILS, []).map((o) => ({
        ...o,
        isDefault: false,
      }));
      return [...defaults, ...userOils];
    }

    async saveUserOil(oil) {
      if (this.mode === 'api') {
        return oil.id
          ? this._apiRequest('oils', 'PUT', oil, { id: oil.id })
          : this._apiRequest('oils', 'POST', oil);
      }
      const userOils = this._readStorage(STORAGE_KEYS.USER_OILS, []);
      const now = new Date().toISOString();
      if (oil.id) {
        const idx = userOils.findIndex((o) => o.id === oil.id);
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
        return this._apiRequest('oils', 'DELETE', null, { id: oilId });
      }
      const userOils = this._readStorage(STORAGE_KEYS.USER_OILS, []);
      const next = userOils.filter((o) => o.id !== oilId);
      this._writeStorage(STORAGE_KEYS.USER_OILS, next);
      return { deleted: true, id: oilId };
    }

    // ---------- Emulsifiers ----------
    async getEmulsifiers() {
      if (this.mode === 'api') {
        return this._apiRequest('emulsifiers', 'GET');
      }
      return (global.ISMA_DEFAULT_EMULSIFIERS || []).map((e) => ({ ...e }));
    }

    // ---------- Recipes (Soap & Cosmetic) ----------
    async getRecipes(category = null) {
      if (this.mode === 'api') {
        return this._apiRequest('recipes', 'GET', null, category ? { category } : {});
      }
      const all = this._readStorage(STORAGE_KEYS.RECIPES, []);
      const filtered = category ? all.filter((r) => r.category === category) : all;
      return filtered.sort((a, b) => (b.updatedAt || '').localeCompare(a.updatedAt || ''));
    }

    async saveRecipe(recipe) {
      if (this.mode === 'api') {
        return recipe.id
          ? this._apiRequest('recipes', 'PUT', recipe, { id: recipe.id })
          : this._apiRequest('recipes', 'POST', recipe);
      }
      const all = this._readStorage(STORAGE_KEYS.RECIPES, []);
      const now = new Date().toISOString();
      const today = now.slice(0, 10);
      if (recipe.id) {
        const idx = all.findIndex((r) => r.id === recipe.id);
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
        return this._apiRequest('recipes', 'DELETE', null, { id: recipeId });
      }
      const all = this._readStorage(STORAGE_KEYS.RECIPES, []);
      const next = all.filter((r) => r.id !== recipeId);
      this._writeStorage(STORAGE_KEYS.RECIPES, next);
      return { deleted: true, id: recipeId };
    }

    // ---------- Export / Import (Local Backup) ----------
    exportAllLocalData() {
      return {
        exportedAt: new Date().toISOString(),
        userOils: this._readStorage(STORAGE_KEYS.USER_OILS, []),
        recipes: this._readStorage(STORAGE_KEYS.RECIPES, []),
      };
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

  global.IsmaDataService = new DataService({ mode: 'local' });
  global.IsmaDataServiceClass = DataService;
})(window);
