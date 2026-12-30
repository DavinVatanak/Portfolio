/**
 * @typedef {{ overview: string, problem?: string, features?: string[], role?: string, challenges?: string, audience?: string, frontend?: string, backend?: string, database?: string, workflow?: string, deployment?: string, lessons?: string }} ProjectDetails
 * @typedef {{
 *   id?: string, name: string, title: string, titleKm?: string, category: string, visibility: string,
 *   stack: string[], detailStack?: string[], description: { en: string, km: string },
 *   featured?: boolean, locked?: boolean, url?: string, website?: string, deployment?: string, details?: { en: ProjectDetails, km: ProjectDetails }
 * }} PortfolioProject
 */

/** @type {PortfolioProject[]} */
const projects = [
  ...privateProjects,
  {
    name: 'I4-ecommerce2025',
    title: 'Local e-commerce interface',
    category: 'frontend',
    featured: true,
    visibility: 'public',
    stack: ['Vue', 'TypeScript', 'CSS', 'HTML'],
    detailStack: ['Vite', 'Vue Router', 'Pinia', 'Vitest', 'Playwright', 'ESLint', 'Prettier'],
    description: {
      en: 'A Vue 3 and Vite e-commerce starter with routing, shared state management, and a test setup for unit and browser checks.',
      km: 'គម្រោងចាប់ផ្តើម e-commerce ដែលប្រើ Vue 3 និង Vite ជាមួយ routing ការគ្រប់គ្រង state រួម និងការរៀបចំតេស្តសម្រាប់ unit និង browser។'
    },
    url: 'https://github.com/DavinVatanak/I4-ecommerce2025'
  },
  {
    name: 'I42026-springboot-id-card-management',
    title: 'ID card management',
    category: 'backend',
    featured: true,
    visibility: 'public',
    stack: ['Java', 'Spring Boot', 'MySQL', 'Thymeleaf'],
    detailStack: ['Spring Security', 'JPA', 'Hibernate', 'MapStruct'],
    description: {
      en: 'A Spring Boot application for managing ID card profiles, with photo upload, QR and barcode generation and verification, and single or batch PDF export.',
      km: 'កម្មវិធី Spring Boot សម្រាប់គ្រប់គ្រងព័ត៌មានប័ណ្ណសម្គាល់ខ្លួន មានការបង្ហោះរូបថត ការបង្កើត និងផ្ទៀងផ្ទាត់ QR/barcode ព្រមទាំងការនាំចេញ PDF មួយៗ ឬជាក្រុម។'
    },
    url: 'https://github.com/DavinVatanak/I42026-springboot-id-card-management'
  },
  {
    name: 'i4tp01-2026',
    title: 'i4tp01 web project',
    category: 'full-stack',
    visibility: 'public',
    stack: ['Laravel 12', 'PHP', 'Inertia Vue', 'Tailwind CSS'],
    detailStack: ['Fortify', 'Vite', 'Pest', 'PHPUnit'],
    description: {
      en: 'A Laravel 12 web application with Inertia Vue, Tailwind CSS, and Fortify authentication for login and registration, set up for development and testing with Vite and Pest/PHPUnit.',
      km: 'កម្មវិធីវេប Laravel 12 ដែលប្រើ Inertia Vue, Tailwind CSS និង Fortify សម្រាប់ login និង registration ព្រមទាំងការរៀបចំ Vite និង Pest/PHPUnit សម្រាប់អភិវឌ្ឍន៍ និងតេស្ត។'
    },
    url: 'https://github.com/DavinVatanak/i4tp01-2026'
  },
  {
    name: 'i3-typing-master',
    title: 'Typing Master',
    category: 'frontend',
    featured: true,
    visibility: 'public',
    stack: ['HTML', 'CSS', 'JavaScript'],
    description: {
      en: 'A browser-based typing practice app for taking typing tests, tracking progress and result history, and managing user accounts.',
      km: 'កម្មវិធីហាត់វាយអក្សរក្នុង browser សម្រាប់ធ្វើតេស្តវាយអក្សរ តាមដានវឌ្ឍនភាព និងប្រវត្តិលទ្ធផល ព្រមទាំងគ្រប់គ្រងគណនីអ្នកប្រើ។'
    },
    url: 'https://github.com/DavinVatanak/i3-typing-master'
  },
  {
    name: 'nest-js-todo',
    title: 'NestJS todo API',
    category: 'backend',
    visibility: 'public',
    stack: ['NestJS', 'TypeScript', 'TypeORM', 'SQLite'],
    detailStack: ['Node.js'],
    description: {
      en: 'A NestJS 11 REST API for managing users and tasks, backed by SQLite through TypeORM, with request validation and a sample /hello route.',
      km: 'API REST NestJS 11 សម្រាប់គ្រប់គ្រងអ្នកប្រើ និងការងារ ដោយប្រើ SQLite តាម TypeORM មានការផ្ទៀងផ្ទាត់សំណើ និង route /hello ជាឧទាហរណ៍។'
    },
    url: 'https://github.com/DavinVatanak/nest-js-todo'
  },
  {
    name: 'Banking_system',
    title: 'Banking system',
    category: 'backend',
    visibility: 'public',
    stack: ['Python', 'XML-RPC', 'Tkinter'],
    description: {
      en: 'A Python desktop banking exercise with a Tkinter client and XML-RPC server for checking balances, depositing funds, and transferring money between in-memory accounts.',
      km: 'លំហាត់ធនាគារលើកុំព្យូទ័រដោយ Python ដែលមាន client Tkinter និង server XML-RPC សម្រាប់ពិនិត្យសមតុល្យ ដាក់ប្រាក់ និងផ្ទេរប្រាក់រវាងគណនីក្នុងអង្គចងចាំ។'
    },
    url: 'https://github.com/DavinVatanak/Banking_system'
  },
  {
    name: 'CC-GIC-e20220234',
    title: 'CC-GIC cloud coursework',
    category: 'devops',
    visibility: 'public',
    stack: ['Python', 'Docker', 'AWS'],
    detailStack: ['EC2', 'Elastic Load Balancing', 'AWS Auto Scaling', 'S3', 'EBS', 'EFS', 'VPC', 'RDS', 'Aurora', 'DynamoDB', 'Lambda', 'API Gateway', 'ECS'],
    description: {
      en: 'Cloud and infrastructure coursework covering AWS compute, storage, networking, databases, and containers, from EC2, load balancing, and auto scaling to S3, VPC, RDS/Aurora, DynamoDB, Lambda, and ECS with Docker.',
      km: 'មុខវិជ្ជា cloud និងហេដ្ឋារចនាសម្ព័ន្ធដែលគ្របដណ្តប់ AWS compute, storage, networking, databases និង containers ចាប់ពី EC2, load balancing និង auto scaling ដល់ S3, VPC, RDS/Aurora, DynamoDB, Lambda និង ECS ជាមួយ Docker។'
    },
    url: 'https://github.com/DavinVatanak/CC-GIC-e20220234'
  },
  {
    name: 'Portfolio',
    title: 'Portfolio website',
    category: 'frontend',
    visibility: 'public',
    stack: ['HTML', 'SCSS', 'JavaScript'],
    description: {
      en: 'A static, responsive personal portfolio built with semantic HTML, Sass, and vanilla JavaScript.',
      km: 'គេហទំព័រ portfolio ផ្ទាល់ខ្លួនជា static ឆ្លើយតបគ្រប់ទំហំ ដែលប្រើ HTML តាមស្តង់ដារ Sass និង JavaScript។'
    },
    url: 'https://github.com/DavinVatanak/Portfolio'
  },
  {
    name: 'I4B-first-project',
    title: 'Java first project',
    category: 'backend',
    visibility: 'public',
    stack: ['Java'],
    detailStack: ['VS Code'],
    description: {
      en: 'An introductory Java project set up in VS Code with standard source, library, and compiled-output folders.',
      km: 'គម្រោង Java ដំបូងដែលរៀបចំក្នុង VS Code មានថត source, library និង compiled-output តាមស្តង់ដារ។'
    },
    url: 'https://github.com/DavinVatanak/I4B-first-project'
  },
  {
    name: 'DevOps',
    title: 'DevOps notes and work',
    category: 'devops',
    visibility: 'public',
    stack: [],
    description: {
      en: 'A public collection repository for DevOps notes and practice.',
      km: 'repository សាធារណៈសម្រាប់ប្រមូលកំណត់ត្រា និងការអនុវត្ត DevOps។'
    },
    url: 'https://github.com/DavinVatanak/DevOps'
  },
  {
    name: 'Master-slave_replication',
    title: 'Master-slave replication',
    category: 'devops',
    visibility: 'public',
    stack: ['MySQL', 'Docker Compose'],
    description: {
      en: 'A Docker Compose setup that runs a MySQL 8 primary and replica with persistent volumes, binary logging, seeded sample data, and a read-only replica.',
      km: 'ការរៀបចំ Docker Compose សម្រាប់ MySQL 8 primary និង replica ជាមួយ volumes អចិន្ត្រៃយ៍ binary logging ទិន្នន័យគំរូ និង replica អានបានតែប៉ុណ្ណោះ។'
    },
    url: 'https://github.com/DavinVatanak/Master-slave_replication'
  },
  {
    name: 'Se',
    title: 'Spring product page',
    category: 'backend',
    visibility: 'public',
    stack: ['Java', 'Spring Boot', 'Thymeleaf'],
    detailStack: ['Gradle', 'Actuator'],
    description: {
      en: 'A small Spring Boot and Thymeleaf demo that renders a product page, built on Java 21 with Gradle.',
      km: 'គម្រោង demo តូចប្រើ Spring Boot និង Thymeleaf ដែលបង្ហាញទំព័រផលិតផល សង់លើ Java 21 ជាមួយ Gradle។'
    },
    url: 'https://github.com/DavinVatanak/Se'
  },
  {
    name: 'Home-backup',
    title: 'Home backup',
    category: 'devops',
    visibility: 'public',
    stack: [],
    description: {
      en: 'A personal backup workspace for study and lab files.',
      km: 'កន្លែងបម្រុងទុកផ្ទាល់ខ្លួនសម្រាប់ឯកសារសិក្សា និង lab។'
    },
    url: 'https://github.com/DavinVatanak/Home-backup'
  },
  {
    name: 'itc-tech-online-store',
    title: 'ITC tech online store',
    category: 'frontend',
    visibility: 'public',
    stack: ['HTML', 'CSS', 'JavaScript'],
    description: {
      en: 'A responsive web design coursework project for a technology store, with a landing page, product catalogue, detail views, login, and contact screens.',
      km: 'គម្រោងមុខវិជ្ជា web design សម្រាប់ហាងបច្ចេកវិទ្យា មាន landing page បញ្ជីផលិតផល ទំព័រលម្អិត login និងទំព័រទំនាក់ទំនង។'
    },
    url: 'https://github.com/DavinVatanak/itc-tech-online-store'
  }
];

