// =========================================================
// GESTION DU THÈME (MODE CLAIR / SOMBRE) & ONGLET ACTIF NAV
// =========================================================
(function () {
    const STORAGE_KEY = "alterra_theme";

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

        document.querySelectorAll(".nav-accueil a, .nav-dropdown-trigger").forEach((el) => {
            el.classList.remove("active");
        });

        document.querySelectorAll(".nav-accueil a").forEach((link) => {
            const href = link.getAttribute("href");
            if (!href) return;

            const hrefFile = href.split("/").pop();
            if (hrefFile === currentFile) {
                link.classList.add("active");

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

    function initFloatingControls() {
        const isLight = localStorage.getItem(STORAGE_KEY) === "light";
        document.body.classList.toggle("light-mode", isLight);

        // 1. Création du conteneur dock fixe en bas à droite
        let dock = document.querySelector(".floating-controls-dock");
        if (!dock) {
            dock = document.createElement("div");
            dock.className = "floating-controls-dock";
            document.body.appendChild(dock);
        }

        // 2. Création du bouton Mode clair / sombre
        let themeBtn = document.getElementById("theme-toggle-btn");
        if (!themeBtn) {
            const wrapper = document.createElement("div");
            wrapper.className = "theme-toggle-bar";

            themeBtn = document.createElement("button");
            themeBtn.type = "button";
            themeBtn.id = "theme-toggle-btn";
            themeBtn.className = "com-toggle-btn";
            themeBtn.style.cssText = "display:inline-flex;align-items:center;gap:6px;";

            wrapper.appendChild(themeBtn);
            dock.appendChild(wrapper);
        }

        // 3. Déplacement forcé de .com-restore-bar à l'intérieur du dock
        const restoreBar = document.querySelector(".com-restore-bar");
        if (restoreBar && restoreBar.parentElement !== dock) {
            dock.appendChild(restoreBar);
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
            initFloatingControls();
        });
    } else {
        syncActiveNavigation();
        initFloatingControls();
    }
})();