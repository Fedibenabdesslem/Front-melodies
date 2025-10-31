// one-music.bundle.js
// ====================
// Chargement propre des dépendances pour le template One Music sans document.write
// Compatible avec Angular

(function () {
  // Vérifier jQuery
  if (typeof window.jQuery === "undefined") {
    console.error("jQuery is required for One Music template.");
    return;
  }

  // Fonction pour charger un script dynamiquement
  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = src;
      script.async = false;
      script.onload = () => resolve(src);
      script.onerror = () => reject(`❌ Failed to load script: ${src}`);
      document.body.appendChild(script);
    });
  }

  // Liste des scripts à charger dans l'ordre
  const scripts = [
    "assets/js/bootstrap/bootstrap.min.js",
    "assets/js/owl.carousel.min.js",
    "assets/js/plugins/wow.min.js",
    "assets/js/active.js"
  ];

  // Charger les scripts séquentiellement
  async function loadAllScripts() {
    for (const src of scripts) {
      try {
        await loadScript(src);
        console.log(`✅ Loaded: ${src}`);
      } catch (err) {
        console.error(err);
      }
    }

    // Initialiser WOW.js une fois chargé
    if (typeof WOW !== "undefined") {
      console.log("🎉 WOW.js loaded, initializing...");
      new WOW().init();
    } else {
      console.warn("⚠️ WOW.js non trouvé !");
    }

    console.log("✅ One Music scripts loaded successfully.");
  }

  // Démarrer le chargement après que la page soit prête
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", loadAllScripts);
  } else {
    loadAllScripts();
  }
})();
