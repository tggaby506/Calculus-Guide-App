// Modul de stocare persistenta folosind IndexedDB + fallback instant in localStorage
// Garantat fara blocare chiar si pe protocolul local file:///
const DB_NAME = "GhidAnalizaExercisesDB";
const LEGACY_DB_NAME = "GhiuMathExercisesDB";
const DB_VERSION = 1;
const STORE_NAME = "user_solutions";
const LS_FALLBACK_KEY = "GhidAnalizaSolutions_v1";
const LEGACY_LS_FALLBACK_KEY = "GhiuMathSolutions_v1";

class MathExerciseDB {
  constructor() {
    this.db = null;
    this.initPromise = this.init();
  }

  _readLocalCache() {
    try {
      let raw = localStorage.getItem(LS_FALLBACK_KEY);
      if (!raw) {
        raw = localStorage.getItem(LEGACY_LS_FALLBACK_KEY);
        if (raw) {
          try { localStorage.setItem(LS_FALLBACK_KEY, raw); } catch (e) {}
        }
      }
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  _writeLocalCache(map) {
    try {
      const serialized = JSON.stringify(map);
      localStorage.setItem(LS_FALLBACK_KEY, serialized);
      try { localStorage.setItem(LEGACY_LS_FALLBACK_KEY, serialized); } catch (e) {}
    } catch (e) {
      console.warn("Atenție: localStorage plin sau indisponibil, se folosește doar IndexedDB.", e);
    }
  }

  getAllSolutionsSync() {
    return this._readLocalCache();
  }

  async init() {
    if (typeof indexedDB === "undefined") return null;
    return new Promise((resolve) => {
      let settled = false;
      const finish = (dbInstance) => {
        if (!settled) {
          settled = true;
          this.db = dbInstance || null;
          resolve(this.db);
        }
      };

      // Timeout de siguranta (600ms) pentru a nu bloca niciodata interfata pe file:///
      const timer = setTimeout(() => {
        finish(null);
      }, 600);

      try {
        const request = indexedDB.open(DB_NAME, DB_VERSION);

        request.onupgradeneeded = (event) => {
          const db = event.target.result;
          if (!db.objectStoreNames.contains(STORE_NAME)) {
            const store = db.createObjectStore(STORE_NAME, { keyPath: "exerciseId" });
            store.createIndex("status", "status", { unique: false });
            store.createIndex("isFavorite", "isFavorite", { unique: false });
            store.createIndex("updatedAt", "updatedAt", { unique: false });
          }
        };

        request.onsuccess = (event) => {
          clearTimeout(timer);
          const db = event.target.result;
          db.onversionchange = () => db.close();
          finish(db);
        };

        request.onerror = () => {
          clearTimeout(timer);
          finish(null);
        };

        request.onblocked = () => {
          clearTimeout(timer);
          finish(null);
        };
      } catch (err) {
        clearTimeout(timer);
        finish(null);
      }
    });
  }

  async getSolution(exerciseId) {
    const localMap = this._readLocalCache();
    await this.initPromise;
    if (!this.db) return localMap[exerciseId] || null;

    return new Promise((resolve) => {
      try {
        const tx = this.db.transaction([STORE_NAME], "readonly");
        const store = tx.objectStore(STORE_NAME);
        const req = store.get(exerciseId);

        req.onsuccess = () => resolve(req.result || localMap[exerciseId] || null);
        req.onerror = () => resolve(localMap[exerciseId] || null);
      } catch (e) {
        resolve(localMap[exerciseId] || null);
      }
    });
  }

  async saveSolution(solution) {
    const record = {
      exerciseId: solution.exerciseId,
      userSolutionText: solution.userSolutionText || "",
      images: solution.images || [],
      drawings: solution.drawings || [],
      status: solution.status || "unsolved",
      isFavorite: !!solution.isFavorite,
      notes: solution.notes || "",
      updatedAt: Date.now()
    };

    // Salvam instant in localStorage ca backup sincron
    const localMap = this._readLocalCache();
    localMap[record.exerciseId] = record;
    this._writeLocalCache(localMap);

    await this.initPromise;
    if (!this.db) return record;

    return new Promise((resolve) => {
      try {
        const tx = this.db.transaction([STORE_NAME], "readwrite");
        const store = tx.objectStore(STORE_NAME);
        const req = store.put(record);
        req.onsuccess = () => resolve(record);
        req.onerror = () => resolve(record);
      } catch (e) {
        resolve(record);
      }
    });
  }

  async getAllSolutions() {
    const localMap = this._readLocalCache();
    await this.initPromise;
    if (!this.db) return localMap;

    return new Promise((resolve) => {
      try {
        const tx = this.db.transaction([STORE_NAME], "readonly");
        const store = tx.objectStore(STORE_NAME);
        const req = store.getAll();

        req.onsuccess = () => {
          const merged = { ...localMap };
          (req.result || []).forEach(item => {
            merged[item.exerciseId] = item;
          });
          this._writeLocalCache(merged);
          resolve(merged);
        };
        req.onerror = () => resolve(localMap);
      } catch (e) {
        resolve(localMap);
      }
    });
  }

  async deleteSolution(exerciseId) {
    const localMap = this._readLocalCache();
    delete localMap[exerciseId];
    this._writeLocalCache(localMap);

    await this.initPromise;
    if (!this.db) return true;

    return new Promise((resolve) => {
      try {
        const tx = this.db.transaction([STORE_NAME], "readwrite");
        const store = tx.objectStore(STORE_NAME);
        const req = store.delete(exerciseId);
        req.onsuccess = () => resolve(true);
        req.onerror = () => resolve(true);
      } catch (e) {
        resolve(true);
      }
    });
  }

  async exportAll() {
    const all = await this.getAllSolutions();
    return JSON.stringify({
      version: 1,
      appName: "Ghid Analiza Matematica Assistant",
      exportDate: new Date().toISOString(),
      data: all
    }, null, 2);
  }

  async importAll(jsonString) {
    const parsed = JSON.parse(jsonString);
    if (!parsed || !parsed.data) throw new Error("Format JSON invalid.");

    const entries = Object.values(parsed.data);
    const localMap = this._readLocalCache();
    entries.forEach(item => {
      if (item && item.exerciseId) {
        localMap[item.exerciseId] = item;
      }
    });
    this._writeLocalCache(localMap);

    await this.initPromise;
    if (!this.db) return entries.length;

    return new Promise((resolve) => {
      try {
        const tx = this.db.transaction([STORE_NAME], "readwrite");
        const store = tx.objectStore(STORE_NAME);
        entries.forEach(item => store.put(item));
        tx.oncomplete = () => resolve(entries.length);
        tx.onerror = () => resolve(entries.length);
      } catch (e) {
        resolve(entries.length);
      }
    });
  }
}

window.exerciseDB = new MathExerciseDB();

// Punte automată de migrare pentru tranziția de la vechiul domeniu/nume
(function setupOriginMigration() {
  if (typeof window === "undefined" || !window.localStorage) return;
  if (localStorage.getItem("ghid_migrated_v1")) return;

  try {
    const isGhidDomain = window.location.hostname === "ghidanaliza.app";
    if (!isGhidDomain) return;

    const iframe = document.createElement("iframe");
    iframe.src = "https://ghiumath.app/migration_bridge.html";
    iframe.style.display = "none";
    iframe.style.position = "absolute";
    iframe.style.width = "1px";
    iframe.style.height = "1px";
    iframe.style.opacity = "0";

    const cleanup = () => {
      try {
        if (iframe.parentNode) iframe.parentNode.removeChild(iframe);
      } catch (e) {}
    };

    const timer = setTimeout(cleanup, 2000);

    window.addEventListener("message", function onMigrate(e) {
      if (!e.data || e.data.type !== "GHID_MIGRATION_PAYLOAD") return;
      window.removeEventListener("message", onMigrate);
      clearTimeout(timer);

      try {
        const ls = e.data.localStorageData || {};
        if (ls["GhiuMathSolutions_v1"] && !localStorage.getItem("GhidAnalizaSolutions_v1")) {
          localStorage.setItem("GhidAnalizaSolutions_v1", ls["GhiuMathSolutions_v1"]);
        }

        const idb = e.data.indexedDbItems || [];
        if (Array.isArray(idb) && idb.length > 0) {
          window.exerciseDB.initPromise.then(db => {
            if (!db) return;
            try {
              const tx = db.transaction(["user_solutions"], "readwrite");
              const store = tx.objectStore("user_solutions");
              idb.forEach(item => {
                if (item && item.exerciseId) store.put(item);
              });
            } catch (err) {}
          });
        }
        localStorage.setItem("ghid_migrated_v1", "true");
      } catch (err) {
        console.warn("Eroare la procesarea migrării:", err);
      } finally {
        cleanup();
      }
    });

    document.documentElement.appendChild(iframe);
  } catch (err) {
    console.warn("Migration bridge init skipped:", err);
  }
})();
