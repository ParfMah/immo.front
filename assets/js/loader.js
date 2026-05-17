// ============================================================
// ASSETS/JS/LOADER.JS — Page loader + hamburger + animations
// ImmoPrestige — Version responsive premium
// ============================================================

// ========== LOADER DE PAGE ==========
const Loader = (() => {
  let loaderEl = null;

  const create = () => {
    if (document.getElementById('page-loader')) return;

    loaderEl = document.createElement('div');
    loaderEl.id = 'page-loader';
    loaderEl.innerHTML = `
      <div class="loader-logo">ImmoPrestige</div>
      <div class="loader-ring"></div>
    `;
    document.body.insertBefore(loaderEl, document.body.firstChild);
  };

  const show = () => {
    if (!loaderEl) create();
    loaderEl = document.getElementById('page-loader');
    if (loaderEl) {
      loaderEl.classList.remove('hidden');
    }
  };

  const hide = () => {
    loaderEl = document.getElementById('page-loader');
    if (loaderEl) {
      loaderEl.classList.add('hidden');
    }
  };

  // Masquer au chargement complet
  const init = () => {
    create();
    show();

    // Masquer après chargement
    if (document.readyState === 'complete') {
      setTimeout(hide, 300);
    } else {
      window.addEventListener('load', () => setTimeout(hide, 300));
    }

    // Intercepter les clics sur les liens internes
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a');
      if (!link) return;

      const href = link.getAttribute('href');
      if (!href) return;

      // Ignorer : ancres, externe, js:, mailto:, tel:
      if (
        href.startsWith('#') ||
        href.startsWith('javascript') ||
        href.startsWith('mailto') ||
        href.startsWith('tel') ||
        href.startsWith('http') ||
        link.target === '_blank' ||
        link.hasAttribute('data-no-loader') ||
        e.metaKey || e.ctrlKey || e.shiftKey
      ) return;

      // Afficher loader lors de la navigation
      e.preventDefault();
      show();
      setTimeout(() => { window.location.href = href; }, 150);
    });

    // Masquer au retour navigateur
    window.addEventListener('pageshow', (e) => {
      if (e.persisted) hide();
    });
  };

  return { init, show, hide };
})();

// ========== HAMBURGER MENU ==========
const MobileMenu = (() => {
  let hamburger = null;
  let mobileNav = null;
  let isOpen = false;

  const open = () => {
    isOpen = true;
    hamburger?.classList.add('open');
    mobileNav?.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const close = () => {
    isOpen = false;
    hamburger?.classList.remove('open');
    mobileNav?.classList.remove('open');
    document.body.style.overflow = '';
  };

  const toggle = () => isOpen ? close() : open();

  const init = () => {
    hamburger = document.getElementById('hamburger');
    mobileNav = document.getElementById('mobileNav');

    if (!hamburger || !mobileNav) return;

    hamburger.addEventListener('click', toggle);

    // Fermer sur clic lien mobile
    mobileNav.querySelectorAll('.mobile-nav-link').forEach(link => {
      link.addEventListener('click', () => {
        close();
      });
    });

    // Fermer sur Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isOpen) close();
    });

    // Fermer au resize si > 768px
    window.addEventListener('resize', () => {
      if (window.innerWidth > 768 && isOpen) close();
    });
  };

  return { init, open, close, toggle };
})();

// ========== HEADER SCROLL ==========
const HeaderScroll = (() => {
  const init = () => {
    const header = document.getElementById('siteHeader');
    if (!header) return;

    const update = () => {
      header.classList.toggle('scrolled', window.scrollY > 20);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
  };

  return { init };
})();

// ========== ACTIVE NAV LINK ==========
const NavActive = (() => {
  const init = () => {
    const currentPath = window.location.pathname;
    document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
      const href = link.getAttribute('href');
      if (!href) return;

      // Accueil
      if (href === '/index.html' || href === '/' || href === '../index.html') {
        if (currentPath === '/' || currentPath.endsWith('/index.html')) {
          link.classList.add('active');
        }
      } else {
        const linkFile = href.split('/').pop().split('?')[0];
        const currentFile = currentPath.split('/').pop().split('?')[0];
        if (linkFile && linkFile === currentFile) {
          link.classList.add('active');
        }
      }
    });
  };

  return { init };
})();

// ========== ANIMATIONS AU SCROLL ==========
const ScrollAnimations = (() => {
  const init = () => {
    if (!('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.anim-on-scroll').forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(24px)';
      el.style.transition = 'opacity 0.55s ease, transform 0.55s ease';
      observer.observe(el);
    });
  };

  return { init };
})();