const featuredProjectIds = ['restaurant-ordering', 'tour-operations', 'cookie-shop'];

const translations = {
  en: {
    skip: 'Skip to content', menu: 'Open menu', 'menu.close': 'Close menu', 'menu.navigation': 'Mobile navigation',
    'nav.about': 'About', 'nav.work': 'Work', 'nav.skills': 'Skills', 'nav.contact': 'Contact',
    'theme.light': 'Light', 'theme.dark': 'Dark',
    'hero.availability': 'Available for a {weeks}-week internship from {start}', 'hero.kicker': 'Building with', 'hero.title': 'clarity in code.',
    'hero.lede': 'I’m a fifth-year engineering student at ITC Cambodia. During my internship at Saat R&D Center, I built restaurant ordering features and integrated KHQR payments. I also contributed to Angkor Odyssey, a live tourism platform in Cambodia.',
    'hero.proof': 'Live project:',
    'hero.projects': 'View selected work', 'hero.contact': 'Start a conversation', 'hero.fact1': 'Year 5 at ITC', 'hero.fact2': 'Based in Cambodia', 'hero.fact3': 'Web systems + networks', 'hero.hintHover': 'Hover to preview · Click for full photo', 'hero.hintTouch': 'Tap or drag to reveal', 'hero.portraitLabel': 'Interactive binary portrait of Davin Vatanak.',
    'about.title': 'About the work', 'about.lead': 'I build full-stack web tools that make everyday operations clearer, from customer ordering to tour bookings.', 'about.copy': 'I work across React, Next.js, and Vue interfaces, NestJS and Spring Boot APIs, and PostgreSQL data models, then test and deploy what I build. My graphic design and restaurant service background shapes how I work: clear interfaces, careful detail, and attention to the people using the software.', 'about.cv': 'View CV',
    'work.title': 'Selected work', 'work.note': 'Selected engineering projects and repository work.',
    'work.archive': 'All projects', 'work.search': 'Search projects', 'work.empty': 'No projects match your search and filters.', 'work.clear': 'Clear search and filters', 'work.categories': 'Project categories',
    'pagination.label': 'Project pages', 'pagination.page': 'Page {page}', 'pagination.previous': 'Previous', 'pagination.next': 'Next',
    'pagination.status': 'Showing {first}–{last} of {total} projects', 'pagination.single': 'Showing {first}–{last} of {total} project',
    'details.view': 'View details', 'details.close': 'Close', 'details.overview': 'Overview', 'details.problem': 'Problem', 'details.features': 'Key features', 'details.stack': 'Technology', 'details.role': 'My role & contributions', 'details.challenges': 'Engineering challenges', 'details.count': 'Projects', 'details.empty': 'No private project matches this search.',
    'archive.publicRepositories': 'Public repositories', 'archive.privateProjects': 'Private projects', 'archive.private': 'Private', 'archive.public': 'Public', 'archive.open': 'Open repository', 'archive.selected': 'Selected', 'archive.count': 'repositories', 'archive.locked': 'Private repository',
    'skills.title': 'Skills & tools', 'journey.title': 'Where I am now', 'journey.education': 'B.E. Information and Communication Engineering', 'journey.educationNote': 'Year 5 student · expected graduation 2027', 'journey.experience': 'Graphic Designer & Service Staff', 'journey.experienceNote': 'Promotional design, dashboard materials, customer transactions, and team coordination.',
    'contact.title': 'Have a problem worth solving?', 'contact.lead': 'I’m seeking a {weeks}-week software engineering internship starting in {start}. I’m interested in building full-stack applications, developing APIs, and learning from experienced engineering teams. If you’re looking for an intern who enjoys solving real problems, I’d love to hear from you.', 'contact.leadAfter': 'I’m a full-stack developer based in Phnom Penh, building web applications with Next.js, NestJS, and PostgreSQL. If you’d like to work together, I’d love to hear from you.', 'contact.copy': 'Copy', 'contact.copied': 'Copied to clipboard', 'contact.emailMe': 'Email me', 'contact.copyFailed': 'Copy failed — the email address is selected below.', 'contact.based': 'Based in Cambodia', 'contact.timezone': 'Phnom Penh', 'contact.available': 'Available from {start}',
    'footer.note': 'Made from 0s and 1s in Cambodia.', 'footer.top': 'Back to top ↑',
    'filter.all': 'All', 'filter.frontend': 'Frontend', 'filter.backend': 'Backend', 'filter.full-stack': 'Full-stack', 'filter.devops': 'DevOps', 'filter.coursework': 'Coursework', 'filter.other': 'Other', 'category.frontend': 'Frontend', 'category.backend': 'Backend', 'category.full-stack': 'Full-stack', 'category.devops': 'DevOps', 'category.other': 'Other',
  },
  km: {
    skip: 'រំលងទៅមាតិកា', menu: 'បើកម៉ឺនុយ', 'menu.close': 'បិទម៉ឺនុយ', 'menu.navigation': 'ការរុករកតាមទូរស័ព្ទ',
    'nav.about': 'អំពីខ្ញុំ', 'nav.work': 'ស្នាដៃ', 'nav.skills': 'ជំនាញ', 'nav.contact': 'ទំនាក់ទំនង',
    'theme.light': 'ភ្លឺ', 'theme.dark': 'ងងឹត',
    'hero.availability': 'អាចចាប់ផ្តើមកម្មសិក្សារយៈពេល {duration} ចាប់ពី{start}', 'hero.kicker': 'បង្កើតដោយ', 'hero.title': 'កូដច្បាស់លាស់។',
    'hero.lede': 'ខ្ញុំជានិស្សិតវិស្វកម្មឆ្នាំទី៥ នៅ ITC កម្ពុជា។ ក្នុងអំឡុងកម្មសិក្សានៅ Saat R&D Center ខ្ញុំបានបង្កើតមុខងារកុម្ម៉ង់ម្ហូបក្នុងភោជនីយដ្ឋាន និងភ្ជាប់ការទូទាត់ KHQR។ ខ្ញុំក៏បានរួមចំណែកលើ Angkor Odyssey ដែលជាវេទិកាទេសចរណ៍ដំណើរការនៅកម្ពុជា។',
    'hero.proof': 'គម្រោងផ្ទាល់៖',
    'hero.projects': 'មើលស្នាដៃដែលបានជ្រើស', 'hero.contact': 'ចាប់ផ្តើមការសន្ទនា', 'hero.fact1': 'ឆ្នាំទី៥ នៅ ITC', 'hero.fact2': 'នៅកម្ពុជា', 'hero.fact3': 'ប្រព័ន្ធ web និង network', 'hero.hintHover': 'រំកិលម៉ៅស៍ដើម្បីមើលជាមុន · ចុចដើម្បីមើលរូបពេញ', 'hero.hintTouch': 'ប៉ះ ឬអូសដើម្បីបង្ហាញរូបភាព', 'hero.portraitLabel': 'រូបភាព Davin Vatanak ជា binary អន្តរកម្ម។',
    'about.title': 'អំពីការងារ', 'about.lead': 'ខ្ញុំបង្កើតកម្មវិធី web full-stack ដែលធ្វើឱ្យការងារប្រចាំថ្ងៃច្បាស់លាស់ជាងមុន ចាប់ពីការកុម្ម៉ង់របស់អតិថិជន ដល់ការកក់ដំណើរកម្សាន្ត។', 'about.copy': 'ខ្ញុំធ្វើការលើផ្ទាំង React, Next.js និង Vue, API NestJS និង Spring Boot និងគំរូទិន្នន័យ PostgreSQL បន្ទាប់មកសាកល្បង និងដាក់ឱ្យប្រើអ្វីដែលខ្ញុំបង្កើត។ បទពិសោធន៍រចនាក្រាហ្វិក និងសេវាកម្មភោជនីយដ្ឋានរបស់ខ្ញុំកំណត់របៀបធ្វើការរបស់ខ្ញុំ៖ ផ្ទាំងច្បាស់លាស់ យកចិត្តទុកដាក់លម្អិត និងគិតពីមនុស្សដែលប្រើកម្មវិធី។', 'about.cv': 'មើលប្រវត្តិរូបសង្ខេប',
    'work.title': 'ស្នាដៃដែលបានជ្រើស', 'work.note': 'គម្រោងវិស្វកម្ម និងការងារក្នុងឃ្លាំងកូដដែលបានជ្រើសរើស។',
    'work.archive': 'គម្រោងទាំងអស់', 'work.search': 'ស្វែងរកគម្រោង', 'work.empty': 'រកមិនឃើញគម្រោងដែលត្រូវនឹងការស្វែងរក និងតម្រងទេ។', 'work.clear': 'លុបការស្វែងរក និងតម្រង', 'work.categories': 'ប្រភេទគម្រោង',
    'pagination.label': 'ទំព័រគម្រោង', 'pagination.page': 'ទំព័រ {page}', 'pagination.previous': 'មុន', 'pagination.next': 'បន្ទាប់',
    'pagination.status': 'បង្ហាញគម្រោងទី {first}–{last} ក្នុងចំណោម {total} គម្រោង',
    'details.view': 'មើលព័ត៌មានលម្អិត', 'details.close': 'បិទ', 'details.overview': 'ទិដ្ឋភាពទូទៅ', 'details.problem': 'បញ្ហាដែលគម្រោងដោះស្រាយ', 'details.features': 'មុខងារសំខាន់ៗ', 'details.stack': 'បច្ចេកវិទ្យា', 'details.role': 'តួនាទី និងការរួមចំណែករបស់ខ្ញុំ', 'details.challenges': 'បញ្ហាប្រឈមផ្នែកវិស្វកម្ម', 'details.count': 'គម្រោង', 'details.empty': 'រកមិនឃើញគម្រោងឯកជនតាមការស្វែងរកនេះទេ។',
    'archive.publicRepositories': 'repository សាធារណៈ', 'archive.privateProjects': 'គម្រោងឯកជន', 'archive.private': 'ឯកជន', 'archive.public': 'សាធារណៈ', 'archive.open': 'បើក repository', 'archive.selected': 'បានជ្រើស', 'archive.count': 'repository', 'archive.locked': 'repository ឯកជន',
    'skills.title': 'ជំនាញ និងឧបករណ៍', 'journey.title': 'ស្ថានភាពបច្ចុប្បន្ន', 'journey.education': 'បរិញ្ញាបត្រ វិស្វកម្មព័ត៌មាន និងទំនាក់ទំនង', 'journey.educationNote': 'និស្សិតឆ្នាំទី៥ · រំពឹងបញ្ចប់ឆ្នាំ ២០២៧', 'journey.experience': 'អ្នករចនាក្រាហ្វិក និងបុគ្គលិកសេវាកម្ម', 'journey.experienceNote': 'រចនាសម្ភារៈផ្សព្វផ្សាយ dashboard ការទូទាត់ និងសម្របសម្រួលក្រុម។',
    'contact.title': 'មានបញ្ហាដែលគួរដោះស្រាយមែនទេ?', 'contact.lead': 'ខ្ញុំកំពុងស្វែងរកកម្មសិក្សាផ្នែកវិស្វកម្មកម្មវិធីរយៈពេល {duration} ចាប់ផ្តើមពី{start}។ ខ្ញុំចាប់អារម្មណ៍លើការបង្កើតកម្មវិធី full-stack ការអភិវឌ្ឍ API និងការរៀនសូត្រពីក្រុមវិស្វករដែលមានបទពិសោធន៍។ ប្រសិនបើក្រុមរបស់អ្នកកំពុងស្វែងរកនិស្សិតកម្មសិក្សាដែលចូលចិត្តដោះស្រាយបញ្ហាជាក់ស្តែង ខ្ញុំរីករាយនឹងទទួលដំណឹងពីអ្នក។', 'contact.leadAfter': 'ខ្ញុំជាអ្នកអភិវឌ្ឍន៍ full-stack នៅភ្នំពេញ ដែលបង្កើតកម្មវិធីវេបដោយ Next.js, NestJS និង PostgreSQL។ ប្រសិនបើអ្នកចង់សហការគ្នា ខ្ញុំរីករាយនឹងទទួលដំណឹងពីអ្នក។', 'contact.copy': 'ចម្លង', 'contact.copied': 'បានចម្លងទៅក្តារតម្បៀតខ្ទង់', 'contact.emailMe': 'ផ្ញើអ៊ីមែលមកខ្ញុំ', 'contact.copyFailed': 'ការចម្លងបរាជ័យ — អាសយដ្ឋានអ៊ីមែលត្រូវបានជ្រើសរើសខាងក្រោម។', 'contact.based': 'នៅកម្ពុជា', 'contact.timezone': 'ភ្នំពេញ', 'contact.available': 'អាចចាប់ផ្តើមពី{start}',
    'footer.note': 'បង្កើតពី 0 និង 1 នៅកម្ពុជា។', 'footer.top': 'ត្រឡប់ទៅលើ ↑',
    'filter.all': 'ទាំងអស់', 'filter.frontend': 'Frontend', 'filter.backend': 'Backend', 'filter.full-stack': 'Full-stack', 'filter.devops': 'DevOps', 'filter.coursework': 'លំហាត់សិក្សា', 'filter.other': 'ផ្សេងៗ', 'category.frontend': 'Frontend', 'category.backend': 'Backend', 'category.full-stack': 'Full-stack', 'category.devops': 'DevOps', 'category.other': 'ផ្សេងៗ',
  }
};

