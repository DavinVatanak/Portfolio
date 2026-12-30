import fs from 'node:fs';
import assert from 'node:assert/strict';
import vm from 'node:vm';

const source = fs.readFileSync('index.js', 'utf8');
const privateSource = fs.readFileSync('js/private-projects.js', 'utf8');
const privateProjects = vm.runInNewContext(privateSource + '\nprivateProjects;');
const portrait = fs.readFileSync('scripts/portrait.js', 'utf8');
const html = fs.readFileSync('index.html', 'utf8');
const showcaseSource = fs.readFileSync('js/showcases.js', 'utf8');
const notesSource = fs.readFileSync('js/notes.js', 'utf8');
const beyondSource = fs.readFileSync('js/beyond.js', 'utf8');
const beyondCss = fs.readFileSync('css/beyond.css', 'utf8');
const repoUrls = [...source.matchAll(/url: 'https:\/\/github\.com\/DavinVatanak\/([^']+)'/g)].map((match) => match[1]);

assert.ok(repoUrls.length >= 14, 'portfolio must retain 14 public repositories');
assert.ok(source.includes('km:'), 'Khmer translations must exist');
assert.ok(source.includes('navigator.clipboard'), 'copy email behavior must exist');
assert.ok(source.includes('setupPortrait'), 'binary portrait must exist');
const registrySource = fs.readFileSync('js/tech-icons.js', 'utf8');
const registry = vm.runInNewContext(`${registrySource}\n({ technologies, getTechnology, TechnologyIcon });`);
const skillsSource = fs.readFileSync('js/skills.js', 'utf8');
const { coreSkills, skillTabs, skillGroups, skillColorArtwork } = vm.runInNewContext(
  `${registrySource}\n${skillsSource}\n({ coreSkills, skillTabs, skillGroups, skillColorArtwork });`,
  { document: { querySelector: () => null } }
);
assert.ok(coreSkills.length >= 8 && coreSkills.length <= 12);
assert.equal(skillTabs[0].id, 'core');
for (const tab of skillTabs) {
  assert.equal(new Set(tab.featured).size, tab.featured.length);
  for (const slug of tab.featured) registry.getTechnology(slug);
}
for (const technology of registry.technologies) {
  assert.ok(skillGroups.some(([category]) => category === technology.category));
}
for (const slug of skillColorArtwork) assert.ok(fs.existsSync(`assets/tech/color/${slug}.svg`));
const projectData = source.slice(0, source.indexOf('const translations'));
const allProjects = vm.runInNewContext(`${privateSource}\n${projectData}\nprojects;`);
const logoPaths = new Set();
const logoSources = new Set();
for (const technology of registry.technologies) {
  assert.ok(!logoPaths.has(technology.logo), `SVG path reused by ${technology.name}`);
  logoPaths.add(technology.logo);
  const svg = fs.readFileSync(technology.logo, 'utf8');
  assert.match(svg, /<svg\b[^>]*xmlns="http:\/\/www\.w3\.org\/2000\/svg"/s, technology.name);
  assert.ok(!logoSources.has(svg), `SVG artwork reused by ${technology.name}`);
  logoSources.add(svg);
  assert.ok(['ink', 'detail'].includes(technology.theme));
}
for (const project of allProjects) {
  for (const name of [...project.stack, ...(project.detailStack ?? [])]) {
    const technology = registry.getTechnology(name);
    assert.ok(registry.TechnologyIcon(name).includes(technology.logo));
  }
}
for (const [alias, slug] of Object.entries({
  'React.js': 'react', NextJS: 'nextjs', NodeJS: 'nodejs', Postgres: 'postgresql', Tailwind: 'tailwindcss'
})) assert.equal(registry.getTechnology(alias).slug, slug);
assert.ok(source.includes('TechnologyIcon(name, size)') && html.includes('css/technologies.css'));
assert.equal(privateProjects.length, 9, 'every audited private project must be represented');
assert.equal(new Set(privateProjects.map((project) => project.id)).size, privateProjects.length);
assert.ok(!/https?:\/\/|github\.com|api_key|BEGIN .*PRIVATE KEY/i.test(privateSource.replace('https://angkorodyssey.com/', '')), 'private data must be publication-safe');
for (const project of privateProjects) {
  assert.equal(project.visibility, 'private');
  assert.ok(!('url' in project));
  assert.ok(project.title && project.titleKm && project.stack.length);
  for (const locale of ['en', 'km']) {
    const translation = project.details[locale];
    assert.ok(project.description[locale] && translation.overview && translation.problem && translation.role);
  }
  assert.equal(project.details.en.features?.length, project.details.km.features?.length);
  assert.equal(Boolean(project.details.en.challenges), Boolean(project.details.km.challenges));
}
const saatMenu = privateProjects.find(project => project.id === 'restaurant-ordering');
assert.equal(saatMenu.title, 'Saat Menu');
assert.ok(source.includes("const featuredProjectIds = ['restaurant-ordering', 'tour-operations', 'cookie-shop'];"), 'featured order must put Saat Menu first');
assert.ok(html.includes('<h1>Full-Stack<br /><em>Developer</em></h1>'), 'hero headline must be Full-Stack Developer');
assert.ok(html.includes('I’m a fifth-year engineering student at ITC Cambodia. During my internship at Saat R&D Center'), 'hero intro must mention ITC, Saat, and internship');
assert.ok(html.includes('Explore Saat Menu') || html.includes('data-open-project="restaurant-ordering"'), 'experience link must open Saat case study');
for (const alias of ['SaatMenu', 'SaatMoney', 'KHQR', 'Restaurant Ordering Platform', 'restaurant ordering']) {
  assert.ok(saatMenu.searchTerms.includes(alias), `Saat Menu search alias missing: ${alias}`);
}
for (const locale of ['en', 'km']) {
  assert.match(saatMenu.details[locale].role, /SaatMoney.*KHQR/);
  for (const field of ['overview', 'problem', 'audience', 'role', 'collaboration', 'ordering', 'merchant', 'payments', 'challenges', 'solution', 'results', 'lessons']) {
    assert.ok(saatMenu.details[locale][field], `Saat Menu ${locale}: ${field}`);
  }
  assert.ok(saatMenu.details[locale].features?.length >= 4);
  assert.ok(saatMenu.details[locale].decisions?.length >= 3);
  assert.match(saatMenu.details[locale].payments, /SaatMoney|KHQR/);
}
for (const phrase of ['Signature verification', 'Scheduled status check', 'Payment reconciliation', 'function paymentWorkflowDiagram']) {
  assert.ok(showcaseSource.includes(phrase), `Saat payment workflow missing: ${phrase}`);
}
assert.ok(showcaseSource.includes("if (project.id === 'restaurant-ordering') return saatShowcaseMarkup"), 'Saat featured card must use internship layout');
assert.ok(html.includes('css/beyond.css?v=4') && html.includes('css/mobile-review.css?v=4'), 'refinement stylesheet versions must be loaded');
for (const key of ['beyond.specialty', 'saat.summary', 'saat.contributions', 'saat.flowDelayed', 'details.ordering', 'details.merchant', 'details.payments', 'details.paymentFlow', 'details.solution', 'experience.exploreSaat']) {
  assert.ok(beyondSource.includes(`'${key}'`), `bilingual label missing: ${key}`);
}
assert.ok(beyondSource.includes("'details.problem': ['Business problem'") && beyondSource.includes("'details.stack': ['Stack & tools'"), 'Saat case-study headings must name business problem and stack & tools');
assert.ok(!/platform staff/i.test(showcaseSource), 'Saat architecture must not claim unverified platform-staff interfaces');
assert.ok(html.includes('js/showcases.js?v=8') && html.includes('js/beyond.js?v=9'), 'refinement script versions must be loaded');
const noteIds = [...notesSource.matchAll(/^    id: '([^']+)'/gm)].map((match) => match[1]);
assert.equal(noteIds.length, 4, 'four engineering notes must be published');
assert.ok(noteIds.includes('delayed-payment-confirmations'), 'delayed payment note must exist');
assert.ok(notesSource.includes('scheduled checks') && notesSource.includes('signature'), 'delayed payment note must cover reconciliation and signature verification');
assert.ok(!/manifest verifies|Source verifies|README documents|API returned no language/i.test(source), 'public descriptions must avoid repository-audit wording');
assert.ok(beyondSource.includes("'is-tucked'") && beyondSource.includes('scrollDistance > 24'), 'dock must hide on intentional downward scroll with threshold');
assert.ok(beyondSource.includes('focus-visible'), 'dock must keep keyboard-focused controls visible');
assert.ok(beyondCss.includes('.floating-dock:not([hidden]).is-tucked'), 'dock tucked state styles must exist');
assert.ok(source.includes("closest('[data-open-project]')"), 'experience button must open the Saat case study');
const tourProject = privateProjects.find(({ id }) => id === 'tour-operations');
assert.equal(tourProject.title, 'Angkor Odyssey');
assert.equal(tourProject.deployment, 'live');
assert.equal(tourProject.website, 'https://angkorodyssey.com/');
assert.equal(tourProject.visibility, 'private');
assert.equal(allProjects.length, 23);
for (const locale of ['en', 'km']) {
  for (const field of ['audience', 'frontend', 'backend', 'database', 'workflow', 'deployment', 'lessons']) {
    assert.ok(tourProject.details[locale][field], `Angkor Odyssey ${locale}: ${field}`);
  }
}
for (const device of ['desktop', 'mobile']) {
  const image = fs.readFileSync(`assets/projects/angkor-odyssey/${device}.webp`);
  assert.equal(image.toString('ascii', 8, 12), 'WEBP');
}
assert.ok(html.includes('data-project-dialog') && html.includes('js/private-projects.js'));
const cvDialog = html.match(/<dialog class="cv-viewer"[\s\S]*?<\/dialog>/)?.[0] || '';
assert.equal((html.match(/data-view-cv/g) || []).length, 3);
assert.ok(cvDialog.includes('download="Davin_Vatanak_CV.pdf"'));
const downloadsOutsideCv = [...html.replace(cvDialog, '').matchAll(/<a[^>]*\sdownload(?:[\s=>])[^>]*>/g)].map((match) => match[0]);
assert.equal(downloadsOutsideCv.length, 1, 'only the contact Download CV link may use download outside the viewer');
assert.match(downloadsOutsideCv[0], /href="Davin_Vatanak_Public_CV\.pdf"/);
assert.match(downloadsOutsideCv[0], /download="Davin_Vatanak_CV\.pdf"/);
assert.doesNotMatch(html, /<script[^>]*src="[^"]*pdf\.min\.mjs/);
const configSource = fs.readFileSync('js/internship-config.js', 'utf8');
const config = vm.runInNewContext(`${configSource}\ninternshipConfig;`);
assert.equal(config.start.en, 'February 2027');
assert.equal(config.start.km, 'ខែកុម្ភៈ ឆ្នាំ២០២៧');
assert.equal(config.durationWeeks, 12);
assert.equal(config.duration.en, '12 weeks');
assert.equal(config.duration.km, '១២ សប្តាហ៍');
assert.equal(config.contact.email, 'watannadavid@gmail.com');
assert.equal(config.contact.subject, 'Software Engineering Internship Opportunity – February 2027');
assert.equal(config.preferences.confirmed, true, 'internship preferences are confirmed');
assert.equal(config.preferences.primaryRole.en, 'Full-Stack Developer Intern');
assert.equal(config.preferences.workMode.en, 'On-site preferred, open to hybrid');
assert.ok(html.includes(config.preferences.workMode.en));
assert.ok(html.includes('js/internship-config.js'), 'internship config script must be loaded');
assert.ok(!/passport/i.test(html + source + privateSource + registrySource + configSource), 'no identity-document info in public site files');
assert.ok(fs.existsSync('Davin_Vatanak_Public_CV.pdf'));
assert.ok(fs.existsSync('js/vendor/pdfjs/pdf.worker.min.mjs'));
assert.ok(portrait.includes('prefers-reduced-motion'), 'reduced-motion fallback must exist');
assert.ok(html.includes('id="binary-canvas"'), 'binary visual must exist');
console.log(`content check passed: ${repoUrls.length} public repositories, ${privateProjects.length} bilingual private projects, ${logoPaths.size} technology logos`);