// ========== TOAST NOTIFICATIONS ==========
const Toast = {
  show(message, type = 'info', duration = 3500) {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      container.style.cssText = `
        position: fixed; top: calc(var(--header-h, 72px) + 12px); right: 16px;
        z-index: 99998; display: flex; flex-direction: column; gap: 10px;
        max-width: min(360px, calc(100vw - 32px));
      `;
      document.body.appendChild(container);
    }

    const colors = {
      success: { bg: 'rgba(34,197,94,0.12)',  color: '#22c55e', border: 'rgba(34,197,94,0.2)' },
      error:   { bg: 'rgba(239,68,68,0.12)',  color: '#fc8181', border: 'rgba(239,68,68,0.2)' },
      warning: { bg: 'rgba(245,158,11,0.12)', color: '#f59e0b', border: 'rgba(245,158,11,0.2)' },
      info:    { bg: 'rgba(96,165,250,0.12)', color: '#60a5fa', border: 'rgba(96,165,250,0.2)' },
    };

    const icons = { success: '✅', error: '❌', warning: '⚠️', info: 'ℹ️' };
    const c = colors[type] || colors.info;

    const toast = document.createElement('div');
    toast.style.cssText = `
      background: ${c.bg}; color: ${c.color}; border: 1px solid ${c.border};
      padding: 13px 16px; border-radius: 12px; font-size: 14px; font-weight: 500;
      backdrop-filter: blur(20px); display: flex; align-items: center; gap: 10px;
      box-shadow: 0 8px 30px rgba(0,0,0,0.4); cursor: pointer;
      animation: fadeUp 0.3s ease; font-family: var(--font-body);
    `;
    toast.innerHTML = `<span>${icons[type]}</span><span style="flex:1">${message}</span><span style="opacity:0.5;font-size:18px;">×</span>`;
    toast.addEventListener('click', () => toast.remove());
    container.appendChild(toast);

    setTimeout(() => { toast.style.opacity = '0'; toast.style.transform = 'translateX(20px)'; toast.style.transition = '0.3s ease'; setTimeout(() => toast.remove(), 300); }, duration);
  }
};

// ========== CONFIRM MODAL ==========
const Confirm = async (title, message, confirmText = 'Confirmer', danger = false) => {
  return new Promise((resolve) => {
    const overlay = document.createElement('div');
    overlay.style.cssText = `
      position: fixed; inset: 0; background: rgba(0,0,0,0.7); z-index: 99999;
      display: flex; align-items: center; justify-content: center; padding: 20px;
      animation: fadeIn 0.2s ease; backdrop-filter: blur(8px);
    `;

    overlay.innerHTML = `
      <div style="
        background: var(--c-bg-elevated, #141428); border: 1px solid var(--c-border, rgba(255,255,255,0.07));
        border-radius: 20px; padding: clamp(24px, 5vw, 36px); max-width: min(400px, calc(100vw - 40px));
        width: 100%; box-shadow: 0 30px 80px rgba(0,0,0,0.6); animation: scaleIn 0.2s ease;
        font-family: var(--font-body, sans-serif);
      ">
        <h3 style="font-size: 18px; font-weight: 700; margin-bottom: 12px; color: #eeeef5;">${title}</h3>
        <p style="color: #9898b8; font-size: 14px; line-height: 1.6; margin-bottom: 24px;">${message}</p>
        <div style="display: flex; gap: 12px; justify-content: flex-end;">
          <button id="cancelConfirm" style="
            padding: 10px 20px; border-radius: 50px; border: 1px solid rgba(255,255,255,0.07);
            background: transparent; cursor: pointer; font-size: 14px; font-weight: 600;
            color: #9898b8; font-family: inherit; transition: 0.2s ease;
          ">Annuler</button>
          <button id="okConfirm" style="
            padding: 10px 20px; border-radius: 50px; border: none; cursor: pointer;
            font-size: 14px; font-weight: 700; font-family: inherit;
            background: ${danger ? '#ef4444' : 'linear-gradient(135deg, #c9a96e, #a07840)'};
            color: ${danger ? 'white' : '#080810'};
          ">${confirmText}</button>
        </div>
      </div>
    `;

    document.body.appendChild(overlay);
    overlay.querySelector('#cancelConfirm').addEventListener('click', () => { overlay.remove(); resolve(false); });
    overlay.querySelector('#okConfirm').addEventListener('click', () => { overlay.remove(); resolve(true); });
    overlay.addEventListener('click', (e) => { if (e.target === overlay) { overlay.remove(); resolve(false); } });
  });
};

// ========== INITIALISATION GLOBALE ==========
document.addEventListener('DOMContentLoaded', () => {
  Loader.init();
  MobileMenu.init();
  HeaderScroll.init();
  NavActive.init();
  ScrollAnimations.init();
});

// Export global
window.Loader  = Loader;
window.Toast   = Toast;
window.Confirm = Confirm;
