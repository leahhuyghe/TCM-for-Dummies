/* ============================================================
   TCM Course — Shared JS
   Progress tracking (localStorage), keyboard navigation, TOC
   ============================================================ */

// ── Progress tracking ──────────────────────────────────────────
(function () {
  const MODULE_PAGES = [
    'module-01-introduction.html',
    'module-02-foundations.html',
    'module-03-body.html',
    'module-04-pathology.html',
    'module-05-diagnosis.html',
    'module-06-acupuncture.html',
    'module-07-patterns.html',
    'module-08-lifestyle.html',
    'module-09-herbs.html',
    'module-10-consultation.html',
    'module-11-intermediate-patterns.html',
  ];

  const page = location.pathname.split('/').pop();
  const STORE_KEY = 'tcm_visited';

  // Mark current page visited
  if (MODULE_PAGES.includes(page)) {
    const visited = JSON.parse(localStorage.getItem(STORE_KEY) || '[]');
    if (!visited.includes(page)) {
      visited.push(page);
      localStorage.setItem(STORE_KEY, JSON.stringify(visited));
    }
  }

  // Update progress bar + sidebar checkmarks
  function updateProgress() {
    const visited = JSON.parse(localStorage.getItem(STORE_KEY) || '[]');
    const pct = Math.round((visited.length / MODULE_PAGES.length) * 100);

    // Progress bar
    document.querySelectorAll('.progress-fill').forEach(el => el.style.width = pct + '%');

    // Progress label
    document.querySelectorAll('.progress-label').forEach(el => {
      el.textContent = pct === 0 ? 'Just getting started'
                     : pct === 100 ? 'Course complete!'
                     : pct + '% complete';
    });

    // Sidebar checkmarks on visited module links
    document.querySelectorAll('.sidebar nav a[href]').forEach(a => {
      const href = a.getAttribute('href').split('/').pop();
      if (MODULE_PAGES.includes(href) && visited.includes(href)) {
        if (!a.querySelector('.visit-check')) {
          const chk = document.createElement('span');
          chk.className = 'material-symbols-outlined visit-check';
          chk.setAttribute('aria-hidden', 'true');
          chk.textContent = 'check_circle';
          chk.style.cssText = 'font-size:14px;margin-left:auto;opacity:0.6;font-variation-settings:"FILL" 1,"wght" 400,"GRAD" 0,"opsz" 20;';
          a.style.display = 'flex';
          a.style.justifyContent = 'space-between';
          a.style.alignItems = 'center';
          a.appendChild(chk);
        }
      }
    });
  }

  document.addEventListener('DOMContentLoaded', updateProgress);
})();

// ── Keyboard navigation ────────────────────────────────────────
document.addEventListener('keydown', function (e) {
  // Don't fire inside inputs / textareas
  if (['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName)) return;

  const nav = document.querySelector('.mod-nav');
  if (!nav) return;

  if (e.key === 'ArrowLeft') {
    const prev = nav.querySelector('.prev');
    if (prev) { e.preventDefault(); location.href = prev.href; }
  }
  if (e.key === 'ArrowRight') {
    const next = nav.querySelector('.next');
    if (next) { e.preventDefault(); location.href = next.href; }
  }
});

// ── Auto-build TOC from h2 headings ───────────────────────────
document.addEventListener('DOMContentLoaded', function () {
  const tocContainer = document.querySelector('.toc');
  if (!tocContainer) return;

  const headings = Array.from(document.querySelectorAll('main h2'));
  if (headings.length < 2) { tocContainer.remove(); return; }

  const ol = document.createElement('ol');
  headings.forEach((h, i) => {
    if (!h.id) h.id = 'section-' + (i + 1);
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = '#' + h.id;
    a.textContent = h.textContent.replace(/^[\d.]+\s*/, ''); // strip leading number
    li.appendChild(a);
    ol.appendChild(li);
  });

  tocContainer.innerHTML = '<div class="toc-title">In This Module</div>';
  tocContainer.appendChild(ol);
});

// ── Quiz reveal buttons (shared handler) ──────────────────────
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.reveal-btn').forEach(btn => {
    btn.addEventListener('click', function () {
      const reveal = btn.nextElementSibling;
      if (!reveal) return;
      reveal.classList.toggle('show');
      btn.textContent = reveal.classList.contains('show') ? 'Hide Answer' : 'Reveal Answer';
    });
  });
});
