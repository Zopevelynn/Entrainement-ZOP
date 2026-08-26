/* ============================================================
   Configuration — À REMPLIR avant la mise en ligne.

   Ces deux valeurs se trouvent dans Supabase :
   Project Settings → Data API → Project URL / anon public key.

   La clé "anon" est publique par conception : elle ne donne
   aucun accès aux données. C'est la Row Level Security activée
   dans schema.sql qui garantit que chaque compte ne voit que
   ses propres lignes. Ne colle JAMAIS ici la clé "service_role".
   ============================================================ */

window.ZOP_CONFIG = {
  SUPABASE_URL: "",
  SUPABASE_ANON_KEY: "",
};
