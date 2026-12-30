const coreSkills = ['typescript', 'nextjs', 'react', 'nestjs', 'postgresql', 'prisma', 'tailwindcss', 'java', 'springboot', 'vue'];
const skillTabs = [
  { id: 'core', title: ['Core', 'ជំនាញស្នូល'], featured: coreSkills },
  { id: 'frontend', title: ['Frontend', 'ផ្នែកខាងមុខ'], featured: ['react', 'nextjs', 'vue', 'tailwindcss', 'vite', 'inertia', 'html', 'css', 'javascript'] },
  { id: 'backend', title: ['Backend', 'ផ្នែកខាងក្រោយ'], featured: ['nestjs', 'springboot', 'laravel', 'nodejs', 'java', 'typescript', 'php', 'graphql', 'rest'] },
  { id: 'database', title: ['Database', 'មូលដ្ឋានទិន្នន័យ'], featured: ['postgresql', 'mysql', 'sqlite', 'prisma', 'typeorm', 'hibernate', 'supabase', 'hasura', 'minio'] },
  { id: 'devops', title: ['DevOps', 'DevOps'], featured: ['docker', 'dockercompose', 'aws', 'jenkins', 'linux', 'git', 'github', 'ec2', 's3'] },
  { id: 'other', title: ['Other', 'ផ្សេងៗ'], featured: ['vscode', 'playwright', 'vitest', 'cypress', 'eslint', 'python', 'opencv', 'figma', 'canva'] }
];

const skillGroups = [
  ['languages', 'Programming languages', 'ភាសាសរសេរកម្មវិធី'],
  ['frontend', 'Frontend', 'ផ្នែកខាងមុខ'],
  ['backend', 'Backend and APIs', 'ផ្នែកខាងក្រោយ និង API'],
  ['data', 'Databases and storage', 'មូលដ្ឋានទិន្នន័យ និងការផ្ទុក'],
  ['cloud', 'DevOps and cloud', 'DevOps និង Cloud'],
  ['aws', 'AWS services', 'សេវាកម្ម AWS'],
  ['development', 'Development tools', 'ឧបករណ៍អភិវឌ្ឍន៍'],
  ['testing', 'Testing', 'ការធ្វើតេស្ត'],
  ['design', 'Design', 'ការរចនា'],
  ['ai', 'AI and computer vision', 'AI និងចក្ខុវិស័យកុំព្យូទ័រ']
];

/** @param {string} name */
function skillPreview(name) {
  const { slug, name: label, logo } = getTechnology(name);
  const logoUrl = new URL(logo, document.baseURI).href;
  const original = skillColorArtwork.has(slug)
    ? `<img class="skill-brand" src="assets/tech/color/${slug}.svg" width="42" height="42" alt="" loading="lazy" decoding="async" />`
    : skillBrandColors[slug]
      ? `<span class="skill-brand skill-brand-mask" style="--skill-brand-image: url('${logoUrl}'); --skill-brand-color: ${skillBrandColors[slug]}"></span>`
      : '';
  return `<li><button type="button" class="skill-tile" aria-label="${label}" aria-pressed="false" data-skill="${slug}"><span class="skill-mark" aria-hidden="true">${TechnologyIcon(label, 'skill')}${original}</span><span class="skill-name" aria-hidden="true">${label}</span><span class="skill-bits" aria-hidden="true"></span></button></li>`;
}

