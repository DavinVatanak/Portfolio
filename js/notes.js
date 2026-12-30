const engineeringNotes = [
  {
    id: 'delayed-payment-confirmations',
    title: ['Handling delayed payment confirmations in a restaurant ordering system', 'ការដោះស្រាយការបញ្ជាក់ការទូទាត់ដែលមកយឺតក្នុងប្រព័ន្ធកុម្ម៉ង់ម្ហូប'],
    summary: [
      'What I worked on when a KHQR payment notification did not arrive right away, and why webhook verification and scheduled reconciliation both matter.',
      'អ្វីដែលខ្ញុំបានធ្វើនៅពេលការជូនដំណឹងទូទាត់ KHQR មិនមកភ្លាមៗ និងមូលហេតុដែលការផ្ទៀងផ្ទាត់ webhook និងការផ្សះផ្សាតាមកាលកំណត់សុទ្ធតែសំខាន់។'
    ],
    time: ['4 min read', 'អាន ៤ នាទី'],
    body: {
      en: [
        { h: 'The problem' },
        { p: 'During my internship at Saat R&D Center, I worked on Saat Menu, a restaurant ordering platform that lets diners check out as guests and pay with KHQR through SaatMoney. The order flow depended on a payment notification to move a transaction from pending to paid. Sometimes that notification arrived later than expected, so a customer could have paid while the order still looked unconfirmed.' },
        { h: 'Why delayed notifications are hard' },
        { p: 'A payment notification is an external event. It travels from the provider to our backend and can be delayed, retried, or delivered after the customer has already moved on. Treating the first pending state as the final answer would leave paid orders unresolved. Trusting an unverified payload would be worse: anyone could claim a payment succeeded.' },
        { h: 'What I was responsible for' },
        { list: [
          'Integrating SaatMoney for KHQR payments in the ordering flow.',
          'Verifying signed payment notifications before accepting them.',
          'Adding scheduled checks to reconcile transactions that were still pending.',
          'Documenting the relevant API endpoints in Swagger.'
        ] },
        { h: 'The payment lifecycle I worked with' },
        { p: 'Conceptually, the lifecycle had two paths. On the normal path, the customer scans the restaurant QR code, customises the order, checks out as a guest, and receives a KHQR payment request. When SaatMoney sends a notification, the backend verifies its signature and updates the transaction status. The recovery path handles delayed confirmations: a transaction stays pending, a scheduled check queries its status, and the result is reconciled with the provider.' },
        { list: [
          'Normal path: payment request → signed notification → signature verification → paid status.',
          'Delayed path: pending transaction → scheduled status check → reconciliation → updated transaction status.'
        ] },
        { h: 'Scheduled reconciliation' },
        { p: 'I added scheduled checks for transactions that were still pending. Instead of relying only on a webhook arriving at the right moment, the backend could re-check the transaction status with the provider and update the stored status once the result was confirmed. The goal was simple: a customer who had paid should not stay stuck in an unconfirmed state because a notification was late.' },
        { h: 'What I took from it' },
        { p: 'Payment integrations are state machines, not single API calls. Webhooks need signature verification, transaction states need to be explicit, and every pending state needs a recovery path. Reconciliation is also a reminder to keep updates careful and repeatable so a late notification and a scheduled check do not produce conflicting results. I carried that mindset into the rest of my backend work: assume external events can be delayed, and design the path that recovers.' }
      ],
      km: [
        { h: 'បញ្ហា' },
        { p: 'ក្នុងអំឡុងកម្មសិក្សានៅ Saat R&D Center ខ្ញុំបានធ្វើការលើ Saat Menu ដែលអនុញ្ញាតឱ្យអតិថិជនបញ្ជាទិញជាភ្ញៀវ និងទូទាត់តាម KHQR តាមរយៈ SaatMoney។ លំហូរការកុម្ម៉ង់ពឹងលើការជូនដំណឹងទូទាត់ ដើម្បីប្តូរប្រតិបត្តិការពីរង់ចាំទៅបានទូទាត់។ ពេលខ្លះការជូនដំណឹងនោះមកយឺតជាងការរំពឹងទុក ដូច្នេះអតិថិជនអាចបានបង់ប្រាក់រួច ខណៈការកុម្ម៉ង់នៅមើលទៅដូចជាមិនទាន់បានបញ្ជាក់។' },
        { h: 'ហេតុអ្វីការជូនដំណឹងយឺតជាបញ្ហាស្មុគស្មាញ' },
        { p: 'ការជូនដំណឹងទូទាត់គឺជាព្រឹត្តិការណ៍ពីខាងក្រៅ។ វាធ្វើដំណើរពីអ្នកផ្តល់សេវាមកផ្នែកខាងក្រោយរបស់យើង ហើយអាចមកយឺត ត្រូវបានផ្ញើឡើងវិញ ឬមកដល់ក្រោយពេលអតិថិជនបន្តទៅមុខរួច។ បើយើងចាត់ទុកស្ថានភាពរង់ចាំជាស្ថានភាពចុងក្រោយ នោះការកុម្ម៉ង់ដែលបានបង់រួចនឹងជាប់គាំង។ ការទុកចិត្តលើទិន្នន័យដែលមិនបានផ្ទៀងផ្ទាត់ក៏អាក្រក់ជាងនេះទៀត ព្រោះនរណាម្នាក់ក៏អាចអះអាងថាបានបង់ប្រាក់ដែរ។' },
        { h: 'អ្វីដែលខ្ញុំទទួលខុសត្រូវ' },
        { list: [
          'ភ្ជាប់ SaatMoney សម្រាប់ការទូទាត់ KHQR ក្នុងលំហូរការកុម្ម៉ង់។',
          'ផ្ទៀងផ្ទាត់ការជូនដំណឹងទូទាត់ដែលមានហត្ថលេខា មុននឹងទទួលយក។',
          'បន្ថែមការពិនិត្យតាមកាលកំណត់ ដើម្បីផ្សះផ្សាប្រតិបត្តិការដែលនៅរង់ចាំ។',
          'រៀបចំឯកសារ API ពាក់ព័ន្ធក្នុង Swagger។'
        ] },
        { h: 'វដ្តជីវិតនៃការទូទាត់ដែលខ្ញុំបានធ្វើការជាមួយ' },
        { p: 'តាមគំនិត វដ្តជីវិតមានពីរផ្លូវ។ ផ្លូវធម្មតាគឺ៖ អតិថិជនស្កេនកូដ QR ជ្រើសរើសការកុម្ម៉ង់ បញ្ជាទិញជាភ្ញៀវ និងទទួលសំណើទូទាត់ KHQR។ នៅពេល SaatMoney ផ្ញើការជូនដំណឹង ផ្នែកខាងក្រោយផ្ទៀងផ្ទាត់ហត្ថលេខា និងធ្វើបច្ចុប្បន្នភាពស្ថានភាពប្រតិបត្តិការ។ ផ្លូវសង្គ្រោះដោះស្រាយការបញ្ជាក់យឺត៖ ប្រតិបត្តិការនៅរង់ចាំ ការពិនិត្យតាមកាលកំណត់សាកសួរស្ថានភាពរបស់វា ហើយលទ្ធផលត្រូវបានផ្សះផ្សាជាមួយអ្នកផ្តល់សេវា។' },
        { list: [
          'ផ្លូវធម្មតា៖ សំណើទូទាត់ → ការជូនដំណឹងដែលមានហត្ថលេខា → ការផ្ទៀងផ្ទាត់ហត្ថលេខា → ស្ថានភាពបានទូទាត់។',
          'ផ្លូវយឺត៖ ប្រតិបត្តិការរង់ចាំ → ការពិនិត្យស្ថានភាពតាមកាលកំណត់ → ការផ្សះផ្សា → ស្ថានភាពប្រតិបត្តិការដែលបានធ្វើបច្ចុប្បន្នភាព។'
        ] },
        { h: 'ការផ្សះផ្សាតាមកាលកំណត់' },
        { p: 'ខ្ញុំបានបន្ថែមការពិនិត្យតាមកាលកំណត់សម្រាប់ប្រតិបត្តិការដែលនៅរង់ចាំ។ ជំនួសឱ្យការពឹងតែលើ webhook មកដល់ពេលវេលាត្រឹមត្រូវ ផ្នែកខាងក្រោយអាចពិនិត្យស្ថានភាពប្រតិបត្តិការជាមួយអ្នកផ្តល់សេវាឡើងវិញ និងធ្វើបច្ចុប្បន្នភាពស្ថានភាពដែលបានរក្សាទុក នៅពេលលទ្ធផលត្រូវបានបញ្ជាក់។ គោលដៅគឺសាមញ្ញ៖ អតិថិជនដែលបានបង់ប្រាក់រួច មិនគួរជាប់គាំងក្នុងស្ថានភាពមិនទាន់បញ្ជាក់ គ្រាន់តែដោយសារការជូនដំណឹងមកយឺត។' },
        { h: 'អ្វីដែលខ្ញុំបានរៀន' },
        { p: 'ការភ្ជាប់ការទូទាត់គឺជារដ្ឋាភិបាលនៃស្ថានភាព (state machine) មិនមែនជាការហៅ API តែម្តងទេ។ webhook ត្រូវការការផ្ទៀងផ្ទាត់ហត្ថលេខា ស្ថានភាពប្រតិបត្តិការត្រូវច្បាស់លាស់ ហើយរាល់ស្ថានភាពរង់ចាំត្រូវការផ្លូវសង្គ្រោះ។ ការផ្សះផ្សាក៏រំលឹកឱ្យយើងធ្វើបច្ចុប្បន្នភាពដោយប្រុងប្រយ័ត្ន និងអាចធ្វើម្តងទៀតបាន ដើម្បីកុំឱ្យការជូនដំណឹងយឺត និងការពិនិត្យតាមកាលកំណត់បង្កជម្លោះគ្នា។ ខ្ញុំបានយកគំនិតនេះទៅប្រើក្នុងការងារ backend ផ្សេងទៀត៖ សន្មតថាព្រឹត្តិការណ៍ពីខាងក្រៅអាចមកយឺត ហើយរចនាផ្លូវសង្គ្រោះទុកជាមុន។' }
      ]
    }
  },
  {
    id: 'binary-portrait',
    title: ['Building a portrait out of 0s and 1s', 'បង្កើតរូបថតពីលេខ ០ និង ១'],
    summary: [
      'How the hero portrait samples a photograph into a grid of binary digits, reveals color under the pointer, and respects reduced-motion settings.',
      'របៀបដែលរូបថត hero បម្លែងរូបថតទៅជាក្រឡាចត្រង្គខ្ទង់គោលពីរ បង្ហាញពណ៌នៅក្រោមចំណុចបង្ហាញ និងគោរពការកំណត់បន្ថយចលនា។'
    ],
    time: ['4 min read', 'អាន ៤ នាទី'],
    body: {
      en: [
        { h: 'Start with a grid, not a filter' },
        { p: 'The portrait is drawn on a canvas, but the photograph is never shown as a normal image in its resting state. The script loads the photo, samples it into a small grid — 46 columns by 58 rows on desktop, and a denser grid on compact screens — and reads one color average per cell.' },
        { p: 'Each cell is checked for transparency and a near-white background. Cells that pass receive a luminance value, a small ordered-dither offset, and a binary digit: 1 for brighter areas, 0 for darker ones.' },
        { code: `sample.width = cols; sample.height = rows;
sampleContext.drawImage(source, f.sx, f.sy, f.sw, f.sh, 0, 0, cols, rows);

const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
const weight = lum * (a / 255);
const dither = (((col % 2) * 2 + (row % 2)) / 4 - 0.375) * 0.12;
const tone = Math.max(0, Math.min(1, weight + dither));

cells.push({
  x: col * cellW + cellW / 2,
  y: row * cellH + cellH / 2,
  col, row,
  base: tone > 0.48 ? '1' : '0',
  tone, dx: 0, dy: 0
});` },
        { h: 'Revealing the photograph' },
        { p: 'The binary grid is the resting state. As the pointer moves over the frame, the script draws a circular mask with a soft edge and reveals the original color photograph inside it. On touch screens, a tap toggles a wider full-photo view, while dragging moves the reveal area.' },
        { p: 'Drawing is tied to visibility. An IntersectionObserver and the document visibility event stop the animation when the portrait leaves the screen or the browser tab is hidden. When the visitor prefers reduced motion, the script skips the one-time preview sweep and stops taking pointer control. Enter or Space on the focusable canvas toggles the full photograph.' },
        { h: 'What I took from it' },
        { p: 'A distinctive visual effect does not need a heavy library. Standard canvas drawing, a few geometry constants, and careful lifecycle handling are enough. Reduced-motion support and pausing off-screen work are part of the feature, not an afterthought.' }
      ],
      km: [
        { h: 'ចាប់ផ្តើមពីក្រឡាចត្រង្គ មិនមែនពី filter' },
        { p: 'រូបថតត្រូវបានគូរលើ canvas ប៉ុន្តែក្នុងស្ថានភាពធម្មតា រូបថតដើមមិនត្រូវបានបង្ហាញជារូបធម្មតាទេ។ script ផ្ទុករូបភាព បន្ទាប់មកយកគំរូទៅជាក្រឡាចត្រង្គតូច — ៤៦ ជួរឈរ គុណ ៥៨ ជួរដេកនៅលើកុំព្យូទ័រ និងក្រឡាចត្រង្គក្រាស់ជាងបន្តិចនៅលើអេក្រង់តូច — ហើយអានពណ៌មធ្យមមួយសម្រាប់ក្រឡានីមួយៗ។' },
        { p: 'ក្រឡានីមួយៗត្រូវបានពិនិត្យភាពស្រអាប់ និងផ្ទៃខាងក្រោយស្ទើរតែស។ ក្រឡាដែលឆ្លងកាត់ទទួលបានតម្លៃពន្លឺ ការផ្លាស់ប្តូរ dither តាមលំដាប់តូច និងខ្ទង់គោលពីរ៖ 1 សម្រាប់តំបន់ភ្លឺជាង និង 0 សម្រាប់តំបន់ងងឹតជាង។' },
        { code: `sample.width = cols; sample.height = rows;
sampleContext.drawImage(source, f.sx, f.sy, f.sw, f.sh, 0, 0, cols, rows);

const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
const weight = lum * (a / 255);
const dither = (((col % 2) * 2 + (row % 2)) / 4 - 0.375) * 0.12;
const tone = Math.max(0, Math.min(1, weight + dither));

cells.push({
  x: col * cellW + cellW / 2,
  y: row * cellH + cellH / 2,
  col, row,
  base: tone > 0.48 ? '1' : '0',
  tone, dx: 0, dy: 0
});` },
        { h: 'ការបង្ហាញរូបថតឡើងវិញ' },
        { p: 'ក្រឡាចត្រង្គគោលពីរជាស្ថានភាពដើម។ ពេលចំណុចបង្ហាញផ្លាស់ទីលើស៊ុម script គូរ mask រាងរង្វង់ដែលមានគែមទន់ ហើយបង្ហាញរូបថតពណ៌ដើមនៅខាងក្នុង។ នៅលើអេក្រង់ប៉ះ ការប៉ះបើក/បិទរូបថតពេញលេញ ខណៈការអូសផ្លាស់ទីតំបន់បង្ហាញ។' },
        { p: 'ការគូរត្រូវបានភ្ជាប់ទៅនឹងភាពមើលឃើញ។ IntersectionObserver និងព្រឹត្តិការណ៍ភាពមើលឃើញរបស់ឯកសារ បញ្ឈប់ចលនាពេលរូបថតចេញពីអេក្រង់ ឬពេលផ្ទាំង browser ត្រូវបានលាក់។ បើអ្នកទស្សនាជ្រើសបន្ថយចលនា script រំលងការបង្ហាញម្តងដែលកើតឡើងពេលរូបថតចូលអេក្រង់ ហើយឈប់ទទួលការគ្រប់គ្រងពីចំណុចបង្ហាញ។ ប៊ូតុងក្តារចុច Enter ឬ Space លើ canvas បើក/បិទរូបថតពេញលេញ។' },
        { h: 'អ្វីដែលខ្ញុំបានរៀន' },
        { p: 'ឥទ្ធិពលរូបភាពដ៏ពិសេសមិនចាំបាច់ប្រើ library ធ្ងន់ៗទេ។ canvas ធម្មតា ថេរធរណីមាត្រមួយចំនួន និងការគ្រប់គ្រងវដ្តជីវិតដោយប្រុងប្រយ័ត្នគឺគ្រប់គ្រាន់។ ការគាំទ្របន្ថយចលនា និងការផ្អាកការងារពេលនៅក្រៅអេក្រង់ គឺជាផ្នែកនៃមុខងារ មិនមែនជាការបន្ថែមក្រោយទេ។' }
      ]
    }
  },
  {
    id: 'bilingual-static-page',
    title: ['Running English and Khmer on one static page', 'ភាសាអង់គ្លេស និងខ្មែរ នៅលើគេហទំព័រស្ថិតស្ថេរតែមួយ'],
    summary: [
      'How this portfolio keeps every label bilingual with a small dictionary and data-i18n attributes, without a framework or build step.',
      'របៀបដែលគេហទំព័រនេះរក្សាស្លាកទាំងអស់ជាពីរភាសា ដោយប្រើ dictionary តូចមួយ និង data-i18n ដោយគ្មាន framework ឬ build step។'
    ],
    time: ['3 min read', 'អាន ៣ នាទី'],
    body: {
      en: [
        { h: 'One dictionary, two languages' },
        { p: 'Every translatable element carries a data-i18n key. A plain object maps each key to an English string and a Khmer string. The active language is stored in localStorage, applied to the html lang attribute before first paint, and re-applied whenever the language button is pressed.' },
        { p: 'Because several sections are generated by JavaScript — the featured showcase, the 23-project archive, case-study dialogs, and these notes — translating text nodes alone is not enough. applyTranslations() updates the static labels and then re-renders those components so generated content switches language too.' },
        { code: `const t = (key) => translations[language][key] || translations.en[key] || key;

function applyTranslations() {
  document.documentElement.lang = language;
  $$('[data-i18n]').forEach((node) => { node.textContent = t(node.dataset.i18n); });
  // ...
  renderFilters();
  renderProjects();
  updateBeyondLabels();
}` },
        { h: 'Typography and wrapping' },
        { p: 'Both font stacks list Noto Sans Khmer after the Latin faces, so Khmer glyphs fall back cleanly. Khmer words are longer than their English equivalents in the same space, so narrow layouts let headings, buttons, and metadata wrap instead of clipping. The language button shows the other language in its own script (ខ្មែរ or EN).' },
        { h: 'What I took from it' },
        { p: 'A flat key-value map makes missing translations obvious, and the English string acts as a fallback when a Khmer key is absent. Keeping the dictionary in the same codebase as the markup also makes it easy to add a new label without touching build tooling.' }
      ],
      km: [
        { h: 'Dictionary តែមួយ សម្រាប់ពីរភាសា' },
        { p: 'ធាតុដែលត្រូវបកប្រែនីមួយៗមាន key data-i18n។ object ធម្មតាមួយភ្ជាប់ key នីមួយៗទៅនឹងអត្ថបទអង់គ្លេស និងអត្ថបទខ្មែរ។ ភាសាបច្ចុប្បន្នរក្សាទុកក្នុង localStorage ត្រូវបានដាក់លើ attribute lang របស់ html មុនការគូរទំព័រដំបូង ហើយអនុវត្តម្តងទៀតរាល់ពេលចុចប៊ូតុងភាសា។' },
        { p: 'ដោយសារផ្នែកជាច្រើនត្រូវបានបង្កើតដោយ JavaScript — គម្រោងលេចធ្លោ បណ្ណសារគម្រោង ២៣ ប្រអប់ករណីសិក្សា និងកំណត់ត្រាទាំងនេះ — ការបកប្រែត្រឹមតែ node អត្ថបទមិនគ្រប់គ្រាន់ទេ។ applyTranslations() ធ្វើបច្ចុប្បន្នភាពស្លាកថេរ បន្ទាប់មកបង្កើតផ្នែកទាំងនោះឡើងវិញ ដើម្បីឱ្យមាតិកាដែលបង្កើតដោយកូដក៏ដូរភាសាដែរ។' },
        { code: `const t = (key) => translations[language][key] || translations.en[key] || key;

function applyTranslations() {
  document.documentElement.lang = language;
  $$('[data-i18n]').forEach((node) => { node.textContent = t(node.dataset.i18n); });
  // ...
  renderFilters();
  renderProjects();
  updateBeyondLabels();
}` },
        { h: 'ពុម្ពអក្សរ និងការបត់បន្ទាត់' },
        { p: 'font stack ទាំងពីរដាក់ Noto Sans Khmer បន្ទាប់ពីពុម្ពអក្សរឡាតាំង ដូច្នេះអក្សរខ្មែរត្រូវបានបង្ហាញយ៉ាងត្រឹមត្រូវ។ ពាក្យខ្មែរវែងជាងអង់គ្លេសក្នុងទំហំតែមួយ ដូច្នេះប្លង់តូចអនុញ្ញាតឱ្យចំណងជើង ប៊ូតុង និងព័ត៌មានបន្ទាប់បន្សំបត់បន្ទាត់ ជំនួសឱ្យការកាត់ចោល។ ប៊ូតុងភាសាបង្ហាញភាសាផ្សេងក្នុងអក្សររបស់វា (ខ្មែរ ឬ EN)។' },
        { h: 'អ្វីដែលខ្ញុំបានរៀន' },
        { p: 'key-value រាបស្មើធ្វើឱ្យការបកប្រែដែលខ្វះឃើញច្បាស់ ហើយអត្ថបទអង់គ្លេសដើរតួជាតម្លៃបម្រុងពេល key ខ្មែរមិនមាន។ ការរក្សា dictionary ក្នុង codebase តែមួយជាមួយ markup ក៏ធ្វើឱ្យការបន្ថែមស្លាកថ្មីងាយស្រួលដោយមិនប៉ះពាល់ build tooling។' }
      ]
    }
  },
  {
    id: 'booking-rules',
    title: ['One booking rule, three layers', 'ច្បាប់កក់តែមួយ លើបីស្រទាប់'],
    summary: [
      'How Angkor Odyssey keeps booking-window rules consistent across the public website, staff dashboard, and NestJS API — and why backups also need restore checks.',
      'របៀបដែល Angkor Odyssey រក្សាច្បាប់អំឡុងពេលកក់ឱ្យស្របគ្នានៅលើគេហទំព័រសាធារណៈ ផ្ទាំងបុគ្គលិក និង NestJS API — និងមូលហេតុដែលការបម្រុងទុកក៏ត្រូវការការសាកល្បងស្ដារដែរ។'
    ],
    time: ['3 min read', 'អាន ៣ នាទី'],
    body: {
      en: [
        { h: 'The problem with UI-only rules' },
        { p: 'A booking window is a date range in which a tour can be requested. The public website collects a date, the staff dashboard configures the window, and the API accepts or rejects the request. If the rule lives only in the form, every new client has to repeat it, and the server cannot guarantee it.' },
        { h: 'Put the decision in the API' },
        { p: 'I implemented the booking-window rule in the NestJS REST API as the final decision point. Both Next.js applications call the same API, so changes staff make in the dashboard affect the data the API reads, and the public availability states reflect the same rule.' },
        { list: [
          'Public Next.js website — shows available dates and collects a booking request.',
          'NestJS REST API — checks the tour’s booking window before accepting a request.',
          'Next.js staff dashboard — lets staff configure tours and windows and review incoming requests.',
          'PostgreSQL through TypeORM — stores tours, translations, itineraries, windows, and requests as related records.'
        ] },
        { h: 'The same idea applies to recovery' },
        { p: 'Release preparation also involved documenting the GitHub Actions workflow to AWS Lightsail with Caddy and systemd, automated backups, and isolated restore checks. A backup only reduces risk when someone has confirmed it can be restored without touching the live database.' },
        { h: 'What I took from it' },
        { p: 'Rules that span several interfaces belong in one layer. Interfaces should reflect the rule, not re-implement it. Recovery follows the same logic: deployment is not finished until a restore has been tested.' }
      ],
      km: [
        { h: 'បញ្ហានៃច្បាប់ដែលមានតែនៅលើ UI' },
        { p: 'អំឡុងពេលកក់គឺជាចន្លោះកាលបរិច្ឆេទដែលអាចស្នើកក់ដំណើរកម្សាន្តបាន។ គេហទំព័រសាធារណៈប្រមូលកាលបរិច្ឆេទ ផ្ទាំងបុគ្គលិកកំណត់អំឡុងពេលនោះ ហើយ API ទទួលយក ឬបដិសេធសំណើ។ បើច្បាប់មានតែក្នុងទម្រង់ រាល់ផ្ទាំងថ្មីត្រូវសរសេរវាម្តងទៀត ហើយម៉ាស៊ីនមេមិនអាចធានាវាបានទេ។' },
        { h: 'ដាក់ការសម្រេចចិត្តនៅក្នុង API' },
        { p: 'ខ្ញុំបានអនុវត្តច្បាប់អំឡុងពេលកក់នៅក្នុង NestJS REST API ជាចំណុចសម្រេចចុងក្រោយ។ កម្មវិធី Next.js ទាំងពីរហៅ API តែមួយ ដូច្នេះការផ្លាស់ប្តូរដែលបុគ្គលិកធ្វើក្នុងផ្ទាំងគ្រប់គ្រងប៉ះពាល់ទិន្នន័យដែល API អាន ហើយស្ថានភាពអាចកក់បានសាធារណៈបង្ហាញច្បាប់ដូចគ្នា។' },
        { list: [
          'គេហទំព័រ Next.js សាធារណៈ — បង្ហាញកាលបរិច្ឆេទអាចកក់បាន និងប្រមូលសំណើកក់។',
          'NestJS REST API — ពិនិត្យអំឡុងពេលកក់របស់ដំណើរកម្សាន្ត មុនពេលទទួលយកសំណើ។',
          'ផ្ទាំងបុគ្គលិក Next.js — អនុញ្ញាតឱ្យបុគ្គលិកកំណត់ដំណើរកម្សាន្ត និងអំឡុងពេលកក់ ព្រមទាំងពិនិត្យសំណើថ្មីៗ។',
          'PostgreSQL តាមរយៈ TypeORM — រក្សាទុកដំណើរកម្សាន្ត ការបកប្រែ កម្មវិធីដំណើរ អំឡុងពេលកក់ និងសំណើជាកំណត់ត្រាពាក់ព័ន្ធ។'
        ] },
        { h: 'គំនិតដូចគ្នាអនុវត្តលើការស្ដារទិន្នន័យ' },
        { p: 'ការរៀបចំចេញផ្សាយក៏រួមមានការកត់ត្រាលំហូរ GitHub Actions ទៅ AWS Lightsail ជាមួយ Caddy និង systemd ការបម្រុងទុកស្វ័យប្រវត្តិ និងការសាកល្បងស្ដារដាច់ដោយឡែក។ ការបម្រុងទុកកាត់បន្ថយហានិភ័យបាន លុះត្រាតែមានការបញ្ជាក់ថាវាអាចស្ដារបានដោយមិនប៉ះពាល់មូលដ្ឋានទិន្នន័យផ្ទាល់។' },
        { h: 'អ្វីដែលខ្ញុំបានរៀន' },
        { p: 'ច្បាប់ដែលពាក់ព័ន្ធនឹងផ្ទាំងជាច្រើនគួរស្ថិតនៅស្រទាប់តែមួយ។ ផ្ទាំងផ្សេងៗគួរបង្ហាញច្បាប់នោះ មិនមែនសរសេរវាឡើងវិញទេ។ ការស្ដារទិន្នន័យក៏ដូចគ្នា៖ ការចេញផ្សាយមិនទាន់បញ្ចប់ទេ រហូតដល់ការស្ដារត្រូវបានសាកល្បង។' }
      ]
    }
  }
];

