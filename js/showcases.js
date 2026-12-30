const projectShowcases = {
  'restaurant-ordering': {
    summary: [
      'I built guest checkout, developed menu-management APIs and integrated SaatMoney for KHQR payments, including delayed payment reconciliation.',
      'ខ្ញុំបានបង្កើតមុខងារបញ្ជាទិញដោយមិនចាំបាច់មានគណនី អភិវឌ្ឍ API គ្រប់គ្រងម៉ឺនុយ និងភ្ជាប់ SaatMoney សម្រាប់ការទូទាត់តាម KHQR រួមទាំងការផ្សះផ្សាការទូទាត់នៅពេលការបញ្ជាក់យឺត។'
    ],
    accent: '#b54827',
    stack: ['React', 'Next.js', 'NestJS', 'PostgreSQL'],
    steps: [
      { name: ['Menu', 'ម៉ឺនុយ'], title: ['Browse the menu', 'មើលម៉ឺនុយ'], detail: ['Scan the restaurant QR code and browse menu items.', 'ស្កេនកូដ QR របស់ភោជនីយដ្ឋាន និងមើលមុខម្ហូប។'], rows: [['Restaurant menu', 'ម៉ឺនុយភោជនីយដ្ឋាន'], ['Menu item details', 'ព័ត៌មានមុខម្ហូប'], ['Add to order', 'បន្ថែមទៅការកុម្ម៉ង់']] },
      { name: ['Customize', 'ជ្រើសរើស'], title: ['Customize the item', 'ជ្រើសរើសមុខម្ហូប'], detail: ['Choose add-ons and options before adding the item to the cart.', 'ជ្រើសរើសជម្រើសបន្ថែម មុនពេលបន្ថែមទៅកន្ត្រក។'], rows: [['Add-ons', 'ជម្រើសបន្ថែម'], ['Options', 'ជម្រើស'], ['Item price', 'តម្លៃមុខម្ហូប']] },
      { name: ['Cart', 'កន្ត្រក'], title: ['Review the cart', 'ពិនិត្យកន្ត្រក'], detail: ['Check items, quantities and totals before checkout.', 'ពិនិត្យមុខទំនិញ ចំនួន និងសរុប មុនពេលបញ្ជាទិញ។'], rows: [['Cart items', 'មុខទំនិញក្នុងកន្ត្រក'], ['Order total', 'សរុបការកុម្ម៉ង់'], ['Continue to checkout', 'បន្តទៅការបញ្ជាទិញ']] },
      { name: ['Payment', 'ទូទាត់'], title: ['Select payment', 'ជ្រើសវិធីទូទាត់'], detail: ['Continue as a guest and pay with KHQR through SaatMoney.', 'បន្តជាភ្ញៀវ និងទូទាត់តាម KHQR តាមរយៈ SaatMoney។'], rows: [['Guest checkout', 'បញ្ជាទិញជាភ្ញៀវ'], ['KHQR payment request', 'សំណើទូទាត់ KHQR'], ['SaatMoney', 'SaatMoney']] },
      { name: ['Confirmation', 'បញ្ជាក់'], title: ['Order confirmation', 'បញ្ជាក់ការកុម្ម៉ង់'], detail: ['The order is recorded and can appear in customer order history.', 'ការកុម្ម៉ង់ត្រូវបានកត់ត្រា និងអាចបង្ហាញក្នុងប្រវត្តិការកុម្ម៉ង់របស់អតិថិជន។'], rows: [['Order recorded', 'ការកុម្ម៉ង់ត្រូវបានកត់ត្រា'], ['Order history', 'ប្រវត្តិការកុម្ម៉ង់'], ['Payment status', 'ស្ថានភាពទូទាត់']] }
    ],
    nodes: [['React / Next.js', 'React powers the customer ordering flow; Next.js powers merchant tools.', 'React បង្កើតលំហូរការកុម្ម៉ង់របស់អតិថិជន; Next.js បង្កើតឧបករណ៍អាជីវករ។'], ['NestJS', 'The shared API resolves restaurant storefronts and coordinates orders.', 'API រួមកំណត់ទំព័រហាងតាមភោជនីយដ្ឋាន និងសម្របសម្រួលការកុម្ម៉ង់។'], ['PostgreSQL', 'Restaurant, menu and order records are stored through TypeORM.', 'ទិន្នន័យភោជនីយដ្ឋាន ម៉ឺនុយ និងការកុម្ម៉ង់ត្រូវបានរក្សាទុកតាម TypeORM។']],
    paymentFlow: {
      main: [
        ['Customer scans restaurant QR code', 'អតិថិជនស្កេនកូដ QR របស់ភោជនីយដ្ឋាន'],
        ['Browse menu and customize order', 'មើលម៉ឺនុយ និងជ្រើសរើសការកុម្ម៉ង់'],
        ['Checkout as guest', 'បញ្ជាទិញជាភ្ញៀវ'],
        ['KHQR payment request', 'សំណើទូទាត់ KHQR'],
        ['SaatMoney', 'SaatMoney'],
        ['Payment notification', 'ការជូនដំណឹងទូទាត់'],
        ['Signature verification', 'ការផ្ទៀងផ្ទាត់ហត្ថលេខា'],
        ['Update transaction status', 'ធ្វើបច្ចុប្បន្នភាពស្ថានភាពប្រតិបត្តិការ']
      ],
      delayed: [
        ['Pending transaction', 'ប្រតិបត្តិការរង់ចាំ'],
        ['Scheduled status check', 'ការពិនិត្យស្ថានភាពតាមកាលកំណត់'],
        ['Payment reconciliation', 'ការផ្សះផ្សាការទូទាត់'],
        ['Updated transaction status', 'ស្ថានភាពប្រតិបត្តិការដែលបានធ្វើបច្ចុប្បន្នភាព']
      ]
    },
    architecture: {
      lanes: [
        { label: ['Customers', 'អតិថិជន'], nodes: [
          { title: ['Customers', 'អតិថិជន'], sub: ['Diners ordering at a restaurant', 'អតិថិជនកុម្ម៉ង់នៅភោជនីយដ្ឋាន'], kind: 'actor' },
          { title: ['React ordering flow', 'លំហូរការកុម្ម៉ង់ React'], sub: ['Menu, cart, guest checkout, order history', 'ម៉ឺនុយ កន្ត្រក ការបញ្ជាទិញជាភ្ញៀវ ប្រវត្តិការកុម្ម៉ង់'], kind: 'app' },
          { title: ['NestJS REST API', 'NestJS REST API'], sub: ['Orders and payment status', 'ការកុម្ម៉ង់ និងស្ថានភាពទូទាត់'], kind: 'api' },
          { title: ['PostgreSQL', 'PostgreSQL'], sub: ['Restaurant, menu and order records', 'ទិន្នន័យភោជនីយដ្ឋាន ម៉ឺនុយ និងការកុម្ម៉ង់'], kind: 'data' }
        ] },
        { label: ['Merchants', 'អាជីវករ'], nodes: [
          { title: ['Restaurant staff', 'បុគ្គលិកភោជនីយដ្ឋាន'], sub: ['Menu and restaurant operations', 'ម៉ឺនុយ និងប្រតិបត្តិការភោជនីយដ្ឋាន'], kind: 'actor' },
          { title: ['Next.js merchant tools', 'ឧបករណ៍អាជីវករ Next.js'], sub: ['Menu items, add-ons, pricing, roles, receipts', 'មុខម្ហូប ជម្រើសបន្ថែម តម្លៃ តួនាទី បង្កាន់ដៃ'], kind: 'app' },
          { title: ['NestJS REST API', 'NestJS REST API'], sub: ['Merchant endpoints and validation', 'ច្រកអាជីវករ និងការផ្ទៀងផ្ទាត់'], kind: 'api' },
          { title: ['PostgreSQL', 'PostgreSQL'], sub: ['Shared records', 'ទិន្នន័យរួម'], kind: 'data' }
        ] },
        { label: ['Payments', 'ការទូទាត់'], nodes: [
          { title: ['SaatMoney', 'SaatMoney'], sub: ['KHQR payment provider', 'អ្នកផ្តល់សេវាទូទាត់ KHQR'], kind: 'external' },
          { title: ['NestJS REST API', 'NestJS REST API'], sub: ['Signed webhook verification, scheduled reconciliation', 'ផ្ទៀងផ្ទាត់ webhook ដែលមានហត្ថលេខា និងផ្សះផ្សាតាមកាលកំណត់'], kind: 'api' },
          { title: ['PostgreSQL', 'PostgreSQL'], sub: ['Transaction status', 'ស្ថានភាពប្រតិបត្តិការ'], kind: 'data' }
        ] }
      ]
    }
  },
  'tour-operations': {
    accent: '#17533d',
    stack: ['Next.js', 'NestJS', 'PostgreSQL'],
    shots: {
      desktop: 'assets/projects/angkor-odyssey/desktop.webp',
      mobile: 'assets/projects/angkor-odyssey/mobile.webp'
    },
    nodes: [['Next.js', 'Separate interfaces serve travelers and operations staff.', 'កម្មវិធីដាច់ពីគ្នាបម្រើអ្នកធ្វើដំណើរ និងបុគ្គលិក។'], ['NestJS', 'The API enforces booking windows and accepts requests.', 'API ផ្ទៀងផ្ទាត់អំឡុងពេលកក់ និងទទួលសំណើ។'], ['PostgreSQL', 'Tours, translations, itineraries and booking requests are modeled separately.', 'ដំណើរកម្សាន្ត អត្ថបទបកប្រែ កម្មវិធីដំណើរ និងសំណើកក់មានគំរូដាច់ពីគ្នា។']],
    architecture: {
      lanes: [
        { label: ['Travelers', 'អ្នកធ្វើដំណើរ'], nodes: [
          { title: ['Travelers', 'អ្នកធ្វើដំណើរ'], sub: ['Plan a private tour from Siem Reap', 'រៀបចំដំណើរកម្សាន្តឯកជនពីសៀមរាប'], kind: 'actor' },
          { title: ['Public Next.js website', 'គេហទំព័រ Next.js សាធារណៈ'], sub: ['Destinations, tours, map, booking form', 'គោលដៅ ដំណើរកម្សាន្ត ផែនទី ទម្រង់កក់'], kind: 'app' },
          { title: ['NestJS REST API', 'NestJS REST API'], sub: ['Enforces booking windows', 'ផ្ទៀងផ្ទាត់អំឡុងពេលកក់'], kind: 'api' },
          { title: ['TypeORM → PostgreSQL', 'TypeORM → PostgreSQL'], sub: ['Tours, translations, itineraries, requests', 'ដំណើរកម្សាន្ត ការបកប្រែ កម្មវិធីដំណើរ សំណើ'], kind: 'data' }
        ] },
        { label: ['Administrators', 'អ្នកគ្រប់គ្រង'], nodes: [
          { title: ['Administrators', 'អ្នកគ្រប់គ្រង'], sub: ['Operations staff', 'បុគ្គលិកប្រតិបត្តិការ'], kind: 'actor' },
          { title: ['Next.js dashboard', 'ផ្ទាំងគ្រប់គ្រង Next.js'], sub: ['Tours, booking windows, requests', 'ដំណើរកម្សាន្ត អំឡុងពេលកក់ សំណើ'], kind: 'app' },
          { title: ['NestJS REST API', 'NestJS REST API'], sub: ['Staff endpoints', 'ច្រកសម្រាប់បុគ្គលិក'], kind: 'api' },
          { title: ['TypeORM → PostgreSQL', 'TypeORM → PostgreSQL'], sub: ['Shared tour and request data', 'ទិន្នន័យដំណើរកម្សាន្ត និងសំណើរួម'], kind: 'data' }
        ] },
        { label: ['Release configuration (documented)', 'ការកំណត់ចេញផ្សាយ (តាមឯកសារ)'], nodes: [
          { title: ['GitHub Actions', 'GitHub Actions'], sub: ['Release workflow', 'លំហូរចេញផ្សាយ'], kind: 'infra' },
          { title: ['AWS Lightsail', 'AWS Lightsail'], sub: ['Caddy routing · systemd services', 'Caddy បញ្ជូនសំណើ · សេវា systemd'], kind: 'infra' }
        ] },
        { label: ['Backup and recovery (documented)', 'ការបម្រុងទុក និងការស្ដារ (តាមឯកសារ)'], nodes: [
          { title: ['Automated backups', 'ការបម្រុងទុកស្វ័យប្រវត្តិ'], sub: ['Recorded in release configuration', 'កត់ត្រាក្នុងការកំណត់ចេញផ្សាយ'], kind: 'infra' },
          { title: ['Isolated restore checks', 'ការសាកល្បងស្ដារដាច់ដោយឡែក'], sub: ['Separate from the live system', 'ដាច់ពីប្រព័ន្ធផ្ទាល់'], kind: 'infra' }
        ] }
      ]
    }
  },
  'cookie-shop': {
    summary: ['A bilingual cookie storefront with online checkout, shop administration, and Telegram alerts for new orders and payment claims.', 'ហាងខូគីពីរភាសាដែលមានការបញ្ជាទិញអនឡាញ ផ្ទាំងគ្រប់គ្រងហាង និងសារជូនដំណឹងតាម Telegram សម្រាប់ការបញ្ជាទិញថ្មី និងការរាយការណ៍ទូទាត់។'],
    accent: '#80522f',
    stack: ['Next.js', 'Prisma', 'Telegram'],
    steps: [
      { name: ['Shop', 'ហាង'], title: ['Browse the bakery', 'មើលទំនិញក្នុងហាង'], detail: ['Shop in Khmer or English.', 'ទិញទំនិញជាភាសាខ្មែរ ឬអង់គ្លេស។'], rows: [['Chocolate cookies', 'ខូគីសូកូឡា'], ['Butter cookies', 'ខូគីប៊ឺ'], ['View cart', 'មើលកន្ត្រក']] },
      { name: ['Checkout', 'បញ្ជាទិញ'], title: ['Choose how to receive it', 'ជ្រើសរបៀបទទួលទំនិញ'], detail: ['Select pickup or delivery and submit your order.', 'ជ្រើសមកយក ឬដឹកជញ្ជូន រួចផ្ញើការបញ្ជាទិញ។'], rows: [['Pickup', 'មកយក'], ['Delivery', 'ដឹកជញ្ជូន'], ['Submit order', 'ផ្ញើការបញ្ជាទិញ']] },
      { name: ['Confirm', 'បញ្ជាក់'], title: ['Track payment status', 'តាមដានស្ថានភាពទូទាត់'], detail: ['The shop reviews payment claims before confirmation.', 'ហាងពិនិត្យសំណើទូទាត់មុនពេលបញ្ជាក់។'], rows: [['Payment claim', 'សំណើទូទាត់'], ['Staff notification', 'សារជូនដំណឹងបុគ្គលិក'], ['Manual confirmation', 'ការបញ្ជាក់ដោយបុគ្គលិក']] }
    ],
    nodes: [['Next.js', 'One application serves the storefront, checkout and shop admin.', 'កម្មវិធីតែមួយមានទំព័រហាង ការបញ្ជាទិញ និងផ្ទាំងគ្រប់គ្រង។'], ['Prisma / PostgreSQL', 'Order items, payment status and fulfillment are modeled separately.', 'មុខទំនិញ ស្ថានភាពទូទាត់ និងការរៀបចំទំនិញមានគំរូដាច់ពីគ្នា។'], ['Telegram', 'New orders and payment claims notify shop staff.', 'បុគ្គលិកទទួលការជូនដំណឹងអំពីការបញ្ជាទិញថ្មី និងសំណើទូទាត់។']],
    architecture: {
      lanes: [
        { label: ['Shoppers', 'អតិថិជន'], nodes: [
          { title: ['Shoppers', 'អតិថិជន'], sub: ['Browse in Khmer or English', 'មើលជាភាសាខ្មែរ ឬអង់គ្លេស'], kind: 'actor' },
          { title: ['Next.js storefront and checkout', 'ទំព័រហាង និងការបញ្ចប់ការបញ្ជាទិញ Next.js'], sub: ['Catalog, cart, order status', 'បញ្ជីទំនិញ កន្ត្រក ស្ថានភាពការបញ្ជាទិញ'], kind: 'app' },
          { title: ['Next.js API routes', 'Next.js API routes'], sub: ['Orders and payment claims', 'ការបញ្ជាទិញ និងការរាយការណ៍ទូទាត់'], kind: 'api' },
          { title: ['PostgreSQL (Prisma)', 'PostgreSQL (Prisma)'], sub: ['Products, orders, line items, settings', 'ផលិតផល ការបញ្ជាទិញ មុខទំនិញ ការកំណត់'], kind: 'data' }
        ] },
        { label: ['Shop staff', 'បុគ្គលិកហាង'], nodes: [
          { title: ['Shop staff', 'បុគ្គលិកហាង'], sub: ['Authenticated admin', 'ផ្ទាំងគ្រប់គ្រងត្រូវចូលគណនី'], kind: 'actor' },
          { title: ['Next.js admin', 'ផ្ទាំងគ្រប់គ្រង Next.js'], sub: ['Products, orders, payment confirmation', 'ផលិតផល ការបញ្ជាទិញ ការបញ្ជាក់ទូទាត់'], kind: 'app' },
          { title: ['Next.js API routes', 'Next.js API routes'], sub: ['Conditional state transitions', 'ការផ្លាស់ប្តូរស្ថានភាពតាមលក្ខខណ្ឌ'], kind: 'api' },
          { title: ['PostgreSQL (Prisma)', 'PostgreSQL (Prisma)'], sub: ['Shared order and payment state', 'ស្ថានភាពការបញ្ជាទិញ និងទូទាត់រួម'], kind: 'data' }
        ] },
        { label: ['Notifications', 'ការជូនដំណឹង'], nodes: [
          { title: ['Next.js API routes', 'Next.js API routes'], sub: ['Order and payment-claim events', 'ព្រឹត្តិការណ៍ការបញ្ជាទិញ និងការរាយការណ៍ទូទាត់'], kind: 'api' },
          { title: ['Telegram', 'Telegram'], sub: ['Alerts for shop staff', 'សារជូនដំណឹងសម្រាប់បុគ្គលិកហាង'], kind: 'external' }
        ] }
      ]
    }
  }
};