let language = document.documentElement.lang === 'km' ? 'km' : 'en';
let archiveTechnology = '';
let activeFilter = 'all';
let currentPage = 1;
let pageCount = 1;
const PROJECTS_PER_PAGE = 5;
const compactPagination = matchMedia('(max-width: 600px)');
const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];
function internshipValue(value) {
  return value && typeof value === 'object' ? value[language] || value.en : value || '';
}

function internshipTokens() {
  if (typeof internshipConfig === 'undefined') return {};
  const config = internshipConfig;
  return {
    start: internshipValue(config.start),
    weeks: config.durationWeeks,
    duration: internshipValue(config.duration),
    location: internshipValue(config.location),
    graduation: internshipValue(config.graduation),
    seeking: internshipValue(config.preferences?.seeking),
    workMode: internshipValue(config.preferences?.workMode)
  };
}

function t(key) {
  const text = translations[language][key] || translations.en[key] || key;
  if (!text.includes('{')) return text;
  const tokens = internshipTokens();
  return text.replace(/\{(\w+)\}/g, (match, token) => tokens[token] ?? match);
}

function applyInternshipConfig() {
  if (typeof internshipConfig === 'undefined') return;
  const config = internshipConfig;
  const active = config.active !== false;
  for (const node of $$('[data-internship-only]')) node.hidden = !active;
  const lead = $('[data-contact-lead]');
  if (lead) lead.textContent = t(active ? 'contact.lead' : 'contact.leadAfter');
  const subject = active ? config.contact.subject : config.contact.subjectAfter;
  const mailto = `mailto:${config.contact.email}?subject=${encodeURIComponent(subject)}`;
  for (const link of $$('[data-email-link]')) link.href = mailto;
  for (const link of $$('[data-email-plain]')) link.href = `mailto:${config.contact.email}`;
}

