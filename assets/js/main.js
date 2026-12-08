(function () {
  const STORAGE_KEY = "yn_portfolio_lang";
  const langToggle = document.getElementById("lang-toggle");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const copyBtn = document.getElementById("copy-email");
  const titleEl = document.querySelector("title[data-title-en]");

  function applyLanguage(lang) {
    const safeLang = lang === "vi" ? "vi" : "en";
    document.documentElement.lang = safeLang;

    if (langToggle) {
      langToggle.textContent = safeLang === "en" ? "VI / EN" : "EN / VI";
      langToggle.setAttribute(
        "aria-label",
        safeLang === "en" ? "Switch language to Vietnamese" : "Chuyển ngôn ngữ sang Tiếng Anh"
      );
    }

    if (titleEl) {
      const nextTitle = titleEl.getAttribute(
        safeLang === "en" ? "data-title-en" : "data-title-vi"
      );
      if (nextTitle) {
        document.title = nextTitle;
      }
    }

    try {
      localStorage.setItem(STORAGE_KEY, safeLang);
    } catch (_) {
      // Ignore storage failures in restricted contexts
    }
  }

  let initialLang = "en";
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "vi" || saved === "en") {
      initialLang = saved;
    }
  } catch (_) {
    // Default to English
  }
  applyLanguage(initialLang);

  if (langToggle) {
    langToggle.addEventListener("click", function () {
      const current = document.documentElement.lang === "vi" ? "vi" : "en";
      applyLanguage(current === "en" ? "vi" : "en");
    });
  }

  if (menuToggle && mobileDrawer) {
    const closeMenu = function () {
      mobileDrawer.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    };

    menuToggle.addEventListener("click", function () {
      const isOpen = mobileDrawer.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mobileDrawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 780) {
        closeMenu();
      }
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      const email = copyBtn.getAttribute("data-email") || "";
      if (!email || !navigator.clipboard) {
        return;
      }

      navigator.clipboard.writeText(email).then(function () {
        const isVi = document.documentElement.lang === "vi";
        const originalHtml = copyBtn.innerHTML;
        copyBtn.textContent = isVi ? "Đã chép ✓" : "Copied ✓";
        setTimeout(function () {
          copyBtn.innerHTML = originalHtml;
        }, 1800);
      });
    });
  }

  // Highlight active section in desktop nav
  const navLinks = document.querySelectorAll(".nav-links a[data-nav]");
  if (navLinks.length > 0 && "IntersectionObserver" in window) {
    const sectionMap = new Map();
    navLinks.forEach(function (link) {
      const id = link.getAttribute("data-nav");
      const section = id ? document.getElementById(id) : null;
      if (section) {
        sectionMap.set(section, link);
      }
    });

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            navLinks.forEach(function (l) {
              l.classList.remove("active");
            });
            const activeLink = sectionMap.get(entry.target);
            if (activeLink) {
              activeLink.classList.add("active");
            }
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sectionMap.forEach(function (_, section) {
      observer.observe(section);
    });
  }
})();