const showcaseState = new Map();
const featuredMobile = matchMedia('(max-width: 900px)');
let featuredIndex = 0;
let carouselSignature = '';

function liveBadge() {
  return `<span class="live-project-status" data-live-status><span aria-hidden="true"></span>${t('angkor.live')}</span>`;
}

function visitWebsiteLink(project, compact = false) {
  return `<a class="${compact ? 'directory-website' : 'button button-solid live-website-button'}" data-visit-site href="${project.website}" aria-label="${t('angkor.visit')} — ${projectTitle(project)}" target="_blank" rel="noopener noreferrer">${t(compact ? 'angkor.website' : 'angkor.visit')} <span aria-hidden="true">↗</span></a>`;
}

function showcaseRoleBlock(text) {
  return text ? `<div class="showcase-role"><span class="showcase-role-label">${t('details.role')}</span><p>${text}</p></div>` : '';
}

function liveShowcaseMarkup(project, index, data) {
  return `<article class="project-showcase live-showcase" data-showcase="${project.id}" aria-labelledby="featured-project-${index}">
    <div class="showcase-copy">
      <div class="live-project-meta"><span class="demo-index">${localNumber(index + 1, 2)} / ${localNumber(Object.keys(projectShowcases).length, 2)}</span>${liveBadge()}<span class="project-kind">${t('kind.teamLive')}</span>${privateBadge('angkor.privateSource')}</div>
      <h3 id="featured-project-${index}">${projectTitle(project)}</h3>
      <p class="live-project-category">${t('angkor.category')}</p>
      <p>${projectDescription(project)}</p>
      ${showcaseRoleBlock(t('angkor.summaryRole'))}
      <div class="stack-list">${stackMarkup(data.stack)}</div>
      <div class="live-project-actions">${visitWebsiteLink(project)}${detailsButton(project, 'angkor.caseStudy', 'showcase-case-button showcase-case-outline')}</div>
    </div>
    <div class="showcase-summary-preview live-browser" data-color-preview>
      <div class="live-browser-bar"><span>${new URL(project.website).hostname}</span>
        <button type="button" data-preview-color aria-pressed="false">${t('angkor.color')}</button>
      </div>
      <picture>
        <source media="(max-width: 600px)" srcset="${data.shots.mobile}" width="390" height="844">
        <img src="${data.shots.desktop}" width="1440" height="900" alt="${t('angkor.screenshotAlt')}" decoding="async">
      </picture>
    </div>
  </article>`;
}