function applyTranslations() {
  document.documentElement.lang = language;
  $$('[data-i18n]').forEach((node) => { node.textContent = t(node.dataset.i18n); });
  $$('[data-i18n-placeholder]').forEach((node) => { node.placeholder = t(node.dataset.i18nPlaceholder); });
  const theme = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
  $('.theme-label').textContent = t(`theme.${theme}`);
  $('[data-theme-toggle]').setAttribute('aria-label', theme === 'dark' ? t('theme.light') : t('theme.dark'));
  const languageButton = $('[data-language]');
  languageButton.textContent = language === 'en' ? 'ខ្មែរ' : 'EN';
  languageButton.setAttribute('lang', language === 'en' ? 'km' : 'en');
  languageButton.setAttribute('aria-label', t('beyond.language'));
  const menuButton = $('[data-menu-toggle]');
  $('.sr-only', menuButton).textContent = t(menuButton.getAttribute('aria-expanded') === 'true' ? 'menu.close' : 'menu');
  $('[data-mobile-menu]').setAttribute('aria-label', t('menu.navigation'));
  renderFilters();
  const highlighted = typeof featuredProjectIds === 'undefined' ? privateProjects : featuredProjectIds.map((id) => privateProjects.find((project) => project.id === id)).filter(Boolean);
  $('[data-featured-projects]').innerHTML = highlighted.map(showcaseMarkup).join('');
  updateShowcaseCarousel();
  renderProjects();
  updateBeyondLabels();
  if (typeof refreshLightbox === 'function') refreshLightbox();
  applyInternshipConfig();
}

