/* ============================================================
   ZopSync — stockage hors ligne d'abord, synchronisé ensuite.

   Principe : le navigateur est la source de vérité immédiate.
   Chaque écriture part dans localStorage tout de suite (donc en
   salle, sans réseau, rien ne bloque), puis est poussée vers
   Supabase dès qu'une connexion est disponible.

   Conflits : dernier écrit gagne, clé par clé, sur l'horodatage.
   ============================================================ */

const ZopSync = (() => {
  const META = "zop:meta";
  const QUEUE = "zop:queue";
  let sb = null;
  let user = null;
  let online = navigator.onLine;
  const listeners = new Set();

  /* ---------- localStorage ---------- */

  function readLocal(key, fallback) {
    try {
      const r = localStorage.getItem(key);
      return r === null ? fallback : JSON.parse(r);
    } catch (e) {
      return fallback;
    }
  }

  function writeLocal(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      const meta = readLocal(META, {});
      meta[key] = new Date().toISOString();
      localStorage.setItem(META, JSON.stringify(meta));
      return true;
    } catch (e) {
      console.error("Écriture locale impossible", e);
      return false;
    }
  }

  /* ---------- file d'attente ---------- */

  function queuePush(key) {
    const q = readLocal(QUEUE, []);
    if (!q.includes(key)) q.push(key);
    localStorage.setItem(QUEUE, JSON.stringify(q));
    flush();
  }

  let flushing = false;
  async function flush() {
    if (flushing || !sb || !user || !navigator.onLine) return;
    const q = readLocal(QUEUE, []);
    if (!q.length) return;
    flushing = true;
    const meta = readLocal(META, {});
    const rest = [];
    for (const key of q) {
      const value = readLocal(key, null);
      const { error } = await sb.from("zop_state").upsert(
        { user_id: user.id, key, value, updated_at: meta[key] || new Date().toISOString() },
        { onConflict: "user_id,key" }
      );
      if (error) {
        console.warn("Push différé pour", key, error.message);
        rest.push(key);
      }
    }
    localStorage.setItem(QUEUE, JSON.stringify(rest));
    flushing = false;
    notify();
  }

  /* ---------- récupération au démarrage ---------- */

  async function pull() {
    if (!sb || !user || !navigator.onLine) return;
    const { data, error } = await sb
      .from("zop_state")
      .select("key, value, updated_at")
      .eq("user_id", user.id);
    if (error) {
      console.warn("Lecture distante impossible", error.message);
      return;
    }
    const meta = readLocal(META, {});
    (data || []).forEach((row) => {
      const localTs = meta[row.key] ? Date.parse(meta[row.key]) : 0;
      const remoteTs = Date.parse(row.updated_at);
      if (remoteTs > localTs) {
        localStorage.setItem(row.key, JSON.stringify(row.value));
        meta[row.key] = row.updated_at;
      } else if (localTs > remoteTs) {
        queuePush(row.key);
      }
    });
    localStorage.setItem(META, JSON.stringify(meta));
  }

  /* ---------- état affiché ---------- */

  function status() {
    const pending = readLocal(QUEUE, []).length;
    if (!user) return { label: "Local uniquement", tone: "muted" };
    if (!navigator.onLine) return { label: "Hors ligne — " + pending + " en attente", tone: "warn" };
    if (pending) return { label: "Synchronisation…", tone: "warn" };
    return { label: "Synchronisé", tone: "ok" };
  }

  function onChange(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  }
  function notify() {
    listeners.forEach((fn) => fn(status()));
  }

  window.addEventListener("online", () => { online = true; notify(); flush(); });
  window.addEventListener("offline", () => { online = false; notify(); });

  /* ---------- initialisation ---------- */

  async function init(client) {
    sb = client;
    if (!sb) return null;
    const { data } = await sb.auth.getSession();
    user = data && data.session ? data.session.user : null;
    if (user) {
      await pull();
      flush();
    }
    notify();
    return user;
  }

  function setUser(u) {
    user = u;
    notify();
    if (u) { pull().then(flush); }
  }

  /* ---------- export / import manuel ---------- */

  function exportAll() {
    const out = {};
    ["zop:log", "zop:photos", "zop:settings", "zop:current", "zop:startDate", META].forEach((k) => {
      const v = readLocal(k, null);
      if (v !== null) out[k] = v;
    });
    return JSON.stringify({ app: "entrainement-zop", exportedAt: new Date().toISOString(), data: out }, null, 2);
  }

  function importAll(json) {
    const parsed = JSON.parse(json);
    const d = parsed.data || parsed;
    Object.keys(d).forEach((k) => {
      localStorage.setItem(k, JSON.stringify(d[k]));
      if (k !== META) queuePush(k);
    });
    return true;
  }

  return { readLocal, writeLocal, queuePush, flush, pull, init, setUser, status, onChange, exportAll, importAll };
})();
