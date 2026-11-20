const filters = document.querySelector('.filter-bar');
const buttons = [...document.querySelectorAll('[data-filter]')];
const cases = [...document.querySelectorAll('.case')];
const count = document.querySelector('#project-count');

function showCategory(category) {
  let visible = 0;
  for (const project of cases) {
    const match = category === 'all' || project.dataset.category.split(' ').includes(category);
    project.hidden = !match;
    if (match) visible += 1;
  }
  for (const button of buttons) {
    button.setAttribute('aria-pressed', String(button.dataset.filter === category));
  }
  count.textContent = `${visible} ${visible === 1 ? 'project' : 'projects'}`;
}

function openLinkedCase() {
  const id = window.location.hash.slice(1);
  const project = cases.find((entry) => entry.id === id);
  if (!project) return;
  if (project.hidden) showCategory('all');
  const details = project.querySelector('details');
  if (details) details.open = true;
  project.scrollIntoView({ block: 'start' });
}

for (const button of buttons) {
  button.addEventListener('click', () => showCategory(button.dataset.filter));
}
filters.hidden = false;
window.addEventListener('hashchange', openLinkedCase);
openLinkedCase();