function projectTitle(project) { return (language === 'km' && project.titleKm) || project.title; }

function projectKindLabel(project) {
  return t(project.id === 'restaurant-ordering' ? 'kind.internship' : project.id === 'tour-operations' ? 'kind.team' : 'kind.private');
}

function projectDescription(project) { return project.description[language] || project.description.en; }

/** @param {string} name @param {"skill" | "badge"} [size] */
function technologyMarkup(name, size = 'badge') {
  return `<span class="technology-item">${TechnologyIcon(name, size)}${name}</span>`;
}

function stackMarkup(stack) {
  return stack.map((name) => technologyMarkup(name)).join('');
}

function privateBadge(label = 'archive.private') {
  return `<span class="private-badge"><span aria-hidden="true">🔒</span>${t(label)}</span>`;
}

function detailsButton(project, label = 'details.view', extraClass = '') {
  return `<button type="button" class="project-details-button${extraClass ? ` ${extraClass}` : ''}" data-details="${projects.indexOf(project)}" aria-haspopup="dialog" aria-label="${t(label)} — ${projectTitle(project)}">${t(label)} <span aria-hidden="true">↗</span></button>`;
}

function openProjectDetails(project) {
  const dialog = $('[data-project-dialog]');
  const details = project.details?.[language] ?? { overview: projectDescription(project) };
  const stack = [...project.stack, ...(project.detailStack ?? [])];
  const visibility = project.visibility === 'private' ? privateBadge(project.website ? 'angkor.privateSource' : 'archive.private') : `<span class="visibility">${t('archive.public')}</span>`;
  const section = (key, body) => body ? `<section><h3>${t(`details.${key}`)}</h3>${body}</section>` : '';
  const paragraph = (text) => text ? `<p>${text}</p>` : '';
  const list = (items) => items?.length ? `<ul>${items.map((item) => `<li>${item}</li>`).join('')}</ul>` : '';
  const featured = project.id in projectShowcases;
  const isSaat = project.id === 'restaurant-ordering';
  const kind = featured ? `<span class="project-kind">${projectKindLabel(project)}</span>` : '';
  const walkthrough = featured
    ? `<details class="project-walkthrough"><summary>${t(project.website ? 'showcase.architecture' : 'mobile.walkthrough')}</summary>${showcaseWalkthrough(project)}</details>` : '';
  const deployment = project.deployment === 'live' ? liveBadge() : '';
  const caseMeta = featured ? `<dl class="case-meta">
      <div><dt>${t('details.projectType')}</dt><dd>${projectKindLabel(project)}</dd></div>
      <div><dt>${t('details.status')}</dt><dd>${project.deployment === 'live' ? t('angkor.live') : t('angkor.privateSource')}</dd></div>
    </dl>` : '';
  const diveFields = ['challenge', 'why', 'constraints', 'approach', 'implementation', 'outcome', 'lessons'];
  const deepDives = details.deepDives?.length
    ? `<div class="deep-dives">${details.deepDives.map((dive, index) => `<details class="deep-dive">
        <summary><span class="demo-index">${localNumber(index + 1, 2)}</span><span>${dive.title}</span><span class="deep-dive-toggle" aria-hidden="true">+</span></summary>
        <div class="deep-dive-body">${diveFields.map((field) => dive[field] ? `<div class="deep-dive-field"><h4>${t(`details.${field}`)}</h4><p>${dive[field]}</p></div>` : '').join('')}</div>
      </details>`).join('')}</div>` : '';
  const stackSection = section('stack', stack.length ? `<div class="stack-list">${stackMarkup(stack)}</div>` : '');
  const challengeBlocks = [
    section('problemsolving', deepDives),
    section('challenges', paragraph(details.challenges))
  ].join('');
  const saatSections = isSaat ? [
    section('overview', paragraph(details.overview)),
    section('problem', paragraph(details.problem)),
    section('audience', paragraph(details.audience)),
    section('role', paragraph(details.role)),
    section('collaboration', paragraph(details.collaboration)),
    stackSection,
    section('features', list(details.features)),
    section('ordering', paragraph(details.ordering)),
    section('merchant', paragraph(details.merchant)),
    section('payments', paragraph(details.payments)),
    section('paymentFlow', paymentWorkflowDiagram()),
    section('architecture', architectureDiagram(project)),
    section('decisions', list(details.decisions)),
    challengeBlocks,
    section('solution', paragraph(details.solution)),
    section('results', paragraph(details.results)),
    section('lessons', paragraph(details.lessons))
  ].join('') : [
    section('overview', paragraph(details.overview)),
    section('context', paragraph(details.context)),
    section('role', paragraph(details.role)),
    section('collaboration', paragraph(details.collaboration)),
    section('audience', paragraph(details.audience)),
    section('problem', paragraph(details.problem)),
    section('features', list(details.features)),
    section('architecture', featured ? architectureDiagram(project) : ''),
    stackSection,
    section('frontend', paragraph(details.frontend)),
    section('backend', paragraph(details.backend)),
    section('database', paragraph(details.database)),
    section('workflow', paragraph(details.workflow)),
    section('decisions', list(details.decisions)),
    section('testing', paragraph(details.testing)),
    section('deployment', paragraph(details.deployment)),
    challengeBlocks,
    section('solution', paragraph(details.solution)),
    section('results', paragraph(details.results)),
    section('lessons', paragraph(details.lessons))
  ].join('');
  $('[data-project-details]').innerHTML = `<header><h2 id="project-dialog-title">${projectTitle(project)}</h2><div class="project-status-pair">${deployment}${kind}${visibility}</div></header>
    ${project.website ? `<div class="case-site-actions">${visitWebsiteLink(project)}</div>` : ''}
    ${project.details ? `<p class="details-lead">${projectDescription(project)}</p>${caseMeta}${walkthrough}` : ''}
    ${saatSections}
    ${project.website ? section('screenshots', showcaseGallery(project)) : ''}
    ${project.visibility === 'public' && project.url ? `<a class="button button-solid project-repo-button" href="${project.url}" target="_blank" rel="noreferrer">${t('archive.open')} <span aria-hidden="true">↗</span></a>` : ''}`;
  dialog.showModal();
  dialog.scrollTop = 0;
}