function saatShowcaseMarkup(project, index, data) {
  const locale = language === 'km' ? 1 : 0;
  const opening = data.steps[0];
  const total = Object.keys(projectShowcases).length;
  return `<article class="project-showcase internship-showcase" data-showcase="${project.id}" aria-labelledby="featured-project-${index}">
    <div class="showcase-copy">
      <div class="live-project-meta"><span class="demo-index">${localNumber(index + 1, 2)} / ${localNumber(total, 2)}</span><span class="project-kind">${t('kind.internship')}</span>${privateBadge('angkor.privateSource')}</div>
      <h3 id="featured-project-${index}">${projectTitle(project)}</h3>
      <p class="showcase-category">${t('saat.category')}</p>
      <p>${t('saat.summary')}</p>
      ${showcaseRoleBlock(t('saat.contributions'))}
      <dl class="showcase-facts">
        <div><dt>${t('saat.roleLabel')}</dt><dd>${t('saat.roleValue')}</dd></div>
        <div><dt>${t('saat.orgLabel')}</dt><dd>Saat R&amp;D Center</dd></div>
        <div><dt>${t('saat.teamLabel')}</dt><dd>${t('saat.teamValue')}</dd></div>
        <div><dt>${t('saat.periodLabel')}</dt><dd>${t('saat.periodValue')}</dd></div>
      </dl>
      <div class="stack-list">${stackMarkup(data.stack)}</div>
      ${detailsButton(project, 'angkor.caseStudy', 'showcase-case-button showcase-case-solid')}
    </div>
    <div class="showcase-preview showcase-summary-preview" style="--preview-accent:${data.accent}">
      <div class="showcase-toolbar"><span>${t('showcase.demo')}</span><span class="demo-index">0${index + 1} / 0${total}</span></div>
      <div class="showcase-demo">
        <div><h4>${opening.title[locale]}</h4><p>${opening.detail[locale]}</p></div>
        <div class="showcase-demo-rows">${opening.rows.slice(0, 2).map((row, n) =>
          `<div><span class="demo-index">0${n + 1}</span><span>${row[locale]}</span></div>`).join('')}</div>
      </div>
    </div>
  </article>`;
}

