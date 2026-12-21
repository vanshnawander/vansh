// Shared header and footer for subpages (notes, reading list, posts).
// The homepage has its own header in index.html.
// Pages in a subfolder set data-base="../" on #site-header so links resolve.

function getCurrentPage() {
  const path = window.location.pathname;
  return path.substring(path.lastIndexOf('/') + 1) || 'index.html';
}

function getBase() {
  const mount = document.getElementById('site-header');
  return (mount && mount.dataset.base) || '';
}

function renderHeader() {
  const current = getCurrentPage();
  const inPosts = window.location.pathname.includes('/posts/');
  const base = getBase();
  const navItems = [
    { href: 'index.html#questions', label: 'Research' },
    { href: 'blogs.html', label: 'Notes', active: current === 'blogs.html' || inPosts },
    { href: 'index.html#about', label: 'Background' },
    { href: 'index.html#news', label: 'News' },
    { href: 'index.html#papers', label: 'Papers' },
    { href: 'index.html#projects', label: 'Projects' },
    { href: 'reading.html', label: 'Reading', active: current === 'reading.html' },
    { href: 'resume/VANSH_RESUME.pdf', label: 'CV' },
  ];

  const navLinks = navItems.map(item =>
    `<a class="nav-link${item.active ? ' active' : ''}" href="${base}${item.href}"${item.active ? ' aria-current="page"' : ''}>${item.label}</a>`
  ).join('');

  const headerHTML = `
    <header class="site-header">
      <div class="container">
        <a class="brand" href="${base}index.html">Vansh Nawander</a>
        <nav class="nav" aria-label="Site">${navLinks}</nav>
        <button class="nav-toggle" aria-label="Toggle navigation" aria-expanded="false">
          <span></span><span></span><span></span>
        </button>
      </div>
    </header>`;

  const mount = document.getElementById('site-header');
  if (mount) mount.outerHTML = headerHTML;
}

function renderFooter(base) {
  const footerHTML = `
    <footer class="site-footer">
      <div class="container">
        <p>&copy; ${new Date().getFullYear()} Vansh Nawander</p>
        <a href="${base}reading.html">Reading list</a>
        <a href="${base}resume/VANSH_RESUME.pdf">CV</a>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>`;

  const mount = document.getElementById('site-footer');
  if (mount) mount.outerHTML = footerHTML;
}

// Mobile hamburger nav toggle
function initNavToggle() {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav');
  if (!toggle || !nav) return;
  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggle.classList.toggle('open', isOpen);
    toggle.setAttribute('aria-expanded', isOpen);
  });
  // Close nav when a link is clicked (useful for single-page feel)
  nav.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

function injectComponents() {
  const base = getBase();
  document.body.id = document.body.id || 'top';
  renderHeader();
  renderFooter(base);
  initNavToggle();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', injectComponents);
} else {
  injectComponents();
}