function projectDirectoryRow(project) {
  const visibility = project.visibility === 'private' ? privateBadge(project.website ? 'angkor.privateSource' : 'archive.private') : `<span class="visibility">${t('archive.public')}</span>`;
  const icons = project.stack.slice(0, 3).map((name) =>
    `<span class="directory-icon" title="${name}">${TechnologyIcon(name)}<span class="sr-only">${name}</span></span>`).join('');
  return `<article class="project-directory-row${project.website ? ' has-website' : ''}">
    <button type="button" data-details="${projects.indexOf(project)}" aria-haspopup="dialog">
      <span class="directory-title">${projectTitle(project)}</span>
      <span class="directory-visibility">${project.deployment === 'live' ? liveBadge() : ''}${visibility}</span>
      <span class="directory-stack">${icons || `<span class="sr-only">${t('mobile.noStack')}</span>`}</span>
      <span class="directory-arrow" aria-hidden="true">↗</span>
    </button>
    ${project.website ? visitWebsiteLink(project, true) : ''}
  </article>`;
}

function pageFromUrl() {
  const value = new URLSearchParams(location.search).get('page');
  return /^[1-9]\d*$/.test(value || '') ? Number(value) : 1;
}

function saveArchiveState(push = false, anchor = '') {
  const url = new URL(location.href);
  if (currentPage > 1) url.searchParams.set('page', String(currentPage));
  else url.searchParams.delete('page');

  if (archiveTechnology) url.searchParams.set('tech', archiveTechnology);
  else url.searchParams.delete('tech');
  if (anchor) url.hash = anchor;

  const archive = { filter: activeFilter, query: $('[data-search]').value };
  const state = { ...history.state, archive };
  if (push) history.pushState(state, '', url);
  else history.replaceState(state, '', url);
}

