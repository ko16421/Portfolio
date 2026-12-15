// Project descriptions and categories live in projects.html.
const work = document.querySelector('#work');
const projects = [...work.querySelectorAll('template')];
const filters = [...work.querySelectorAll('[data-group]')];
const catalogue = work.querySelector('#catalogue');
const study = work.querySelector('#study');

function artwork(project) {
  const art = project.dataset.art;
  if (['gym', 'amytis', 'gifter'].includes(art)) {
    const file = art === 'gym' ? 'gym-bunny-sharp.png' : art + '.webp';
    return `<div class="picture brand ${art}"><img src="work/images/${file}" alt=""></div>`;
  }
  return art ? `<div class="picture ${art}"><img src="work/${art}.svg" alt=""></div>` : '';
}

function render() {
  const query = new URLSearchParams(location.search);
  const group = location.hash.slice(1) || query.get('section');
  const active = filters.some(b => b.dataset.group === group) ? group : 'all';
  const list = projects.filter(p => active === 'all' || p.dataset.groups.split(' ').includes(active));
  const current = projects.find(p => p.id === query.get('project'));
  catalogue.hidden = !!current;
  study.hidden = !current;
  study.replaceChildren();
  document.title = (current?.dataset.title || 'Projects') + ' | Kate Osborne';

  if (current) {
    const info = current.dataset;
    study.innerHTML = `
      <a class="back" href="?section=${active}">← Back to projects</a>
      <div class="opening">
        <div><small>${info.label}</small><h1>${info.title}</h1>
        ${current.content.querySelector('.lead').outerHTML}
        <strong>${info.skills}</strong></div>
        ${current.content.querySelector('video')?.outerHTML || artwork(current)}
      </div>`;
    const copy = current.content.cloneNode(true);
    copy.querySelector('.lead').remove();
    copy.querySelector('video')?.remove();
    study.append(copy);
    return;
  }

  for (const button of filters) {
    button.setAttribute('aria-pressed', button.dataset.group === active);
  }
  const cards = work.querySelector('#cards');
  const rows = work.querySelector('#rows');
  cards.replaceChildren();
  rows.replaceChildren();
  for (const project of list) {
    const info = project.dataset;
    const detailed = project.content.querySelector('.lead ~ *');
    const item = document.createElement(detailed ? 'a' : 'div');
    if (detailed) item.href = `?project=${project.id}&section=${active}`;
    item.innerHTML = `${artwork(project)}
      <div class="copy">
        <small>${info.label}</small>
        <h3>${info.title} ${detailed ? '<span aria-hidden="true"><svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 21L21 3M5 3H21V19"/></svg></span>' : ''}</h3>
        ${project.content.querySelector('.lead').outerHTML}
        <strong>${info.skills}</strong>
      </div>`;
    (info.art ? cards : rows).append(item);
  }
  work.querySelector('#archive').hidden = !rows.children.length;
}

for (const button of filters) {
  button.onclick = () => {
    history.pushState(null, '', '?section=' + button.dataset.group);
    render();
  };
}
window.addEventListener('popstate', render);
render();