function showcaseGallery(project) {
  const { shots } = projectShowcases[project.id];
  if (!shots) return '';
  return `<div class="live-project-gallery">${Object.entries(shots).map(([device, src], index) => {
    const mobile = device === 'mobile';
    return `<figure class="gallery-figure">
      <button type="button" class="gallery-trigger" data-lightbox-open="${index}" aria-label="${t('details.openImage')} — ${t(`angkor.${device}`)}">
        <img data-angkor-image src="${src}" width="${mobile ? 390 : 1440}" height="${mobile ? 844 : 900}" alt="${t(`angkor.${device}Alt`)}" loading="lazy" decoding="async">
        <span class="gallery-expand" aria-hidden="true">↗</span>
      </button>
      <figcaption>${t(`angkor.${device}`)}</figcaption>
    </figure>`;
  }).join('')}</div>`;
}

function architectureDiagram(project) {
  const data = projectShowcases[project.id]?.architecture;
  if (!data) return '';
  const locale = language === 'km' ? 1 : 0;
  const note = project.details?.[language]?.architectureNote || data.note?.[locale] || '';
  const lanes = data.lanes.map((lane) => `<div class="arch-lane">
      <p class="arch-lane-label">${lane.label[locale]}</p>
      <ol class="arch-flow">${lane.nodes.map((node, index) => `<li class="arch-node is-${node.kind || 'app'}" data-step="${localNumber(index + 1, 2)}">
        <strong>${node.title[locale]}</strong>${node.sub ? `<span>${node.sub[locale]}</span>` : ''}
      </li>`).join('')}</ol>
    </div>`).join('');
  return `<figure class="architecture-diagram" aria-describedby="arch-note-${project.id}">${lanes}<figcaption id="arch-note-${project.id}">${note}</figcaption></figure>`;
}

