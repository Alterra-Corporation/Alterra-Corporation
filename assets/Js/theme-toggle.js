// =========================================================
// GESTION DU THÈME (MODE CLAIR / SOMBRE) & ONGLET ACTIF NAV
// =========================================================
(function () {
    const STORAGE_KEY = "alterra_theme";

    // Application immédiate du thème sauvegardé (évite le flash au chargement)
    if (localStorage.getItem(STORAGE_KEY) === "light") {
        document.documentElement.classList.add("light-mode");
        if (document.body) {
            document.body.classList.add("light-mode");
        }
    }

    function updateThemeButton(btn, isLight) {
        if (!btn) return;
        btn.innerHTML = isLight
            ? '<i data-lucide="moon" style="width:14px;height:14px;"></i> Mode sombre'
            : '<i data-lucide="sun" style="width:14px;height:14px;"></i> Mode clair';
        if (window.lucide) {
            window.lucide.createIcons();
        }
    }

    function syncActiveNavigation() {
        const currentFile = window.location.pathname.split("/").pop() || "index.html";

        // 1. Nettoyage de toutes les classes active codées en dur
        document.querySelectorAll(".nav-accueil a, .nav-dropdown-trigger").forEach((el) => {
            el.classList.remove("active");
        });

        // 2. Détection et activation automatique de la page courante
        document.querySelectorAll(".nav-accueil a").forEach((link) => {
            const href = link.getAttribute("href");
            if (!href) return;

            const hrefFile = href.split("/").pop();
            if (hrefFile === currentFile) {
                link.classList.add("active");

                // Si le lien est dans le menu déroulant "Explorer", activer aussi le bouton parent
                const parentDropdown = link.closest(".nav-dropdown");
                if (parentDropdown) {
                    const trigger = parentDropdown.querySelector(".nav-dropdown-trigger");
                    if (trigger) {
                        trigger.classList.add("active");
                    }
                }
            }
        });
    }

    function initThemeToggleButton() {
        const isLight = localStorage.getItem(STORAGE_KEY) === "light";
        document.body.classList.toggle("light-mode", isLight);

        // Création du bouton flottant s'il n'existe pas déjà
        let themeBtn = document.getElementById("theme-toggle-btn");
        if (!themeBtn) {
            const wrapper = document.createElement("div");
            wrapper.className = "theme-toggle-bar";
            wrapper.style.cssText =
                "position:fixed;bottom:20px;right:235px;z-index:9999;margin:0;padding:0;";

            themeBtn = document.createElement("button");
            themeBtn.type = "button";
            themeBtn.id = "theme-toggle-btn";
            themeBtn.className = "com-toggle-btn";
            themeBtn.style.cssText =
                "display:inline-flex;align-items:center;gap:6px;";

            wrapper.appendChild(themeBtn);
            document.body.appendChild(wrapper);
        }

        updateThemeButton(themeBtn, isLight);

        themeBtn.addEventListener("click", () => {
            const nextIsLight = !document.body.classList.contains("light-mode");
            document.body.classList.toggle("light-mode", nextIsLight);
            document.documentElement.classList.toggle("light-mode", nextIsLight);
            localStorage.setItem(STORAGE_KEY, nextIsLight ? "light" : "dark");
            updateThemeButton(themeBtn, nextIsLight);
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", () => {
            syncActiveNavigation();
            initThemeToggleButton();
        });
    } else {
        syncActiveNavigation();
        initThemeToggleButton();
    }
})();