function escapeNoteHtml(value) {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function renderEngineeringNotes() {
  const host = $('[data-notes]');
  if (!host) return;
  const locale = language === 'km' ? 1 : 0;
  const openIds = new Set($$('details[open]', host).map((item) => item.dataset.noteOpen));
  host.innerHTML = engineeringNotes.map((note, index) => {
    const blocks = note.body[language === 'km' ? 'km' : 'en'].map((block) => {
      if (block.h) return `<h4>${block.h}</h4>`;
      if (block.p) return `<p>${block.p}</p>`;
      if (block.list) return `<ul>${block.list.map((item) => `<li>${item}</li>`).join('')}</ul>`;
      if (block.code) return `<pre class="note-code" tabindex="0"><code>${escapeNoteHtml(block.code)}</code></pre>`;
      return '';
    }).join('');
    return `<article class="note">
      <header class="note-head">
        <span class="note-number" aria-hidden="true">${localNumber(index + 1, 2)}</span>
        <h3 class="note-title">${note.title[locale]}</h3>
        <span class="note-time">${note.time[locale]}</span>
      </header>
      <p class="note-summary">${note.summary[locale]}</p>
      <details class="note-details" data-note-open="${note.id}"${openIds.has(note.id) ? ' open' : ''}>
        <summary><span class="note-open-label">${t('notes.read')}</span><span class="note-close-label">${t('notes.hide')}</span><span class="note-toggle" aria-hidden="true">+</span></summary>
        <div class="note-body">${blocks}</div>
      </details>
    </article>`;
  }).join('');
}