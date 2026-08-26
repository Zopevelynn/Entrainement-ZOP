/* ============================================================
   Écran de connexion — lien magique par e-mail (pas de mot de passe)
   ============================================================ */

function Gate({ children }) {
  const [phase, setPhase] = React.useState("loading");
  const [email, setEmail] = React.useState("");
  const [msg, setMsg] = React.useState("");

  React.useEffect(() => {
    (async () => {
      const cfg = window.ZOP_CONFIG || {};
      if (!cfg.SUPABASE_URL || !cfg.SUPABASE_ANON_KEY || !window.supabase) {
        window.ZOP_SB = null;
        await ZopSync.init(null);
        setPhase("app");
        return;
      }
      window.ZOP_SB = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY);
      window.ZOP_SB.auth.onAuthStateChange((_e, session) => {
        ZopSync.setUser(session ? session.user : null);
        if (session) setPhase("app");
      });
      const user = await ZopSync.init(window.ZOP_SB);
      setPhase(user ? "app" : "login");
    })();
  }, []);

  if (phase === "loading") {
    return React.createElement("div", { className: "app" },
      React.createElement("p", { className: "muted" }, "Chargement…"));
  }

  if (phase === "app") return children;

  const send = async () => {
    if (!email.includes("@")) { setMsg("Adresse e-mail incomplète."); return; }
    setMsg("Envoi…");
    const { error } = await window.ZOP_SB.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: window.location.href.split("#")[0] },
    });
    setMsg(error ? "Échec : " + error.message
                 : "Lien envoyé. Ouvre l'e-mail depuis cet appareil.");
  };

  return React.createElement("div", { className: "app" },
    React.createElement("h1", { className: "h1 cond" }, "Entraînement", React.createElement("br"), "ZOP"),
    React.createElement("p", { className: "muted", style: { marginTop: 12 } },
      "Connecte-toi pour retrouver ton carnet sur tous tes appareils. Aucun mot de passe : tu reçois un lien par e-mail."),
    React.createElement("input", {
      className: "field", type: "email", placeholder: "ton@email.fr",
      style: { marginTop: 16 }, value: email,
      onChange: (e) => setEmail(e.target.value),
    }),
    React.createElement("button", {
      className: "btn btn-wide", style: { marginTop: 10 }, onClick: send,
    }, "Recevoir le lien"),
    msg && React.createElement("p", { className: "muted", style: { marginTop: 12 } }, msg),
    React.createElement("hr", { className: "rule" }),
    React.createElement("button", {
      className: "btn-ghost btn-wide",
      onClick: () => setPhase("app"),
    }, "Continuer sans compte (cet appareil seulement)")
  );
}
