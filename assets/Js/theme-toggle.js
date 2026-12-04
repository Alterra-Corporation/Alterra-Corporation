(function () {
    const STORAGE_KEY = "alterra_theme_mode";

    function applyTheme(mode) {
        const isLight = mode === "light";
        document.body.classList.toggle("light-mode", isLight);

        const btn = document.getElementById("theme-toggle-btn");
        if (btn) {
            btn.innerHTML = isLight
                ? `<i data-lucide="moon" style="width:14px;height:14px;"></i> Mode sombre`
                : `<i data-lucide="sun" style="width:14px;height:14px;"></i> Mode clair`;
            if (window.lucide && typeof window.lucide.createIcons === "function") {
                window.lucide.createIcons();
            }
        }
    }

    function mountControlsDock() {
        let dock = document.querySelector(".floating-controls-dock");
        if (!dock) {
            dock = document.createElement("div");
            dock.className = "floating-controls-dock";
            document.body.appendChild(dock);
        }

        let themeBtn = document.getElementById("theme-toggle-btn");
        if (!themeBtn) {
            themeBtn = document.createElement("button");
            themeBtn.type = "button";
            themeBtn.id = "theme-toggle-btn";
            themeBtn.className = "theme-toggle-btn";
            themeBtn.setAttribute("aria-label", "Basculer le thème clair ou sombre");
            dock.appendChild(themeBtn);
        }

        // Déplace la barre COM-DEGRAD dans le dock côte à côte avec le bouton thème
        const restoreBar = document.querySelector(".com-restore-bar");
        if (restoreBar && restoreBar.parentElement !== dock) {
            dock.appendChild(restoreBar);
        }

        themeBtn.addEventListener("click", () => {
            const nextMode = document.body.classList.contains("light-mode") ? "dark" : "light";
            localStorage.setItem(STORAGE_KEY, nextMode);
            applyTheme(nextMode);
        });

        const saved = localStorage.getItem(STORAGE_KEY) || "dark";
        applyTheme(saved);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", mountControlsDock);
    } else {
        mountControlsDock();
    }
})();