function paymentWorkflowDiagram() {
  const data = projectShowcases['restaurant-ordering']?.paymentFlow;
  if (!data) return '';
  const locale = language === 'km' ? 1 : 0;
  const orderedList = (items) => `<ol class="flow-list">${items.map((item, index) =>
    `<li><span class="flow-step" aria-hidden="true">${localNumber(index + 1, 2)}</span><span>${item[locale]}</span></li>`).join('')}</ol>`;
  return `<figure class="payment-workflow" aria-labelledby="payment-workflow-title">
    <figcaption id="payment-workflow-title"><span class="workflow-kicker">${t('saat.flowConcept')}</span><strong>${t('saat.flowTitle')}</strong></figcaption>
    <div class="payment-flow-grid">
      <div class="workflow-path"><p class="workflow-path-label">${t('saat.flowMain')}</p>${orderedList(data.main)}</div>
      <div class="workflow-path workflow-path-delayed"><p class="workflow-path-label">${t('saat.flowDelayed')}</p>${orderedList(data.delayed)}</div>
    </div>
    <p class="workflow-note">${t('saat.flowNote')}</p>
    <details class="workflow-text">
      <summary>${t('saat.flowText')}</summary>
      <div class="workflow-text-body">
        <h4>${t('saat.flowMain')}</h4>${orderedList(data.main)}
        <h4>${t('saat.flowDelayed')}</h4>${orderedList(data.delayed)}
      </div>
    </details>
  </figure>`;
}

