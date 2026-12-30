const beyondLabels = {
  'cv.title': ['Curriculum Vitae', 'ប្រវត្តិរូបសង្ខេប'],
  'cv.download': ['Download CV', 'ទាញយកប្រវត្តិរូបសង្ខេប'],
  'cv.open': ['Open PDF', 'បើកឯកសារ PDF'],
  'cv.zoomIn': ['Zoom in', 'ពង្រីក'],
  'cv.zoomOut': ['Zoom out', 'បង្រួម'],
  'cv.fit': ['Fit to width', 'សមនឹងទទឹង'],
  'cv.page': ['Page', 'ទំព័រ'],
  'cv.imagePage': ['CV page {page}, image without embedded text', 'ទំព័រប្រវត្តិរូបទី {page} ជារូបភាពគ្មានអត្ថបទបង្កប់'],
  'cv.loading': ['Loading CV…', 'កំពុងផ្ទុកប្រវត្តិរូបសង្ខេប…'],
  'cv.error': ['The preview could not be loaded. You can open the original PDF directly.', 'មិនអាចផ្ទុកការមើលជាមុនបានទេ។ អ្នកអាចបើកឯកសារ PDF ដើមដោយផ្ទាល់។'],
  'angkor.live': ['Live', 'ដំណើរការ'],
  'angkor.category': ['Tourism & booking platform', 'វេទិកាទេសចរណ៍ និងការកក់'],
  'angkor.summaryRole': ['I built booking availability rules across the site, API, and staff dashboard and helped prepare the production release.', 'ខ្ញុំបានបង្កើតច្បាប់អំឡុងពេលកក់សម្រាប់គេហទំព័រ API និងផ្ទាំងបុគ្គលិក ហើយបានជួយរៀបចំការដាក់ឱ្យប្រើប្រាស់។'],
  'angkor.visit': ['Visit website', 'ចូលមើលគេហទំព័រ'],
  'angkor.website': ['Website', 'គេហទំព័រ'],
  'angkor.caseStudy': ['Explore case study', 'ស្វែងយល់ពីគម្រោង'],
  'angkor.privateSource': ['Private source', 'កូដឯកជន'],
  'angkor.color': ['Color preview', 'មើលពណ៌ដើម'],
  'angkor.screenshotAlt': ['Angkor Odyssey homepage with an Angkor Wat sunrise and a tour search form.', 'ទំព័រដើម Angkor Odyssey មានរូបថ្ងៃរះនៅអង្គរវត្ត និងទម្រង់ស្វែងរកដំណើរកម្សាន្ត។'],
  'angkor.desktopAlt': ['Public desktop homepage with the tour search form and the beginning of the tour catalog.', 'ទំព័រដើមលើកុំព្យូទ័រ មានទម្រង់ស្វែងរកដំណើរកម្សាន្ត និងផ្នែកដំបូងនៃបញ្ជីដំណើរកម្សាន្ត។'],
  'angkor.mobileAlt': ['Public mobile homepage with a compact navigation bar and a stacked destination and date search form.', 'ទំព័រដើមលើទូរសព្ទ មានរបាររុករកខ្លី និងទម្រង់ស្វែងរកគោលដៅនិងកាលបរិច្ឆេទតម្រៀបបញ្ឈរ។'],
  'angkor.desktop': ['Desktop homepage', 'ទំព័រដើមលើកុំព្យូទ័រ'],
  'angkor.mobile': ['Mobile homepage', 'ទំព័រដើមលើទូរសព្ទ'],
  'details.role': ['My role & contributions', 'តួនាទី និងការរួមចំណែករបស់ខ្ញុំ'],
  'details.problem': ['Business problem', 'បញ្ហាអាជីវកម្ម'],
  'details.stack': ['Stack & tools', 'បច្ចេកវិទ្យា និងឧបករណ៍'],
  'details.challenges': ['Engineering challenges', 'បញ្ហាប្រឈមផ្នែកវិស្វកម្ម'],
  'details.audience': ['Target users', 'អ្នកប្រើប្រាស់គោលដៅ'],
  'details.frontend': ['Frontend implementation', 'ការអនុវត្តផ្នែកខាងមុខ'],
  'details.backend': ['Backend architecture', 'ស្ថាបត្យកម្មផ្នែកខាងក្រោយ'],
  'details.database': ['Database design', 'ការរចនាមូលដ្ឋានទិន្នន័យ'],
  'details.workflow': ['Booking workflow', 'លំហូរការកក់'],
  'details.ordering': ['Customer ordering workflow', 'លំហូរការកុម្ម៉ង់របស់អតិថិជន'],
  'details.merchant': ['Merchant management', 'ការគ្រប់គ្រងសម្រាប់អាជីវករ'],
  'details.payments': ['Payment integration', 'ការភ្ជាប់ការទូទាត់'],
  'details.paymentFlow': ['Payment workflow (conceptual)', 'លំហូរការទូទាត់ (តាមគំនិត)'],
  'details.solution': ['Solutions', 'ដំណោះស្រាយ'],
  'details.deployment': ['Deployment and infrastructure', 'ការដាក់ឱ្យប្រើប្រាស់ និងហេដ្ឋារចនាសម្ព័ន្ធ'],
  'details.lessons': ['Lessons learned', 'មេរៀនដែលទទួលបាន'],
  'details.screenshots': ['Public website screenshots', 'រូបថតអេក្រង់គេហទំព័រសាធារណៈ'],
  'mobile.featured': ['Featured projects', 'គម្រោងលេចធ្លោ'],
  'mobile.previous': ['← Previous', '← មុន'],
  'mobile.next': ['Next →', 'បន្ទាប់ →'],
  'mobile.slide': ['Show featured project {number}', 'បង្ហាញគម្រោងលេចធ្លោទី {number}'],
  'mobile.walkthrough': ['Interactive walkthrough', 'ការបង្ហាញលំហូរអន្តរកម្ម'],
  'mobile.projectDetails': ['Project details', 'ព័ត៌មានលម្អិតគម្រោង'],
  'mobile.noStack': ['No stack listed', 'មិនមានបញ្ជីបច្ចេកវិទ្យា'],
  'beyond.specialty': ['Davin Vatanak · Fifth-year engineering student at ITC', 'Davin Vatanak · និស្សិតវិស្វកម្មឆ្នាំទី៥ នៅ ITC'],
  'beyond.tagline': ['Behind every 0 and 1 is a human.', 'នៅពីក្រោយលេខ ០ និង ១ នីមួយៗ មានមនុស្សម្នាក់។'],
  'beyond.stack': ['Stack', 'បច្ចេកវិទ្យា'],
  'beyond.journey': ['My journey', 'ដំណើររបស់ខ្ញុំ'],
  'beyond.journeyNote': ['Graphic design taught me to make information clear. Restaurant service taught me to listen under pressure. I bring both to engineering: practical problem solving, steady teamwork, and a habit of learning by shipping.', 'ការរចនាក្រាហ្វិកបង្រៀនខ្ញុំឱ្យបង្ហាញព័ត៌មានឱ្យច្បាស់។ ការងារសេវាកម្មភោជនីយដ្ឋានបង្រៀនខ្ញុំឱ្យស្តាប់អ្នកដទៃនៅពេលមមាញឹក។ ខ្ញុំយកបទពិសោធន៍ទាំងពីរមកប្រើក្នុងការងារវិស្វកម្ម៖ ដោះស្រាយបញ្ហាជាក់ស្តែង ធ្វើការជាក្រុមដោយស្ថិរភាព និងរៀនតាមការបង្កើតជាក់ស្តែង។'],
  'beyond.itc': ['Started at ITC', 'ចាប់ផ្តើមសិក្សានៅ ITC'],
  'beyond.itcCopy': ['Began a B.E. in Information and Communication Engineering.', 'ចាប់ផ្តើមសិក្សាបរិញ្ញាបត្រវិស្វកម្មព័ត៌មាន និងទំនាក់ទំនង។'],
  'beyond.design': ['Graphic design and service', 'ការរចនាក្រាហ្វិក និងសេវាកម្ម'],
  'beyond.designCopy': ['Designed promotional materials and served restaurant customers, learning to communicate clearly and work fast under pressure.', 'រចនាសម្ភារៈផ្សព្វផ្សាយ និងបម្រើអតិថិជនភោជនីយដ្ឋាន ដោយរៀនទំនាក់ទំនងឱ្យច្បាស់លាស់ និងធ្វើការរហ័សនៅពេលមមាញឹក។'],
  'beyond.engineering': ['Engineering projects', 'គម្រោងវិស្វកម្ម'],
  'beyond.engineeringCopy': ['Contributed to full-stack ordering, storefront, and tour booking workflows, including Angkor Odyssey.', 'រួមចំណែកលើលំហូរការងារកុម្ម៉ង់ម្ហូប ហាងអនឡាញ និងការកក់ដំណើរកម្សាន្ត រួមទាំង Angkor Odyssey។'],
  'beyond.now': ['Now', 'ឥឡូវនេះ'],
  'beyond.graduation': ['Expected graduation', 'រំពឹងថានឹងបញ្ចប់ការសិក្សា'],
  'beyond.graduationCopy': ['B.E. Information and Communication Engineering, expected 2027.', 'បរិញ្ញាបត្រវិស្វកម្មព័ត៌មាន និងទំនាក់ទំនង រំពឹងបញ្ចប់ឆ្នាំ ២០២៧។'],
  'beyond.contact': ['Let’s build something together.', 'មកបង្កើតអ្វីមួយជាមួយគ្នា។'],
  'beyond.copy': ['Copy email', 'ចម្លងអ៊ីមែល'],
  'beyond.cambodia': ['Cambodia', 'កម្ពុជា'],
  'beyond.palette': ['Search or jump to', 'ស្វែងរក ឬចូលទៅកាន់ផ្នែក'],
  'beyond.noCommands': ['No matching commands.', 'រកមិនឃើញពាក្យបញ្ជាដែលត្រូវគ្នា។'],
  'beyond.github': ['Open GitHub', 'បើក GitHub'],
  'beyond.language': ['Switch language', 'ប្ដូរភាសា'],
  'beyond.theme': ['Toggle theme', 'ប្ដូររូបរាង'],
  'beyond.work': ['View work', 'មើលគម្រោង'],
  'beyond.oneUse': ['Used in {count} project', 'ប្រើក្នុង {count} គម្រោង'],
  'beyond.useCount': ['Used in {count} projects', 'ប្រើក្នុង {count} គម្រោង'],
  'beyond.noUse': ['No project in the archive lists this technology.', 'គ្មានគម្រោងក្នុងបណ្ណសាររាយបច្ចេកវិទ្យានេះ។'],
  'beyond.clearTechnology': ['Clear technology filter', 'លុបតម្រងបច្ចេកវិទ្យា'],
  'showcase.demo': ['Illustrative demo', 'គំរូបង្ហាញ'],
  'showcase.preview': ['Workflow', 'លំហូរការងារ'],
  'showcase.architecture': ['Architecture', 'ស្ថាបត្យកម្មប្រព័ន្ធ'],
  'showcase.views': ['Showcase views', 'ទិដ្ឋភាពគំរូបង្ហាញ'],
  'showcase.steps': ['Workflow steps', 'ជំហានលំហូរការងារ'],
  'showcase.explore': ['Explore project', 'ស្វែងយល់ពីគម្រោង'],
  'nav.experience': ['Experience', 'បទពិសោធន៍'],
  'nav.notes': ['Notes', 'កំណត់ត្រា'],
  'kind.team': ['Team project', 'គម្រោងក្រុម'],
  'kind.teamLive': ['Team project · Live product', 'គម្រោងក្រុម · ផលិតផលដំណើរការ'],
  'kind.private': ['Private project', 'គម្រោងឯកជន'],
  'kind.internship': ['Internship project', 'គម្រោងកម្មសិក្សា'],
  'saat.category': ['Restaurant Ordering & KHQR Payments', 'ការកុម្ម៉ង់ម្ហូបក្នុងភោជនីយដ្ឋាន និងការទូទាត់ KHQR'],
  'saat.summary': ['A QR-based restaurant ordering platform that lets diners browse menus, customise orders and pay without creating an account.', 'វេទិកាកុម្ម៉ង់ម្ហូបតាមគណនី QR ដែលអនុញ្ញាតឱ្យអតិថិជនមើលម៉ឺនុយ ជ្រើសរើសការកុម្ម៉ង់ និងទូទាត់ដោយមិនចាំបាច់បង្កើតគណនី។'],
  'saat.contributions': ['I built guest checkout, developed menu-management APIs and integrated SaatMoney for KHQR payments, including delayed payment reconciliation.', 'ខ្ញុំបានបង្កើតមុខងារបញ្ជាទិញជាភ្ញៀវ អភិវឌ្ឍ API គ្រប់គ្រងម៉ឺនុយ និងភ្ជាប់ SaatMoney សម្រាប់ការទូទាត់តាម KHQR រួមទាំងការផ្សះផ្សាការទូទាត់នៅពេលការបញ្ជាក់យឺត។'],
  'saat.roleLabel': ['Role', 'តួនាទី'],
  'saat.roleValue': ['Full-Stack Developer Intern', 'កម្មសិក្សាការងារ Full-Stack Developer'],
  'saat.orgLabel': ['Organization', 'អង្គការ'],
  'saat.teamLabel': ['Team', 'ក្រុម'],
  'saat.teamValue': ['3 developers', 'អ្នកអភិវឌ្ឍន៍ ៣ នាក់'],
  'saat.periodLabel': ['Period', 'អំឡុងពេល'],
  'saat.periodValue': ['Jul – Oct 2026', 'កក្កដា – តុលា ២០២៦'],
  'saat.flowConcept': ['Conceptual workflow', 'លំហូរការងារតាមគំនិត'],
  'saat.flowTitle': ['How a Saat Menu payment moves through the system', 'របៀបដែលការទូទាត់ Saat Menu ឆ្លងកាត់ប្រព័ន្ធ'],
  'saat.flowMain': ['Main payment flow', 'លំហូរទូទាត់សំខាន់'],
  'saat.flowDelayed': ['Delayed confirmation path', 'ផ្លូវបញ្ជាក់នៅពេលយឺត'],
  'saat.flowNote': ['Conceptual workflow based on the documented implementation. Private endpoints, internal configuration and provider credentials are intentionally omitted.', 'លំហូរការងារតាមគំនិតផ្អែកលើការអនុវត្តដែលបានកត់ត្រា។ ច្រកឯកជន ការកំណត់ខាងក្នុង និងព័ត៌មានសម្ងាត់របស់អ្នកផ្តល់សេវាត្រូវបានលុបចោលដោយចេតនា។'],
  'saat.flowText': ['Read text version of the payment workflow', 'អានអត្ថបទលំហូរការទូទាត់'],
  'details.context': ['Project context', 'បរិបទគម្រោង'],
  'details.collaboration': ['Team & collaboration', 'ក្រុម និងការសហការ'],
  'details.architecture': ['System architecture', 'ស្ថាបត្យកម្មប្រព័ន្ធ'],
  'details.decisions': ['Technical decisions', 'ការសម្រេចចិត្តបច្ចេកទេស'],
  'details.testing': ['Testing strategy', 'យុទ្ធសាស្ត្រធ្វើតេស្ត'],
  'details.results': ['Results', 'លទ្ធផល'],
  'details.problemsolving': ['Engineering challenges & solutions', 'បញ្ហាប្រឈម និងដំណោះស្រាយ'],
  'details.challenge': ['Challenge', 'បញ្ហាប្រឈម'],
  'details.why': ['Why it mattered', 'ហេតុអ្វីសំខាន់'],
  'details.constraints': ['Constraints', 'កំណត់'],
  'details.approach': ['Approach', 'វិធីសាស្ត្រ'],
  'details.implementation': ['Implementation', 'ការអនុវត្ត'],
  'details.outcome': ['Outcome', 'លទ្ធផល'],
  'details.projectType': ['Project type', 'ប្រភេទគម្រោង'],
  'details.status': ['Status', 'ស្ថានភាព'],
  'details.openImage': ['Open larger image', 'បើករូបភាពធំ'],
  'details.closeImage': ['Close image viewer', 'បិទកម្មវិធីមើលរូបភាព'],
  'details.previousImage': ['Previous image', 'រូបភាពមុន'],
  'details.nextImage': ['Next image', 'រូបភាពបន្ទាប់'],
  'notes.title': ['Engineering notes', 'កំណត់ត្រាវិស្វកម្ម'],
  'notes.note': ['Short write-ups on how this site and its projects are engineered.', 'ការសរសេរខ្លីៗអំពីរបៀបដែលគេហទំព័រនេះ និងគម្រោងរបស់វាត្រូវបានបង្កើត។'],
  'notes.read': ['Read note', 'អានកំណត់ត្រា'],
  'notes.hide': ['Hide note', 'បិទកំណត់ត្រា'],
  'experience.title': ['Experience & education', 'បទពិសោធន៍ និងការសិក្សា'],
  'experience.note': ['Where I have worked, studied, and contributed to software.', 'កន្លែងដែលខ្ញុំបានធ្វើការ សិក្សា និងរួមចំណែកលើកម្មវិធី។'],
  'experience.groupWork': ['Work experience', 'បទពិសោធន៍ការងារ'],
  'experience.dateRange': ['2025 – 2026', '២០២៥ – ២០២៦'],
  'experience.typeEmployment': ['Employment', 'ការងារ'],
  'experience.designerRole': ['Graphic Designer', 'អ្នករចនាក្រាហ្វិក'],
  'experience.intern': ['Internship', 'កម្មសិក្សា'],
  'experience.saatDates': ['1 July – 1 October 2026', '១ កក្កដា – ១ តុលា ២០២៦'],
  'experience.saatRole': ['Full-Stack Developer Intern', 'អ្នកអភិវឌ្ឍន៍ Full-Stack ហាត់ការ'],
  'experience.saatBullet1': ['Collaborated with two developers on Saat Menu.', 'សហការជាមួយអ្នកអភិវឌ្ឍន៍ពីរនាក់ទៀតលើ Saat Menu។'],
  'experience.saatBullet2': ['Built React guest checkout and ordering features.', 'បង្កើតមុខងារបញ្ជាទិញជាភ្ញៀវ និងលំហូរការកុម្ម៉ង់ដោយ React។'],
  'experience.saatBullet3': ['Developed NestJS APIs and merchant management tools.', 'អភិវឌ្ឍ NestJS API និងឧបករណ៍គ្រប់គ្រងសម្រាប់អាជីវករ។'],
  'experience.saatBullet4': ['Integrated SaatMoney and KHQR payments.', 'ភ្ជាប់ SaatMoney និងការទូទាត់ KHQR។'],
  'experience.saatBullet5': ['Implemented payment reconciliation for delayed confirmations.', 'អនុវត្តការផ្សះផ្សាការទូទាត់នៅពេលការបញ្ជាក់មកយឺត។'],
  'experience.exploreSaat': ['Explore Saat Menu', 'ស្វែងយល់ពី Saat Menu'],
  'experience.designerOrg': ['Chrong Baitong Restaurant', 'ភោជនីយដ្ឋាន Chrong Baitong'],
  'experience.designerCopy': ['Designed promotional materials, including posters, menus, and dashboards, managing multiple design tasks under tight deadlines.', 'រចនាសម្ភារៈផ្សព្វផ្សាយ រួមទាំងផ្ទាំងផ្សាយ ម៉ឺនុយ និងផ្ទាំងព័ត៌មាន ដោយគ្រប់គ្រងការងាររចនាច្រើនក្នុងពេលកំណត់ខ្លី។'],
  'experience.designerBridge': ['Brings visual hierarchy and attention to detail to frontend work.', 'នាំយកការរៀបចំឋានានុក្រមរូបភាព និងការយកចិត្តទុកដាក់លម្អិតមកកាន់ការងារ frontend។'],
  'experience.serviceRole': ['Restaurant Service Staff', 'បុគ្គលិកសេវាកម្មភោជនីយដ្ឋាន'],
  'experience.serviceCopy': ['Handled customer transactions and POS payment processing, and coordinated with the team during peak hours.', 'គ្រប់គ្រងប្រតិបត្តិការអតិថិជន និងការទូទាត់តាម POS ព្រមទាំងសម្របសម្រួលជាមួយក្រុមក្នុងម៉ោងមមាញឹក។'],
  'experience.serviceBridge': ['Practice communicating clearly and staying composed with customers under pressure.', 'អនុវត្តការទំនាក់ទំនងឱ្យច្បាស់ និងរក្សាភាពស្ងប់ស្ងាត់ជាមួយអតិថិជននៅពេលមមាញឹក។'],
  'experience.groupProjects': ['Engineering & collaborative projects', 'គម្រោងវិស្វកម្ម និងគម្រោងរួម'],
  'experience.cvNote': ['Additional engineering projects.', 'គម្រោងវិស្វកម្មបន្ថែម។'],
  'experience.angkorType': ['Team project · Live product', 'គម្រោងក្រុម · ផលិតផលដំណើរការ'],
  'experience.angkorRole': ['Full-stack contributor', 'អ្នករួមចំណែក Full-stack'],
  'experience.angkorCopy': ['Implemented booking-window rules across the public site, API, and staff dashboard. Worked on private-tour rates, bilingual draft import, and release preparation including backups and restore checks.', 'អនុវត្តច្បាប់អំឡុងពេលកក់នៅលើគេហទំព័រសាធារណៈ API និងផ្ទាំងបុគ្គលិក។ ធ្វើការលើតម្លៃដំណើរកម្សាន្តឯកជន ការនាំចូលសេចក្តីព្រាងពីរភាសា និងការរៀបចំចេញផ្សាយ រួមទាំងការបម្រុងទុក និងការសាកល្បងស្ដារ។'],
  'experience.typeAcademic': ['Academic team project', 'គម្រោងក្រុមសិក្សា'],
  'experience.researchTitle': ['Research Conference & Session Management System', 'ប្រព័ន្ធគ្រប់គ្រងសន្និសីទស្រាវជ្រាវ និងវគ្គប្រជុំ'],
  'experience.researchCopy': ['Built session management with CRUD operations, scheduling, and an admin dashboard. Added role-based chair assignment and validation, using Thymeleaf for server-rendered views.', 'បង្កើតមុខងារគ្រប់គ្រងវគ្គ រួមទាំង CRUD ការកំណត់ពេលវេលា និងផ្ទាំងគ្រប់គ្រង។ បន្ថែមការចាត់តាំង និងផ្ទៀងផ្ទាត់ប្រធានវគ្គតាមតួនាទី ដោយប្រើ Thymeleaf សម្រាប់ទិដ្ឋភាពដែលបង្កើតនៅម៉ាស៊ីនមេ។'],
  'experience.typeCollaborative': ['Collaborative project', 'គម្រោងរួម'],
  'experience.readingTitle': ['Khmer Digital Reading Community', 'សហគមន៍អានសៀវភៅឌីជីថលខ្មែរ'],
  'experience.readingCopy': ['Built book exchange, books, exchange, and chat features with Vue.js and NestJS. Added comments, likes, and reviews, plus APIs for pagination and sorting, and collaborated through a Git workflow.', 'បង្កើតមុខងារផ្លាស់ប្តូរសៀវភៅ សៀវភៅ ការផ្លាស់ប្តូរ និងការជជែកដោយ Vue.js និង NestJS។ បន្ថែមមតិ ការចូលចិត្ត និងការវាយតម្លៃ ព្រមទាំង API សម្រាប់បែងចែកទំព័រ និងតម្រៀប ហើយសហការតាមលំហូរការងារ Git។'],
  'experience.typeProject': ['Project', 'គម្រោង'],
  'experience.localcamTitle': ['LocalCam E-Commerce Platform', 'វេទិកាពាណិជ្ជកម្មអនឡាញ LocalCam'],
  'experience.localcamCopy': ['Built frontend features with Vue.js, including product browsing, a responsive interface, and dynamic data rendering, and worked on authentication and database integration with Supabase.', 'បង្កើតមុខងារ frontend ដោយ Vue.js រួមទាំងការមើលផលិតផល ផ្ទាំងដែលសម្របតាមអេក្រង់ និងការបង្ហាញទិន្នន័យដើម ព្រមទាំងការផ្ទៀងផ្ទាត់អ្នកប្រើ និងការភ្ជាប់មូលដ្ឋានទិន្នន័យជាមួយ Supabase។'],
  'experience.availableNow': ['Available for internship', 'អាចចូលរួមកម្មសិក្សាបាន'],
  'experience.seekingLabel': ['Seeking', 'កំពុងស្វែងរក'],
  'experience.seekingValue': ['{seeking}', '{seeking}'],
  'experience.startLabel': ['Start date', 'កាលបរិច្ឆេទចាប់ផ្តើម'],
  'experience.startValue': ['{start}', '{start}'],
  'experience.durationLabel': ['Duration', 'រយៈពេល'],
  'experience.durationValue': ['{duration}', '{duration}'],
  'experience.locationLabel': ['Location', 'ទីតាំង'],
  'experience.locationValue': ['{location}', '{location}'],
  'experience.workModeLabel': ['Work mode', 'របៀបធ្វើការ'],
  'experience.workModeValue': ['{workMode}', '{workMode}'],
  'experience.graduationLabel': ['Graduation', 'ការបញ្ចប់ការសិក្សា'],
  'experience.graduationValue': ['{graduation}', '{graduation}'],
  'experience.languagesLabel': ['Languages', 'ភាសា'],
  'experience.languagesValue': ['Khmer (native), English', 'ខ្មែរ (ភាសាកំណើត), អង់គ្លេស'],
  'experience.education': ['Education', 'ការសិក្សា'],
  'experience.eduSchool': ['Institute of Technology of Cambodia (ITC)', 'វិទ្យាស្ថានបច្ចេកវិទ្យាកម្ពុជា (ITC)'],
  'experience.eduDates': ['2022 – present · Year 5', '២០២២ – បច្ចុប្បន្ន · ឆ្នាំទី៥']
};