function localNumber(number, digits = 1) {
  const formatted = String(number).padStart(digits, '0');
  return language === 'km' ? formatted.replace(/\d/g, (digit) => '០១២៣៤៥៦៧៨៩'[digit]) : formatted;
}

function renderPagination() {
  const navigation = $('[data-pagination]');
  navigation.setAttribute('aria-label', t('pagination.label'));
  navigation.hidden = pageCount <= 1;
  if (navigation.hidden) {
    navigation.replaceChildren();
    return;
  }

  const mobile = compactPagination.matches;
  const pages = new Set([1, currentPage, pageCount]);
  if (pageCount <= (mobile ? 4 : 7)) {
    for (let page = 1; page <= pageCount; page += 1) pages.add(page);
  } else if (!mobile) {
    for (let page = Math.max(1, currentPage - 1); page <= Math.min(pageCount, currentPage + 1); page += 1) {
      pages.add(page);
    }
  } else if (currentPage === 1) {
    pages.add(2);
    pages.add(3);
  } else if (currentPage === pageCount) {
    pages.add(pageCount - 1);
  }

  const pageButton = (page) => `<button type="button" data-page="${page}" aria-label="${t('pagination.page').replace('{page}', localNumber(page))}"${page === currentPage ? ' aria-current="page"' : ''}>${localNumber(page, 2)}</button>`;
  const numbers = [...pages].sort((a, b) => a - b).map((page, index, ordered) => {
    const gap = page - ordered[index - 1];
    if (!mobile && gap === 2) return pageButton(page - 1) + pageButton(page);
    return (gap > 1 ? '<span class="pagination-gap" aria-hidden="true">…</span>' : '') + pageButton(page);
  }).join('');
  const arrow = (direction, page, symbol) => {
    const label = t(`pagination.${direction}`);
    return `<button type="button" data-page="${page}" aria-label="${label}"${page < 1 || page > pageCount ? ' disabled' : ''}><span aria-hidden="true">${symbol}</span><span class="pagination-label">${label}</span></button>`;
  };
  navigation.innerHTML = arrow('previous', currentPage - 1, '←') + numbers + arrow('next', currentPage + 1, '→');
}

function renderProjects(animate = false) {
  const query = $('[data-search]').value.trim().toLowerCase();
  const matches = projects.filter((project) => {
    const inFilter = activeFilter === 'all' || project.category === activeFilter;
    const haystack = `${project.searchTerms || ''} ${project.name} ${project.title} ${project.titleKm || ''} ${project.description.en} ${project.description.km || ''} ${[...project.stack, ...(project.detailStack ?? [])].join(' ')}`.toLowerCase();
    return inFilter && (!query || haystack.includes(query)) && (!archiveTechnology || projectUses(project, archiveTechnology));
  });
  pageCount = Math.max(1, Math.ceil(matches.length / PROJECTS_PER_PAGE));
  currentPage = Math.max(1, Math.min(currentPage, pageCount));
  const start = (currentPage - 1) * PROJECTS_PER_PAGE;
  const end = Math.min(start + PROJECTS_PER_PAGE, matches.length);
  const list = $('[data-project-list]');
  list.hidden = false;
  list.classList.toggle('is-empty', !matches.length);
  list.innerHTML = matches.length
    ? matches.slice(start, end).map(projectDirectoryRow).join('')
    : `<div class="archive-empty"><p>${t('work.empty')}</p><button type="button" class="button button-line" data-clear-archive>${t('work.clear')}</button></div>`;

  if (animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    list.animate([{ opacity: 0.55 }, { opacity: 1 }], { duration: 180, easing: 'ease-out' });
  }

  const technologyFilter = $('[data-archive-tech]');
  technologyFilter.hidden = !archiveTechnology;
  $('span', technologyFilter).textContent = archiveTechnology ? getTechnology(archiveTechnology).name : '';
  $('[data-project-count]').textContent = localNumber(matches.length);
  const countKey = language === 'en' && matches.length === 1 ? 'pagination.single' : 'pagination.status';
  const status = $('[data-project-status]');
  status.hidden = !matches.length;
  status.textContent = matches.length
    ? t(countKey).replace('{first}', localNumber(start + 1)).replace('{last}', localNumber(end)).replace('{total}', localNumber(matches.length))
    : t('work.empty');
  renderPagination();
}

function renderFilters() {
  const filters = ['all', 'frontend', 'backend', 'full-stack', 'devops', 'coursework'];
  const group = $('[data-filters]');
  group.setAttribute('aria-label', t('work.categories'));
  group.innerHTML = filters.map((filter) => `<button type="button" class="filter-button${activeFilter === filter ? ' is-active' : ''}" data-filter="${filter}" aria-pressed="${activeFilter === filter}">${t(`filter.${filter}`)}</button>`).join('');
}

function scrollToProjects() {
  const list = $('[data-project-list]');
  const target = list.hidden ? $('#project-archive-title') : list;
  if (list.hidden) target.tabIndex = -1;
  target.focus({ preventScroll: true });
  target.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
}