/** @param {HTMLElement} host */
function setupSkills(host) {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let active = skillTabs[0];
  let scrambleTimer = 0;
  let scrambleTile = null;
  let locale = 0;

  host.innerHTML = `<div class="skills-tabs" role="tablist">${skillTabs.map(({ id }) =>
    `<button type="button" role="tab" id="skills-tab-${id}" data-skill-tab="${id}" aria-controls="skills-panel"></button>`
  ).join('')}</div>
    <div class="skills-panel" id="skills-panel" role="tabpanel" tabindex="0"><ul class="skills-grid" data-skill-preview></ul></div>
    <div class="tech-evidence" data-tech-evidence role="status" hidden></div>
    <details class="skills-collection"><summary><span class="skills-collection-icon" aria-hidden="true"></span><span data-explore></span><span data-collapse></span></summary><div class="skills-collection-body" data-collection></div></details>`;
  const tablist = host.querySelector('[role="tablist"]');
  const buttons = [...host.querySelectorAll('[role="tab"]')];
  const panel = host.querySelector('#skills-panel');
  const preview = host.querySelector('[data-skill-preview]');
  const collection = host.querySelector('.skills-collection');
  const collectionBody = host.querySelector('[data-collection]');

  function stopScramble() {
    clearInterval(scrambleTimer);
    if (scrambleTile) scrambleTile.classList.remove('is-scrambling');
    scrambleTile = null;
  }

  let selection = '';
  function syncSelection() {
    for (const tile of host.querySelectorAll('[data-skill]')) {
      tile.setAttribute('aria-pressed', String(tile.dataset.skill === selection));
    }
  }

  function renderCollection() {
    collectionBody.innerHTML = skillGroups.map(([category, english, khmer]) => {
      const remaining = technologies.filter(({ slug, category: group }) => group === category && !active.featured.includes(slug));
      if (!remaining.length) return '';
      return `<section class="skills-collection-group"><h3>${locale ? khmer : english}</h3><ul class="skills-grid">${remaining.map(({ name }) => skillPreview(name)).join('')}</ul></section>`;
    }).join('');
    syncSelection();
  }

  function renderCategory(animate = false) {
    stopScramble();
    for (const button of buttons) {
      const selected = button.dataset.skillTab === active.id;
      button.setAttribute('aria-selected', String(selected));
      button.tabIndex = selected ? 0 : -1;
    }
    panel.setAttribute('aria-labelledby', `skills-tab-${active.id}`);
    preview.innerHTML = active.featured.map(skillPreview).join('');
    syncSelection();
    if (collection.open) renderCollection();
    if (animate && !motion.matches) {
      preview.animate([{ opacity: .25, transform: 'translateY(4px)' }, { opacity: 1, transform: 'translateY(0)' }],
        { duration: 210, easing: 'ease-out' });
    }
  }

  function localizeSkills() {
    locale = document.documentElement.lang === 'km' ? 1 : 0;
    tablist.setAttribute('aria-label', locale ? 'ប្រភេទជំនាញ' : 'Skill categories');
    buttons.forEach((button, index) => { button.textContent = skillTabs[index].title[locale]; });
    collection.querySelector('[data-explore]').textContent = locale ? 'មើលឧបករណ៍ទាំងអស់' : 'Explore all tools';
    collection.querySelector('[data-collapse]').textContent = locale ? 'បង្រួមបញ្ជីឧបករណ៍' : 'Collapse tools';
    if (collection.open) renderCollection();
  }

  function selectTab(button) {
    const next = skillTabs.find(({ id }) => id === button.dataset.skillTab);
    if (!next || next === active) return;
    active = next;
    renderCategory(true);
  }

  tablist.addEventListener('click', (event) => {
    const button = event.target.closest('[role="tab"]');
    if (button) selectTab(button);
  });

  tablist.addEventListener('keydown', (event) => {
    const index = buttons.indexOf(event.target);
    if (index < 0) return;
    const key = event.key;
    const nextIndex = { Home: 0, End: buttons.length - 1,
      ArrowLeft: (index + buttons.length - 1) % buttons.length, ArrowRight: (index + 1) % buttons.length }[key];
    if (nextIndex === undefined) return;
    event.preventDefault();
    buttons[nextIndex].focus();
    selectTab(buttons[nextIndex]);
  });

  collection.addEventListener('toggle', () => {
    if (collection.open) {
      renderCollection();
      if (!motion.matches) collectionBody.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200 });
    }
  });

  host.addEventListener('pointerover', (event) => {
    const tile = event.target.closest('[data-skill]');
    if (!tile || event.pointerType !== 'mouse' || tile.contains(event.relatedTarget)) return;
    tile.classList.add('is-hovered');
    if (motion.matches) return;
    stopScramble();
    scrambleTile = tile;
    const output = tile.querySelector('.skill-bits');
    const original = tile.querySelector('.skill-name').textContent;
    let pass = 0;
    const update = () => {
      if (pass >= 4) return stopScramble();
      output.textContent = Array.from(original, (letter, index) => {
        if (/\s/.test(letter) || index < pass * original.length / 4) return letter;
        return Math.random() > .5 ? '1' : '0';
      }).join('');
      pass += 1;
    };
    tile.classList.add('is-scrambling');
    update();
    scrambleTimer = setInterval(update, 48);
  });

  host.addEventListener('pointermove', (event) => {
    const tile = event.target.closest('.is-hovered[data-skill]');
    if (!tile || event.pointerType !== 'mouse' || motion.matches) return;
    const rect = tile.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - .5;
    const y = (event.clientY - rect.top) / rect.height - .5;
    tile.style.setProperty('--skill-x', `${x * 12}px`);
    tile.style.setProperty('--skill-y', `${y * 10}px`);
  });

  host.addEventListener('pointerout', (event) => {
    const tile = event.target.closest('[data-skill]');
    if (!tile || event.pointerType !== 'mouse' || tile.contains(event.relatedTarget)) return;
    tile.classList.remove('is-hovered');
    tile.style.removeProperty('--skill-x');
    tile.style.removeProperty('--skill-y');
    if (tile === scrambleTile) stopScramble();
  });

  host.addEventListener('click', (event) => {
    const tile = event.target.closest('[data-skill]');
    if (!tile) return;
    selection = selection === tile.dataset.skill ? '' : tile.dataset.skill;
    syncSelection();
    host.dispatchEvent(new CustomEvent('skillsselection', { detail: selection }));
  });

  motion.addEventListener('change', stopScramble);
  renderCategory();
  localizeSkills();
  new MutationObserver(localizeSkills).observe(document.documentElement, { attributeFilter: ['lang'] });
}

const skillsHost = document.querySelector('[data-skills]');
if (skillsHost) setupSkills(skillsHost);