function showcaseMarkup(project, index) {
  const data = projectShowcases[project.id];
  if (project.id === 'restaurant-ordering') return saatShowcaseMarkup(project, index, data);
  if (project.website && data.shots) return liveShowcaseMarkup(project, index, data);
  const locale = language === 'km' ? 1 : 0;
  const opening = data.steps[0];
  return `<article class="project-showcase" data-showcase="${project.id}" aria-labelledby="featured-project-${index}">
    <div class="showcase-copy">
      <div class="showcase-heading"><h3 id="featured-project-${index}">${projectTitle(project)}</h3><div class="showcase-badges"><span class="project-kind">${t('kind.private')}</span>${privateBadge('angkor.privateSource')}</div></div>
      <p>${data.summary[locale]}</p>
      ${showcaseRoleBlock(project.details?.[language]?.role)}
      <div class="stack-list">${stackMarkup(data.stack)}</div>
      ${detailsButton(project, 'angkor.caseStudy', 'showcase-case-button showcase-case-solid')}
    </div>
    <div class="showcase-preview showcase-summary-preview" style="--preview-accent:${data.accent}">
      <div class="showcase-toolbar"><span>${t('showcase.demo')}</span><span class="demo-index">0${index + 1} / 0${Object.keys(projectShowcases).length}</span></div>
      <div class="showcase-demo">
        <div><h4>${opening.title[locale]}</h4></div>
        <div class="showcase-demo-rows">${opening.rows.slice(0, 2).map((row, n) =>
          `<div><span class="demo-index">0${n + 1}</span><span>${row[locale]}</span></div>`).join('')}</div>
      </div>
    </div>
  </article>`;
}