function installBeyondLabels() {
  for (const [key, [english, khmer]] of Object.entries(beyondLabels)) {
    translations.en[key] = english;
    translations.km[key] = khmer;
  }
}

let selectedTechnology = '';

function projectUses(project, slug) {
  if (slug === 'yolo' && project.id === 'night-vision') return false;
  return [...project.stack, ...(project.detailStack ?? [])].some((name) => getTechnology(name).slug === slug);
}

function renderTechnologyEvidence() {
  const evidence = $('[data-tech-evidence]');
  if (!evidence) return;
  evidence.hidden = !selectedTechnology;
  if (!selectedTechnology) return;
  const technology = getTechnology(selectedTechnology);
  const count = projects.filter((project) => projectUses(project, technology.slug)).length;
  const message = count ? t(count === 1 ? 'beyond.oneUse' : 'beyond.useCount').replace('{count}', localNumber(count)) : t('beyond.noUse');
  evidence.innerHTML = `<div><strong>${technology.name}</strong><span>${message}</span></div>${count ? `<a href="#project-archive" data-tech-work="${technology.slug}">${t('beyond.work')} ↗</a>` : ''}`;
}

function filterByTechnology(slug) {
  archiveTechnology = slug;
  currentPage = 1;
  activeFilter = 'all';
  $('[data-search]').value = '';
  renderFilters();
  renderProjects(true);
  saveArchiveState(true, 'project-archive');
  scrollToProjects();
}