function restoreArchive() {
  const archive = history.state?.archive;
  $('[data-search]').value = archive?.query ?? '';
  activeFilter = archive?.filter ?? 'all';
  currentPage = pageFromUrl();
  const requestedTechnology = new URLSearchParams(location.search).get('tech');
  archiveTechnology = technologies.find(({ slug }) => slug === requestedTechnology)?.slug || '';
}

function resetArchivePage() {
  currentPage = 1;
  renderProjects();
  saveArchiveState();
}

function clearArchive() {
  activeFilter = 'all';
  archiveTechnology = '';
  currentPage = 1;
  $('[data-search]').value = '';
  renderFilters();
  renderProjects(true);
  saveArchiveState(true, 'project-archive');
  $('[data-search]').focus({ preventScroll: true });
}

function setupArchive() {
  restoreArchive();
  const filters = $('[data-filters]');
  $('[data-project-list]').addEventListener('click', (event) => {
    if (event.target.closest('[data-clear-archive]')) clearArchive();
  });
  filters.addEventListener('click', (event) => {
    const button = event.target.closest('[data-filter]');
    if (!button || button.dataset.filter === activeFilter) return;
    activeFilter = button.dataset.filter;
    for (const option of $$('[data-filter]', filters)) {
      const selected = option === button;
      option.classList.toggle('is-active', selected);
      option.setAttribute('aria-pressed', String(selected));
    }
    resetArchivePage();
  });

  $('[data-search]').addEventListener('input', resetArchivePage);
  $('[data-pagination]').addEventListener('click', (event) => {
    const button = event.target.closest('[data-page]');
    if (!button || button.disabled || Number(button.dataset.page) === currentPage) return;
    currentPage = Number(button.dataset.page);
    saveArchiveState(true);
    renderProjects(true);
    scrollToProjects();
  });

  compactPagination.addEventListener('change', renderPagination);
  addEventListener('popstate', () => {
    const previousPage = currentPage;
    const previousTech = archiveTechnology;
    restoreArchive();
    renderFilters();
    renderProjects(previousPage !== currentPage);
    saveArchiveState();
    if (previousPage !== currentPage || previousTech !== archiveTechnology) requestAnimationFrame(scrollToProjects);
  });
}

function setupMenu() {
  const button = $('[data-menu-toggle]');
  const menu = $('[data-mobile-menu]');
  const label = $('.sr-only', button);
  const setOpen = (open) => {
    menu.hidden = !open;
    button.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('menu-open', open);
    label.textContent = t(open ? 'menu.close' : 'menu');
  };
  const close = () => setOpen(false);
  button.addEventListener('click', () => setOpen(menu.hidden));
  $$('a', menu).forEach((link) => link.addEventListener('click', close));
  addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || menu.hidden) return;
    close();
    button.focus();
  });
}

function setupTheme() {
  $('[data-theme-toggle]').addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('davin-theme', next); } catch (_) {}
    applyTranslations();
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      for (const button of $$('[data-theme-toggle], [data-dock-theme]')) {
        button.animate([{ opacity: .35, transform: 'translateY(-3px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 210 });
      }
    }
  });
}

function setupLanguage() {
  $('[data-language]').addEventListener('click', () => {
    language = language === 'en' ? 'km' : 'en';
    try { localStorage.setItem('davin-lang', language); } catch (_) {}
    applyTranslations();
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      $('main').animate([{ opacity: .78 }, { opacity: 1 }], { duration: 190 });
    }
  });
}

function setupCopy() {
  const email = typeof internshipConfig !== 'undefined' ? internshipConfig.contact.email : 'watannadavid@gmail.com';
  const status = $('[data-copy-status]');
  const toast = $('[data-copy-toast]');
  let toastTimer = 0;
  const selectEmail = () => {
    const link = $('.contact-email');
    const range = document.createRange();
    range.selectNodeContents(link);
    const selection = getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
  };
  $('[data-copy-email]').addEventListener('click', async () => {
    let copied = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
        copied = true;
      }
    } catch (_) {}
    if (!copied) {
      // ponytail: execCommand fallback covers older/insecure contexts; upgrade path is removing it once clipboard API is universal.
      const area = document.createElement('textarea');
      area.value = email;
      area.setAttribute('readonly', '');
      area.style.cssText = 'position:fixed;top:0;left:0;opacity:0;pointer-events:none';
      document.body.append(area);
      area.select();
      try { copied = document.execCommand('copy'); } catch (_) {}
      area.remove();
    }
    clearTimeout(toastTimer);
    if (!copied) {
      status.textContent = t('contact.copyFailed');
      selectEmail();
      return;
    }
    const message = `✓ ${t('contact.copied')}`;
    status.textContent = message;
    toast.textContent = message;
    toast.hidden = false;
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      toast.animate([{ opacity: 0, transform: 'translate(-50%, 4px)' }, { opacity: 1, transform: 'translate(-50%, 0)' }], { duration: 220 });
    }
    toastTimer = setTimeout(() => { status.textContent = ''; toast.hidden = true; }, 2200);
  });
}

$('#work').addEventListener('click', (event) => {
  const button = event.target.closest('[data-details]');
  if (button) {
    button.focus({ preventScroll: true });
    openProjectDetails(projects[Number(button.dataset.details)]);
  }
});
document.addEventListener('click', (event) => {
  const trigger = event.target.closest('[data-open-project]');
  if (!trigger) return;
  const project = privateProjects.find((item) => item.id === trigger.dataset.openProject);
  if (project) openProjectDetails(project);
});
const projectDialog = $('[data-project-dialog]');
projectDialog.addEventListener('click', (event) => {
  if (event.target === projectDialog) projectDialog.close();
});
$('[data-year]').textContent = new Date().getFullYear();
installBeyondLabels();
setupMenu(); setupTheme(); setupLanguage(); setupCopy(); setupPortrait(); setupArchive(); setupShowcases(); setupLightbox(); setupBeyond(); applyTranslations(); saveArchiveState();