function showcaseWalkthrough(project) {
  const data = projectShowcases[project.id];
  const state = showcaseState.get(project.id) || { mode: 'preview', step: 0, node: 0 };
  const locale = language === 'km' ? 1 : 0;
  const tab = (label, value, selected, group) =>
    `<button type="button" data-showcase-${group}="${value}" aria-pressed="${selected}">${label}</button>`;
  const step = data.steps?.[state.step];
  const panel = step && state.mode === 'preview'
    ? `<div class="showcase-demo">
        <div><h4>${step.title[locale]}</h4><p>${step.detail[locale]}</p></div>
        <div class="showcase-demo-rows">${step.rows.map((row, n) =>
          `<div><span class="demo-index">0${n + 1}</span><span>${row[locale]}</span></div>`).join('')}</div>
      </div>
      <div class="showcase-controls" role="group" aria-label="${t('showcase.steps')}">${data.steps.map((item, n) => tab(item.name[locale], n, n === state.step, 'step')).join('')}</div>`
    : `<div class="showcase-diagram" role="group" aria-label="${t('showcase.architecture')}">${data.nodes.map((node, n) => tab(node[0], n, n === state.node, 'node')).join('')}</div>
       <p class="showcase-node" role="status">${data.nodes[state.node][locale + 1]}</p>`;
  return `<div class="showcase-preview" data-walkthrough="${project.id}" style="--preview-accent:${data.accent}">
      <div class="showcase-toolbar"><span>${t(data.shots ? 'showcase.architecture' : 'showcase.demo')}</span>${step ? `<div class="showcase-controls" role="group" aria-label="${t('showcase.views')}">
        ${tab(t('showcase.preview'), 'preview', state.mode === 'preview', 'mode')}
        ${tab(t('showcase.architecture'), 'architecture', state.mode === 'architecture', 'mode')}
      </div>` : ''}</div>
      <div class="showcase-panel">${panel}</div>
    </div>`;
}

function updateShowcaseCarousel() {
  const slides = $$('[data-showcase]', $('[data-featured-projects]'));
  const controls = $('[data-carousel-controls]');
  const dots = $('[data-carousel-dots]');
  const prev = $('[data-carousel-prev]');
  const next = $('[data-carousel-next]');
  controls.hidden = !featuredMobile.matches || slides.length < 2;
  const wasHidden = slides.find((slide, index) => featuredMobile.matches && index !== featuredIndex && slide.contains(document.activeElement));
  for (const [index, slide] of slides.entries()) slide.hidden = featuredMobile.matches && index !== featuredIndex;
  if (!slides.length || controls.hidden) return;

  prev.disabled = featuredIndex === 0;
  next.disabled = featuredIndex === slides.length - 1;
  const status = `${localNumber(featuredIndex + 1)} / ${localNumber(slides.length)}`;
  if ($('[data-carousel-status]').textContent !== status) $('[data-carousel-status]').textContent = status;
  const signature = `${language}:${slides.length}`;
  if (signature !== carouselSignature) {
    carouselSignature = signature;
    dots.innerHTML = slides.map((_, index) =>
      `<button type="button" data-carousel-page="${index}" aria-controls="featured-slides" aria-label="${t('mobile.slide').replace('{number}', localNumber(index + 1))}"></button>`).join('');
  }
  for (const [index, button] of $$('[data-carousel-page]', dots).entries()) {
    if (index === featuredIndex) button.setAttribute('aria-current', 'true');
    else button.removeAttribute('aria-current');
  }
  if (wasHidden || (document.activeElement === prev && prev.disabled) || (document.activeElement === next && next.disabled)) {
    $$('[data-carousel-page]', dots)[featuredIndex]?.focus({ preventScroll: true });
  }
}