function updateBeyondLabels() {
  const dark = document.documentElement.dataset.theme === 'dark';
  const theme = $('[data-dock-theme]');
  theme.textContent = dark ? '1' : '0';
  $('[data-header-theme-bit]').textContent = theme.textContent;
  theme.setAttribute('aria-pressed', String(dark));
  theme.setAttribute('aria-label', t('beyond.theme'));
  const locale = $('[data-dock-language]');
  locale.textContent = language === 'en' ? 'ខ្មែរ' : 'EN';
  locale.setAttribute('lang', language === 'en' ? 'km' : 'en');
  locale.setAttribute('aria-label', t('beyond.language'));
  $('[data-open-palette]').setAttribute('aria-label', t('beyond.palette'));
  renderTechnologyEvidence();
  if (typeof renderEngineeringNotes === 'function') renderEngineeringNotes();
}

function setupCommandPalette() {
  const dialog = $('[data-command-palette]');
  const search = $('[data-command-search]');
  const list = $('[data-command-list]');
  const actions = [
    { key: 'beyond.work', run: () => { location.hash = 'work'; } },
    { key: 'about.cv', run: () => $('.hero-actions [data-view-cv]').click() },
    { key: 'beyond.copy', run: () => $('[data-copy-email]').click() },
    { key: 'beyond.github', run: () => $('.contact-links a[href*="github.com"]').click() },
    { key: 'beyond.language', run: () => $('[data-language]').click() },
    { key: 'beyond.theme', run: () => $('[data-theme-toggle]').click() }
  ];
  let selected = 0;

  function refreshCommands() {
    const query = search.value.trim().toLowerCase();
    const match = actions.map(({ key }, index) => ({ index, label: t(key) }))
      .filter(({ label }) => label.toLowerCase().includes(query));
    selected = Math.max(0, Math.min(selected, match.length - 1));
    list.innerHTML = match.map(({ index, label }, row) =>
      `<li><button type="button" data-command="${index}"${row === selected ? ' class="is-selected"' : ''}><span aria-hidden="true">0${index + 1}</span>${label}</button></li>`).join('');
    $('[data-command-empty]').hidden = match.length > 0;
  }

  function openPalette() {
    if (dialog.open) { dialog.close(); return; }
    if (document.querySelector('dialog[open]')) return;
    search.value = '';
    selected = 0;
    refreshCommands();
    dialog.showModal();
  }

  $('[data-open-palette]').addEventListener('click', openPalette);
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  addEventListener('keydown', (event) => {
    if (!(event.ctrlKey || event.metaKey) || event.altKey || event.key.toLowerCase() !== 'k') return;
    event.preventDefault();
    openPalette();
  });
  search.addEventListener('input', () => { selected = 0; refreshCommands(); });
  search.addEventListener('keydown', (event) => {
    const matches = $$('[data-command]', list);
    if (!matches.length) return;
    if (event.key === 'Enter') {
      event.preventDefault();
      matches[selected].click();
    } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      selected = (selected + (event.key === 'ArrowDown' ? 1 : matches.length - 1)) % matches.length;
      refreshCommands();
      $('[data-command].is-selected', list)?.scrollIntoView({ block: 'nearest' });
    }
  });
  list.addEventListener('click', (event) => {
    const command = event.target.closest('[data-command]');
    if (!command) return;
    dialog.close();
    actions[Number(command.dataset.command)].run();
  });
}

