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
