// Old bookmarks used fragments on the homepage. Keep these URLs usable even
// when visitors follow a saved link from before the site was divided into pages.
(() => {
  const destinations = new Map();
  const groups = {
    research: ['research', 'research-grain-contacts', 'research-he-trapping', 'research-umo', 'research-uzr'],
    publications: ['publications', 'publication-under-review', 'publication-umo', 'publication-uzr'],
    cv: ['cv', 'experience', 'education', 'awards', 'award-sk-innovation', 'skills', 'conferences'],
    presentations: ['presentations', 'mmm12-2026', 'mines-2025', 'kim-fall-2025', 'tms-2025', 'kim-fall-2024', 'pf24-2024'],
    beyond: ['beyond-research', 'beyond-title']
  };
  for (const [page, ids] of Object.entries(groups)) {
    for (const id of ids) destinations.set(id, page);
  }
  function visitSection() {
    const id = location.hash.slice(1);
    const page = destinations.get(id);
    if (!page) return;
    // Resolve the directory against the site URL, including a GitHub Pages project path.
    const url = new URL(page + '/', location.href);
    url.search = location.search;
    if (id !== page && id !== 'beyond-research') url.hash = id;
    location.replace(url.href);
  }
  window.addEventListener('hashchange', visitSection);
  visitSection();
})();