function setupBeyond() {
  setupCommandPalette();
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const dock = $('[data-dock]');
  const dockLinks = $$('a[href^="#"]', dock);
  const sections = $$('main > section[id]');
  const hero = $('#top');
  const clocks = $$('[data-cambodia-clock]');
  let queued = false;
  let lastSection = '';
  let lastScrollY = Math.max(0, scrollY);
  let scrollDirection = 0;
  let scrollDistance = 0;
  let dockDismissed = false;
  const sectionNumbers = new Map($$('.section-index').map((element) => [element, element.textContent]));
  let decodeTimer = 0;
  let decodingIndex = null;

  function updateScroll() {
    queued = false;
    const depth = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    const y = Math.max(0, Math.min(depth, scrollY));
    dock.style.setProperty('--reading-progress', `${Math.max(0, Math.min(100, y / depth * 100))}%`);
    const aboveHero = hero.getBoundingClientRect().bottom < innerHeight * .28;
    const delta = y - lastScrollY;
    if (Math.abs(delta) > 2) {
      const direction = delta > 0 ? 1 : -1;
      if (direction !== scrollDirection) {
        scrollDirection = direction;
        scrollDistance = 0;
      }
      scrollDistance += Math.abs(delta);
      if (direction === 1 && aboveHero && scrollDistance > 24) dockDismissed = true;
      if (direction === -1 && scrollDistance > 12) dockDismissed = false;
      lastScrollY = y;
    }
    const focusInside = dock.contains(document.activeElement) && document.activeElement.matches(':focus-visible');
    if (focusInside) dockDismissed = false;
    if (!aboveHero) {
      dock.hidden = true;
      dock.classList.remove('is-tucked');
      dockDismissed = false;
      lastScrollY = y;
    } else {
      dock.hidden = false;
      dock.classList.toggle('is-tucked', dockDismissed && !focusInside);
    }

    const current = sections.reduce((active, section) =>
      section.getBoundingClientRect().top < innerHeight * .42 ? section.id : active, 'top');
    if (current !== lastSection) {
      for (const link of dockLinks) {
        if (link.hash === `#${current}`) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      }
      const section = document.getElementById(current);
      const index = $('.section-index', section);
      if (index && !motion.matches) {
        index.animate([{ opacity: .35, letterSpacing: '.32em' }, { opacity: 1 }], { duration: 260 });
        clearTimeout(decodeTimer);
        if (decodingIndex) decodingIndex.textContent = sectionNumbers.get(decodingIndex);
        decodingIndex = index;
        index.textContent = '01 / 10';
        decodeTimer = setTimeout(() => { index.textContent = sectionNumbers.get(index); decodingIndex = null; }, 120);
      }
      lastSection = current;
    }
  }

  function scheduleScroll() {
    if (!queued) { queued = true; requestAnimationFrame(updateScroll); }
  }

  const clockFormat = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Phnom_Penh', hour: '2-digit', minute: '2-digit' });
  const updateClock = () => { const text = clockFormat.format(new Date()); for (const clock of clocks) clock.textContent = text; };
  updateClock();
  setInterval(updateClock, 15000);
  addEventListener('scroll', scheduleScroll, { passive: true });
  addEventListener('resize', scheduleScroll);
  dock.addEventListener('focusin', () => {
    dockDismissed = false;
    if (!dock.hidden) dock.classList.remove('is-tucked');
  });
  dock.addEventListener('focusout', scheduleScroll);
  new ResizeObserver(scheduleScroll).observe(document.body);
  scheduleScroll();

  $('[data-dock-theme]').addEventListener('click', () => $('[data-theme-toggle]').click());
  $('[data-dock-language]').addEventListener('click', () => $('[data-language]').click());
  $('[data-skills]').addEventListener('click', (event) => {
    const link = event.target.closest('[data-tech-work]');
    if (link) {
      event.preventDefault();
      filterByTechnology(link.dataset.techWork);
    }
  });
  $('[data-skills]').addEventListener('skillsselection', (event) => {
    selectedTechnology = event.detail;
    renderTechnologyEvidence();
  });
  $('[data-clear-tech]').addEventListener('click', () => {
    archiveTechnology = '';
    currentPage = 1;
    renderProjects();
    saveArchiveState(true);
    scrollToProjects();
  });
}
