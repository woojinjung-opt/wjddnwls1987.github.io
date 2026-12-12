const filters = document.querySelector('.filters');
const choices = filters.querySelectorAll('button');
const entries = document.querySelectorAll('.entry');
const status = document.querySelector('[role="status"]');

function filterEntries(kind) {
  let count = 0;
  for (const entry of entries) {
    entry.hidden = kind !== 'all' && entry.dataset.kind !== kind;
    if (!entry.hidden) count += 1;
  }
  for (const button of choices) {
    button.setAttribute('aria-pressed', String(button.dataset.filter === kind));
  }
  status.textContent = count + (count === 1 ? ' presentation shown' : ' presentations shown');
}

filters.hidden = false;
for (const choice of choices) {
  choice.addEventListener('click', () => {
    filterEntries(choice.dataset.filter);
    if (location.hash) history.replaceState(null, '', location.pathname + location.search);
  });
}

// Keep links from the homepage and the figure usable after filtering.
function showLinkedEntry() {
  const entry = document.getElementById(location.hash.slice(1));
  if (entry && entry.matches('.entry[hidden]')) {
    filterEntries('all');
    entry.scrollIntoView();
  }
}
window.addEventListener('hashchange', showLinkedEntry);
window.addEventListener('pageshow', showLinkedEntry);
