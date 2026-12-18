document.querySelectorAll('.study').forEach(opener => {
  const dialog = document.getElementById(opener.getAttribute('aria-controls'));
  opener.addEventListener('click', () => {
    dialog.showModal();
    dialog.scrollTop=0;
  });
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
});
const filters = document.querySelector('.filters');
const rows = document.querySelectorAll('.pub [data-year]');
function filterYear(year) {
  filters.querySelectorAll('button').forEach(filter => filter.setAttribute('aria-pressed', String(filter.dataset.filter === year)));
  rows.forEach(row => row.hidden = year !== 'all' && row.dataset.year !== year);
}
filters.querySelectorAll('button').forEach(filter => filter.addEventListener('click', () => filterYear(filter.dataset.filter)));
filters.hidden = false;
filterYear(filters.querySelector('[aria-pressed="true"]').dataset.filter);
const alumni = document.getElementById('alumni');
if (alumni && location.hash === '#alumni') alumni.open = true;

// GitHub Pages can keep serving the same build past an opening’s deadline.
function refreshOpenings() {
  const now = Math.floor(Date.now() / 1000);
  document.querySelectorAll('.announcement').forEach(notice => {
    if (now > Number(notice.dataset.deadline)) notice.remove();
  });
  document.querySelectorAll('.position').forEach(position => {
    if (now <= Number(position.dataset.deadline)) return;
    position.querySelector('.candidate')?.remove();
    position.querySelector('.application')?.remove();
    position.querySelector('.closed').hidden = false;
  });
  const title = document.getElementById('positions-title');
  if (title && !document.querySelector('.application')) title.textContent = 'Past opportunities';
}
refreshOpenings();
window.addEventListener('pageshow', refreshOpenings);