function setupShowcases() {
  const carousel = $('[data-featured-carousel]');
  const slides = $('[data-featured-projects]');
  const go = (index) => {
    const last = $$('[data-showcase]', slides).length - 1;
    const destination = Math.max(0, Math.min(last, index));
    if (!featuredMobile.matches || destination === featuredIndex) return;
    featuredIndex = destination;
    updateShowcaseCarousel();
  };
  $('[data-carousel-prev]').addEventListener('click', () => go(featuredIndex - 1));
  $('[data-carousel-next]').addEventListener('click', () => go(featuredIndex + 1));
  $('[data-carousel-dots]').addEventListener('click', (event) => {
    const button = event.target.closest('[data-carousel-page]');
    if (button) go(Number(button.dataset.carouselPage));
  });
  featuredMobile.addEventListener('change', updateShowcaseCarousel);
  carousel.addEventListener('keydown', (event) => {
    if (!featuredMobile.matches || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    go(featuredIndex + (event.key === 'ArrowRight' ? 1 : -1));
  });

  let gesture = null;
  slides.addEventListener('pointerdown', (event) => {
    if (!featuredMobile.matches || event.pointerType !== 'touch' || !event.isPrimary || event.target.closest('button, a')) return;
    gesture = { id: event.pointerId, x: event.clientX, y: event.clientY };
    slides.setPointerCapture(event.pointerId);
  });
  slides.addEventListener('click', (event) => {
    const button = event.target.closest('[data-preview-color]');
    if (!button) return;
    const active = button.getAttribute('aria-pressed') !== 'true';
    button.setAttribute('aria-pressed', String(active));
    button.closest('[data-color-preview]').classList.toggle('is-color', active);
  });
  slides.addEventListener('pointercancel', () => { gesture = null; });
  slides.addEventListener('pointerup', (event) => {
    if (gesture?.id !== event.pointerId) return;
    const dx = event.clientX - gesture.x;
    const dy = event.clientY - gesture.y;
    gesture = null;
    if (Math.abs(dx) >= 45 && Math.abs(dx) > Math.abs(dy) * 1.35) go(featuredIndex + (dx < 0 ? 1 : -1));
  });

  $('[data-project-details]').addEventListener('click', (event) => {
    const control = event.target.closest('[data-showcase-mode], [data-showcase-step], [data-showcase-node]');
    if (!control) return;
    const card = control.closest('[data-walkthrough]');
    const id = card.dataset.walkthrough;
    const project = privateProjects.find((item) => item.id === id);
    const state = showcaseState.get(id) || { mode: 'preview', step: 0, node: 0 };
    const key = ['mode', 'step', 'node'].find((name) => control.hasAttribute(`data-showcase-${name}`));
    const attribute = `data-showcase-${key}`;
    const value = control.getAttribute(attribute);
    state[key] = key === 'mode' ? value : Number(value);
    showcaseState.set(id, state);
    const next = document.createElement('template');
    next.innerHTML = showcaseWalkthrough(project);
    const replacement = next.content.querySelector('.showcase-toolbar');
    const newPanel = next.content.querySelector('.showcase-panel');
    card.querySelector('.showcase-toolbar').replaceWith(replacement);
    card.querySelector('.showcase-panel').replaceWith(newPanel);
    card.querySelector(`[${attribute}="${value}"]`).focus({ preventScroll: true });
  });
}

const lightboxItems = [
  { src: 'assets/projects/angkor-odyssey/desktop.webp', width: 1440, height: 900, altKey: 'angkor.desktopAlt', captionKey: 'angkor.desktop' },
  { src: 'assets/projects/angkor-odyssey/mobile.webp', width: 390, height: 844, altKey: 'angkor.mobileAlt', captionKey: 'angkor.mobile' }
];
let lightboxIndex = 0;
let lightboxOpener = null;

function renderLightbox() {
  const dialog = $('[data-lightbox]');
  if (!dialog) return;
  const item = lightboxItems[lightboxIndex];
  const image = $('[data-lightbox-image]', dialog);
  image.src = item.src;
  image.alt = t(item.altKey);
  image.width = item.width;
  image.height = item.height;
  $('[data-lightbox-caption]', dialog).textContent = t(item.captionKey);
  $('[data-lightbox-counter]', dialog).textContent = `${localNumber(lightboxIndex + 1)} / ${localNumber(lightboxItems.length)}`;
  const close = $('[data-lightbox-close]', dialog);
  close.textContent = t('details.closeImage');
  const prev = $('[data-lightbox-prev]', dialog);
  prev.textContent = `← ${t('details.previousImage')}`;
  prev.disabled = lightboxIndex === 0;
  const next = $('[data-lightbox-next]', dialog);
  next.textContent = `${t('details.nextImage')} →`;
  next.disabled = lightboxIndex === lightboxItems.length - 1;
}

function refreshLightbox() {
  const dialog = $('[data-lightbox]');
  if (dialog?.open) renderLightbox();
}

function setupLightbox() {
  const dialog = $('[data-lightbox]');
  if (!dialog) return;
  const go = (delta) => {
    const target = Math.max(0, Math.min(lightboxItems.length - 1, lightboxIndex + delta));
    if (target === lightboxIndex) return;
    lightboxIndex = target;
    renderLightbox();
    // Disabling the focused arrow button drops focus to <body>; keep keyboard focus inside the dialog.
    const active = document.activeElement;
    if (!dialog.contains(active) || active.disabled) {
      const prev = $('[data-lightbox-prev]', dialog);
      const nextButton = $('[data-lightbox-next]', dialog);
      (nextButton.disabled ? prev : nextButton).focus({ preventScroll: true });
    }
  };
  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-lightbox-open]');
    if (trigger) {
      lightboxOpener = trigger;
      lightboxIndex = Number(trigger.dataset.lightboxOpen) || 0;
      renderLightbox();
      dialog.showModal();
      $('[data-lightbox-close]', dialog).focus({ preventScroll: true });
      return;
    }
    if (!dialog.open) return;
    if (event.target.closest('[data-lightbox-close]')) dialog.close();
    else if (event.target.closest('[data-lightbox-prev]')) go(-1);
    else if (event.target.closest('[data-lightbox-next]')) go(1);
    else if (event.target === dialog) dialog.close();
  });
  document.addEventListener('keydown', (event) => {
    if (!dialog.open) return;
    if (event.key === 'ArrowLeft') { event.preventDefault(); go(-1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); go(1); }
  });
  dialog.addEventListener('close', () => {
    lightboxOpener?.focus({ preventScroll: true });
    lightboxOpener = null;
  });
}
