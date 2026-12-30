const privateProjects = [
  {
    id: 'tour-operations',
    title: 'Angkor Odyssey',
    titleKm: 'Angkor Odyssey',
    category: 'full-stack',
    featured: true,
    deployment: 'live',
    website: 'https://angkorodyssey.com/',
    stack: ['Next.js', 'NestJS', 'PostgreSQL', 'TypeScript', 'Tailwind CSS', 'TypeORM', 'Leaflet', 'Playwright', 'Cypress', 'Jenkins'],
    description: {
      en: 'A Cambodia-focused tourism platform where travelers explore destinations and request private tours from Siem Reap. A separate dashboard helps staff manage tours, availability, and incoming requests.',
      km: 'វេទិកាទេសចរណ៍ផ្តោតលើប្រទេសកម្ពុជា ដែលអ្នកធ្វើដំណើរអាចស្វែងរកគោលដៅ និងស្នើកក់ដំណើរកម្សាន្តឯកជនពីសៀមរាប។ ផ្ទាំងគ្រប់គ្រងដាច់ដោយឡែកជួយបុគ្គលិកគ្រប់គ្រងដំណើរកម្សាន្ត កាលបរិច្ឆេទដែលអាចកក់បាន និងសំណើថ្មីៗ។'
    },
    details: {
      en: {
        overview: 'Angkor Odyssey combines a public tour website, a staff dashboard, and a shared API. The public site presents private tours from Siem Reap in English and French, with destination guides, a map, and itineraries.',
        audience: 'Travelers planning private trips in Cambodia use the public site. Tour staff use the operations dashboard to maintain listings, set availability, and review booking requests.',
        problem: 'Travelers need enough detail to choose a tour and request a suitable date. Staff need one place to keep listings and booking rules current. Separate public and staff interfaces serve those needs while sharing the same tour and booking data.',
        role: 'I scaffolded the public Next.js frontend and contributed across the website, dashboard, and API. I implemented booking-window rules and the dashboard controls that manage them, worked on private-tour rates and bilingual draft import, and fixed a narrow-screen booking-form overflow. I also prepared production deployment workflows and contributed automated backups and isolated restore checks.',
        frontend: 'Two Next.js applications serve different audiences. The public app organizes destinations, tours, maps, and request forms. The dashboard provides tour-editing and booking-request views. The codebase includes browser tests for booking and catalog workflows.',
        backend: 'A NestJS API exposes the public tour catalog and accepts booking requests. Staff use authenticated endpoints to manage the catalog and change request status. The API enforces booking-window rules independently of the forms.',
        database: 'PostgreSQL stores destinations and tours, with related records for translations, itinerary items, and images. A booking request references the selected tour and records the requested date, group size, and status. TypeORM migrations define the schema and indexes.',
        workflow: 'A traveler browses a destination or tour, reviews its itinerary, picks a date, and submits a booking request. The API checks the date against the tour’s booking window. Valid requests enter the dashboard as pending, where staff can review, confirm, or cancel them.',
        deployment: 'The release configuration documents a GitHub Actions workflow targeting AWS Lightsail, with Caddy routing requests and systemd supervising services. It also contains backup and isolated restore-check procedures.',
        challenges: 'Booking rules had to agree across the public form, operations dashboard, and API. I put enforcement on the server and worked on the dashboard controls and public availability states. On smaller screens, I fixed overflow around the booking form’s verification widget.',
        lessons: 'Availability is easiest to maintain when one layer makes the final decision and each interface presents it consistently. Narrow-screen form checks and isolated restore checks make two different release risks visible before they become operational problems.',
        context: 'Angkor Odyssey is a live, Cambodia-focused tourism platform at angkorodyssey.com. Travelers plan private tours from Siem Reap on the public website, while staff manage tours, availability, and incoming requests in a separate dashboard. The source code is private.',
        collaboration: 'I worked in a shared codebase that spans the public Next.js website, the staff dashboard, and the NestJS API. Because booking rules touch all three surfaces, I kept the server as the single source of truth and aligned the public availability states and dashboard controls with it.',
        architectureNote: 'Conceptual view based on the documented implementation. Cards group related responsibilities; they are not a deployment topology.',
        decisions: [
          'Enforce booking-window rules in the NestJS API so every client gets the same answer, and reflect those rules in the dashboard controls and public availability states.',
          'Keep the public website and staff dashboard as separate Next.js applications that share one API, so each audience gets an interface suited to its task.',
          'Model destinations, tours, translations, itinerary items, images, and booking requests as related PostgreSQL records managed through TypeORM migrations.',
          'Document a release workflow from GitHub Actions to AWS Lightsail with Caddy and systemd, plus automated backups and isolated restore checks.'
        ],
        testing: 'The codebase includes browser tests with Playwright and Cypress for booking and catalog workflows. I also checked narrow-screen booking forms and contributed isolated restore checks so recovery is verified separately from the live system.',
        results: 'Angkor Odyssey is live at angkorodyssey.com. The booking-window rules I implemented are enforced by the API and reflected in the staff dashboard and public availability states. Traveler requests arrive in the dashboard as pending items that staff can review, confirm, or cancel.',
        deepDives: [
          {
            title: 'Booking-window rules across three surfaces',
            challenge: 'A tour can only be requested for dates inside its booking window, and three places show or collect that date: the public form, the staff dashboard, and the API.',
            why: 'If the browser and the server disagree, travelers see dates that cannot be booked or staff manage settings that the form ignores.',
            constraints: 'The rule has to behave the same for every client, and the public form must stay usable on narrow screens.',
            approach: 'Make the NestJS API the final decision point, expose booking-window settings in the dashboard, and mirror availability in the public interface.',
            implementation: 'I implemented the booking-window rules and the dashboard controls that manage them, then worked on the public availability states and fixed a narrow-screen overflow in the booking form’s verification widget.',
            outcome: 'One server-side rule governs requests while staff can update the window and travelers see consistent availability states.',
            lessons: 'When a rule shapes the UI in several places, put the decision in one layer and treat the other interfaces as reflections of it.'
          },
          {
            title: 'Backups that can actually be restored',
            challenge: 'A production database needs backups that are restorable, not just files that exist.',
            why: 'A backup that has never been restored is an untested assumption.',
            constraints: 'Restore verification must not disturb the live database.',
            approach: 'Keep backup automation and restore verification as separate, documented steps, with restore checks run in an isolated environment.',
            implementation: 'I contributed to the automated backup workflow and the isolated restore-check procedures described in the release configuration.',
            outcome: 'Recovery is part of the documented release practice, alongside deployment.',
            lessons: 'Treat restore checks as part of the deployment workflow, not as an emergency task.'
          },
          {
            title: 'Bilingual content in a relational model',
            challenge: 'Tours are presented to travelers in English and French, while staff edit content through the dashboard.',
            why: 'Content must stay complete in both traveler languages without retyping every tour.',
            constraints: 'Translations, itinerary items, and images are related records, and imported drafts must fit the existing data model.',
            approach: 'Model translations and itinerary items as related PostgreSQL records and work on a bilingual draft import path in the dashboard.',
            implementation: 'I worked on private-tour rates and the bilingual draft import used in the dashboard.',
            outcome: 'Staff can prepare tour content in both languages and manage private-tour pricing from the dashboard.',
            lessons: 'Bilingual content is a data-model concern: plan for translations at the record level instead of duplicating whole tours.'
          },
          {
            title: 'A narrow-screen booking form that overflowed',
            challenge: 'The booking form’s verification widget overflowed the layout on small screens.',
            why: 'Many travelers plan trips from a phone. Horizontal overflow looks broken and can hide part of the form.',
            constraints: 'The fix had to keep the verification widget working inside the existing form.',
            approach: 'Reproduce the problem at a narrow viewport, trace which element exceeded its container, and contain the widget within the form layout.',
            implementation: 'I fixed the overflow around the booking form’s verification widget and tested the form on narrow screens.',
            outcome: 'The booking form stays inside the viewport on small screens.',
            lessons: 'Narrow-viewport checks belong in the normal form review so responsive bugs are caught early.'
          }
        ]
      },
      km: {
        overview: 'Angkor Odyssey រួមមានគេហទំព័រដំណើរកម្សាន្តសាធារណៈ ផ្ទាំងគ្រប់គ្រងសម្រាប់បុគ្គលិក និង API រួម។ គេហទំព័របង្ហាញដំណើរកម្សាន្តឯកជនពីសៀមរាបជាភាសាអង់គ្លេស និងបារាំង រួមទាំងព័ត៌មានគោលដៅ ផែនទី និងកម្មវិធីដំណើរ។',
        audience: 'អ្នកដែលរៀបចំដំណើរកម្សាន្តឯកជននៅកម្ពុជាប្រើគេហទំព័រសាធារណៈ។ បុគ្គលិកប្រើផ្ទាំងប្រតិបត្តិការដើម្បីថែទាំបញ្ជី កំណត់ពេលដែលអាចកក់បាន និងពិនិត្យសំណើកក់។',
        problem: 'អ្នកធ្វើដំណើរត្រូវការព័ត៌មានគ្រប់គ្រាន់ដើម្បីជ្រើសរើសដំណើរកម្សាន្ត និងស្នើកាលបរិច្ឆេទសមស្រប។ បុគ្គលិកត្រូវការកន្លែងតែមួយសម្រាប់ធ្វើបច្ចុប្បន្នភាពបញ្ជី និងច្បាប់កក់។ ផ្ទាំងសាធារណៈ និងផ្ទាំងបុគ្គលិកបំពេញតម្រូវការទាំងនេះដោយប្រើទិន្នន័យដំណើរកម្សាន្ត និងការកក់រួមគ្នា។',
        role: 'ខ្ញុំបានបង្កើតគ្រោងដំបូងនៃគេហទំព័រ Next.js និងរួមចំណែកលើគេហទំព័រ ផ្ទាំងគ្រប់គ្រង និង API។ ខ្ញុំបានអនុវត្តច្បាប់កំណត់អំឡុងពេលកក់ និងការកំណត់ក្នុងផ្ទាំងគ្រប់គ្រង ធ្វើការលើតម្លៃដំណើរកម្សាន្តឯកជន និងការនាំចូលសេចក្តីព្រាងពីរភាសា ហើយកែបញ្ហាទម្រង់កក់លើសទទឹងអេក្រង់តូច។ ខ្ញុំក៏បានរៀបចំលំហូរដាក់ប្រើប្រាស់ និងរួមចំណែកលើការបម្រុងទុកស្វ័យប្រវត្តិ និងការសាកល្បងស្ដារទិន្នន័យក្នុងបរិស្ថានដាច់ដោយឡែក។',
        frontend: 'កម្មវិធី Next.js ពីរបម្រើអ្នកប្រើពីរក្រុម។ ផ្នែកសាធារណៈរៀបចំគោលដៅ បញ្ជីដំណើរកម្សាន្ត ផែនទី និងទម្រង់ស្នើកក់។ ផ្ទាំងបុគ្គលិកមានទំព័រកែសម្រួលដំណើរកម្សាន្ត និងពិនិត្យសំណើ។ គម្រោងមានតេស្តតាមកម្មវិធីរុករកសម្រាប់លំហូរកក់ និងការគ្រប់គ្រងបញ្ជី។',
        backend: 'NestJS API ផ្តល់បញ្ជីដំណើរកម្សាន្តសាធារណៈ និងទទួលសំណើកក់។ បុគ្គលិកប្រើច្រក API ដែលតម្រូវឱ្យផ្ទៀងផ្ទាត់អត្តសញ្ញាណ ដើម្បីគ្រប់គ្រងបញ្ជី និងប្តូរស្ថានភាពសំណើ។ API អនុវត្តច្បាប់អំឡុងពេលកក់ដោយឯករាជ្យពីទម្រង់។',
        database: 'PostgreSQL រក្សាទុកគោលដៅ និងដំណើរកម្សាន្ត ព្រមទាំងកំណត់ត្រាពាក់ព័ន្ធសម្រាប់អត្ថបទបកប្រែ កម្មវិធីដំណើរ និងរូបភាព។ សំណើកក់យោងដល់ដំណើរកម្សាន្តមួយ និងកត់ត្រាកាលបរិច្ឆេទ ចំនួនអ្នកធ្វើដំណើរ និងស្ថានភាព។ TypeORM migrations កំណត់គ្រោងទិន្នន័យ និងសន្ទស្សន៍។',
        workflow: 'អ្នកធ្វើដំណើរមើលគោលដៅ ឬដំណើរកម្សាន្ត ពិនិត្យកម្មវិធីដំណើរ ជ្រើសកាលបរិច្ឆេទ និងផ្ញើសំណើកក់។ API ពិនិត្យកាលបរិច្ឆេទតាមអំឡុងពេលដែលអាចកក់បាន។ សំណើត្រឹមត្រូវចូលផ្ទាំងគ្រប់គ្រងក្នុងស្ថានភាពរង់ចាំ ដើម្បីឱ្យបុគ្គលិកពិនិត្យ បញ្ជាក់ ឬលុបចោល។',
        deployment: 'ឯកសារដាក់ប្រើប្រាស់ពិពណ៌នាលំហូរចេញកំណែ GitHub Actions ទៅ AWS Lightsail ដោយ Caddy បញ្ជូនសំណើ និង systemd ត្រួតពិនិត្យសេវាកម្ម។ ឯកសារក៏មាននីតិវិធីបម្រុងទុក និងសាកល្បងស្ដារទិន្នន័យក្នុងបរិស្ថានដាច់ដោយឡែក។',
        challenges: 'ទម្រង់សាធារណៈ ផ្ទាំងប្រតិបត្តិការ និង API ត្រូវប្រើច្បាប់កក់ស្របគ្នា។ ខ្ញុំបានដាក់ការផ្ទៀងផ្ទាត់នៅម៉ាស៊ីនមេ និងធ្វើការលើការកំណត់របស់បុគ្គលិក ព្រមទាំងស្ថានភាពអាចកក់បាននៅទំព័រសាធារណៈ។ នៅលើអេក្រង់តូច ខ្ញុំបានកែបញ្ហាផ្នែកផ្ទៀងផ្ទាត់ក្នុងទម្រង់កក់ដែលលើសទទឹង។',
        lessons: 'ការគ្រប់គ្រងពេលអាចកក់បានងាយស្រួលជាងមុន នៅពេលមានស្រទាប់តែមួយសម្រាប់សម្រេចចុងក្រោយ ហើយផ្ទាំងនីមួយៗបង្ហាញលទ្ធផលស្របគ្នា។ ការពិនិត្យទម្រង់លើអេក្រង់តូច និងការសាកល្បងស្ដារទិន្នន័យ ជួយរកឃើញហានិភ័យផ្សេងៗមុនពេលប្រតិបត្តិការជាក់ស្តែង។',
        context: 'Angkor Odyssey ជាវេទិកាទេសចរណ៍ផ្ទាល់ផ្តោតលើកម្ពុជា នៅ angkorodyssey.com។ អ្នកធ្វើដំណើររៀបចំដំណើរកម្សាន្តឯកជនពីសៀមរាបលើគេហទំព័រសាធារណៈ ខណៈបុគ្គលិកគ្រប់គ្រងដំណើរកម្សាន្ត កាលបរិច្ឆេទដែលអាចកក់បាន និងសំណើថ្មីៗនៅក្នុងផ្ទាំងគ្រប់គ្រងដាច់ដោយឡែក។ កូដប្រភពជាកូដឯកជន។',
        collaboration: 'ខ្ញុំធ្វើការក្នុងកូដរួមដែលរួមមានគេហទំព័រ Next.js សាធារណៈ ផ្ទាំងបុគ្គលិក និង NestJS API។ ដោយសារច្បាប់កក់ប៉ះពាល់ផ្ទាំងទាំងបី ខ្ញុំរក្សាឲ្យម៉ាស៊ីនមេជាចំណុចសម្រេចតែមួយ ហើយធ្វើឲ្យស្ថានភាពអាចកក់បាននៅទំព័រសាធារណៈ និងការកំណត់ក្នុងផ្ទាំងបុគ្គលិកស្របគ្នា។',
        architectureNote: 'ទិដ្ឋភាពគំនិតផ្អែកលើការអនុវត្តដែលបានកត់ត្រា។ កាតនីមួយៗបង្ហាញក្រុមតួនាទី មិនមែនប្លង់ដាក់ប្រើប្រាស់ពេញលេញទេ។',
        decisions: [
          'អនុវត្តច្បាប់អំឡុងពេលកក់ក្នុង NestJS API ដើម្បីឲ្យគ្រប់ផ្ទាំងទទួលលទ្ធផលដូចគ្នា ហើយបង្ហាញច្បាប់នោះក្នុងការកំណត់របស់ផ្ទាំងបុគ្គលិក និងស្ថានភាពអាចកក់បាននៅទំព័រសាធារណៈ។',
          'រក្សាគេហទំព័រសាធារណៈ និងផ្ទាំងបុគ្គលិកជាកម្មវិធី Next.js ដាច់ពីគ្នា ប៉ុន្តែប្រើ API តែមួយ ដើម្បីឲ្យអ្នកប្រើម្នាក់ៗមានផ្ទាំងសមស្របនឹងការងារ។',
          'រៀបចំគោលដៅ ដំណើរកម្សាន្ត អត្ថបទបកប្រែ កម្មវិធីដំណើរ រូបភាព និងសំណើកក់ជាកំណត់ត្រា PostgreSQL ដែលទាក់ទងគ្នា និងគ្រប់គ្រងតាម TypeORM migrations។',
          'កត់ត្រាលំហូរដាក់ប្រើប្រាស់ពី GitHub Actions ទៅ AWS Lightsail ដោយប្រើ Caddy និង systemd ព្រមទាំងការបម្រុងទុកស្វ័យប្រវត្តិ និងការសាកល្បងស្ដារទិន្នន័យក្នុងបរិស្ថានដាច់ដោយឡែក។'
        ],
        testing: 'គម្រោងមានតេស្តតាមកម្មវិធីរុករកដោយ Playwright និង Cypress សម្រាប់លំហូរកក់ និងការគ្រប់គ្រងបញ្ជី។ ខ្ញុំក៏បានពិនិត្យទម្រង់កក់លើអេក្រង់តូច និងរួមចំណែកលើការសាកល្បងស្ដារទិន្នន័យ ដើម្បីឲ្យការស្ដារត្រូវបានផ្ទៀងផ្ទាត់ដាច់ពីប្រព័ន្ធផ្ទាល់។',
        results: 'Angkor Odyssey កំពុងដំណើរការនៅ angkorodyssey.com។ ច្បាប់អំឡុងពេលកក់ដែលខ្ញុំអនុវត្តត្រូវបានផ្ទៀងផ្ទាត់ដោយ API និងបង្ហាញក្នុងផ្ទាំងបុគ្គលិកនិងស្ថានភាពអាចកក់បានសាធារណៈ។ សំណើរបស់អ្នកធ្វើដំណើរចូលផ្ទាំងគ្រប់គ្រងក្នុងស្ថានភាពរង់ចាំ ដើម្បីឲ្យបុគ្គលិកពិនិត្យ បញ្ជាក់ ឬលុបចោល។',
        deepDives: [
          {
            title: 'ច្បាប់អំឡុងពេលកក់លើផ្ទាំងបី',
            challenge: 'ដំណើរកម្សាន្តមួយអាចកក់បានតែកាលបរិច្ឆេទដែលស្ថិតក្នុងអំឡុងពេលកក់ ហើយកាលបរិច្ឆេទនោះបង្ហាញ ឬត្រូវបានបញ្ចូលនៅកន្លែងបី៖ ទម្រង់សាធារណៈ ផ្ទាំងបុគ្គលិក និង API។',
            why: 'បើកម្មវិធីរុករក និងម៉ាស៊ីនមេមិនស្របគ្នា អ្នកធ្វើដំណើរអាចឃើញកាលបរិច្ឆេទដែលមិនអាចកក់បាន ឬបុគ្គលិកអាចកំណត់ច្បាប់ដែលទម្រង់មិនអនុវត្ត។',
            constraints: 'ច្បាប់ត្រូវដំណើរការដូចគ្នាសម្រាប់គ្រប់ផ្ទាំង ហើយទម្រង់សាធារណៈត្រូវនៅតែប្រើបានលើអេក្រង់តូច។',
            approach: 'ដាក់ API NestJS ជាចំណុចសម្រេចចុងក្រោយ បង្ហាញការកំណត់អំឡុងពេលកក់ក្នុងផ្ទាំងបុគ្គលិក និងបង្ហាញស្ថានភាពអាចកក់បានឱ្យស្របគ្នានៅផ្ទាំងសាធារណៈ។',
            implementation: 'ខ្ញុំបានអនុវត្តច្បាប់អំឡុងពេលកក់ និងការកំណត់ក្នុងផ្ទាំងគ្រប់គ្រង បន្ទាប់មកធ្វើការលើស្ថានភាពអាចកក់បានសាធារណៈ និងកែបញ្ហាទម្រង់កក់លើសទទឹងលើអេក្រង់តូច។',
            outcome: 'ច្បាប់តែមួយនៅម៉ាស៊ីនមេគ្រប់គ្រងសំណើ ខណៈបុគ្គលិកអាចកែអំឡុងពេលកក់ ហើយអ្នកធ្វើដំណើរឃើញស្ថានភាពដែលស្របគ្នា។',
            lessons: 'នៅពេលច្បាប់មួយប៉ះពាល់ផ្ទាំងជាច្រើន គួរដាក់ការសម្រេចនៅស្រទាប់តែមួយ ហើយឲ្យផ្ទាំងផ្សេងទៀតបង្ហាញលទ្ធផលនោះ។'
          },
          {
            title: 'ការបម្រុងទុកដែលអាចស្ដារបានពិតប្រាកដ',
            challenge: 'មូលដ្ឋានទិន្នន័យផលិតកម្មត្រូវការការបម្រុងទុកដែលអាចស្ដារឡើងវិញបាន មិនមែនគ្រាន់តែមានឯកសារ។',
            why: 'ការបម្រុងទុកដែលមិនធ្លាប់សាកល្បងស្ដារជាសន្មតមួយដែលមិនទាន់បញ្ជាក់។',
            constraints: 'ការសាកល្បងស្ដារមិនត្រូវប៉ះពាល់មូលដ្ឋានទិន្នន័យផ្ទាល់។',
            approach: 'រក្សាការបម្រុងទុក និងការសាកល្បងស្ដារជាជំហានដាច់ពីគ្នា ហើយដំណើរការការស្ដារក្នុងបរិស្ថានដាច់ដោយឡែក។',
            implementation: 'ខ្ញុំបានរួមចំណែកលើលំហូរការងារបម្រុងទុកស្វ័យប្រវត្តិ និងនីតិវិធីសាកល្បងស្ដារដាច់ដោយឡែកដែលមានក្នុងឯកសារដាក់ប្រើប្រាស់។',
            outcome: 'ការស្ដារក្លាយជាផ្នែកមួយនៃការអនុវត្តដាក់ប្រើប្រាស់ដែលបានកត់ត្រា រួមជាមួយការចេញកំណែ។',
            lessons: 'គួរមើលការសាកល្បងស្ដារជាផ្នែកនៃលំហូរដាក់ប្រើប្រាស់ មិនមែនជាការងារពេលមានបញ្ហាបន្ទាន់។'
          },
          {
            title: 'មាតិកាពីរភាសាក្នុងគំរូទិន្នន័យទំនាក់ទំនង',
            challenge: 'ដំណើរកម្សាន្តត្រូវបង្ហាញជាភាសាអង់គ្លេស និងបារាំង ខណៈបុគ្គលិកកែសម្រួលមាតិកាតាមផ្ទាំងគ្រប់គ្រង។',
            why: 'មាតិកាត្រូវតែពេញលេញក្នុងភាសាទាំងពីរដោយមិនចាំបាច់សរសេរដំណើរកម្សាន្តម្តងទៀតទាំងមូល។',
            constraints: 'ការបកប្រែ កម្មវិធីដំណើរ និងរូបភាពជាកំណត់ត្រាពាក់ព័ន្ធ ហើយសេចក្តីព្រាងដែលនាំចូលត្រូវសមនឹងគំរូទិន្នន័យដែលមានស្រាប់។',
            approach: 'គំរូការបកប្រែ និងកម្មវិធីដំណើរជាកំណត់ត្រា PostgreSQL ពាក់ព័ន្ធ ហើយធ្វើការលើផ្លូវនាំចូលសេចក្តីព្រាងពីរភាសាក្នុងផ្ទាំងបុគ្គលិក។',
            implementation: 'ខ្ញុំបានធ្វើការលើតម្លៃដំណើរកម្សាន្តឯកជន និងការនាំចូលសេចក្តីព្រាងពីរភាសាដែលប្រើក្នុងផ្ទាំងគ្រប់គ្រង។',
            outcome: 'បុគ្គលិកអាចរៀបចំមាតិកាដំណើរកម្សាន្តជាពីរភាសា និងគ្រប់គ្រងតម្លៃឯកជនពីផ្ទាំងគ្រប់គ្រង។',
            lessons: 'មាតិកាពីរភាសាជាបញ្ហាគំរូទិន្នន័យ គួររៀបចំសម្រាប់ការបកប្រែនៅកម្រិតកំណត់ត្រា ជំនួសឱ្យការចម្លងដំណើរកម្សាន្តទាំងមូល។'
          },
          {
            title: 'ទម្រង់កក់លើអេក្រង់តូចដែលលើសទទឹង',
            challenge: 'ផ្នែកផ្ទៀងផ្ទាត់ក្នុងទម្រង់កក់បានលើសទទឹងប្លង់លើអេក្រង់តូច។',
            why: 'អ្នកធ្វើដំណើរជាច្រើនរៀបចំដំណើរពីទូរសព្ទ។ បញ្ហាលើសទទឹងធ្វើឱ្យទំព័រមើលទៅខូច និងអាចបិទផ្នែកខ្លះនៃទម្រង់។',
            constraints: 'ការកែត្រូវរក្សាឱ្យផ្នែកផ្ទៀងផ្ទាត់នៅតែដំណើរការក្នុងទម្រង់ដែលមានស្រាប់។',
            approach: 'ធ្វើឡើងវិញនូវបញ្ហានៅទទឹងតូច តាមរកធាតុដែលលើសកុងតឺន័រ ហើយដាក់កម្រិតផ្នែកផ្ទៀងផ្ទាត់ក្នុងប្លង់ទម្រង់។',
            implementation: 'ខ្ញុំបានកែបញ្ហាលើសទទឹងនៅជុំវិញផ្នែកផ្ទៀងផ្ទាត់របស់ទម្រង់កក់ ហើយពិនិត្យទម្រង់លើអេក្រង់តូច។',
            outcome: 'ទម្រង់កក់នៅក្នុងទទឹងអេក្រង់លើទូរសព្ទ។',
            lessons: 'ការពិនិត្យលើទទឹងតូចគួរចូលរួមក្នុងការត្រួតពិនិត្យទម្រង់ធម្មតា ដើម្បីចាប់បញ្ហា responsive ឱ្យបានឆាប់។'
          }
        ]
      }
    }
  },
  {
    id: 'restaurant-ordering',
    searchTerms: 'Saat Menu SaatMenu SaatMoney KHQR Restaurant Ordering Platform restaurant ordering Saat R&D Center guest checkout payment reconciliation',
    title: 'Saat Menu',
    titleKm: 'Saat Menu',
    category: 'full-stack',
    featured: true,
    stack: ['React', 'Vite', 'Next.js', 'TypeScript', 'Tailwind CSS', 'NestJS', 'TypeORM', 'PostgreSQL'],
    description: {
      en: 'A QR-based restaurant ordering platform that lets diners browse menus, customise orders and pay with KHQR without creating an account. Restaurant staff manage menu items, add-ons and pricing.',
      km: 'វេទិកាកុម្ម៉ង់ម្ហូបតាមគណនី QR ដែលអនុញ្ញាតឱ្យអតិថិជនមើលម៉ឺនុយ ជ្រើសរើសការកុម្ម៉ង់ និងទូទាត់តាម KHQR ដោយមិនចាំបាច់បង្កើតគណនី។ បុគ្គលិកភោជនីយដ្ឋានគ្រប់គ្រងមុខម្ហូប ជម្រើសបន្ថែម និងតម្លៃ។'
    },
    details: {
      en: {
        overview: 'Saat Menu is a QR-based restaurant ordering platform built during my internship at Saat R&D Center (1 July – 1 October 2026). Diners use a React ordering flow to browse a restaurant menu, customise items with add-ons, check out as guests and view past orders. Restaurant staff use Next.js merchant tools backed by a shared NestJS API and PostgreSQL.',
        problem: 'Restaurants need a quick way for diners to order from the table without creating an account. Staff also need to manage menu items, add-ons and prices themselves instead of asking a developer to change the menu.',
        audience: 'Diners ordering from a restaurant menu on their phone, and restaurant staff responsible for menu items, add-ons, pricing, staff roles and receipt settings.',
        role: 'On a three-developer team, I built the React shopping cart, guest checkout and customer order history. I developed NestJS APIs and Next.js forms for menu items, add-ons and pricing, plus APIs for staff role management and receipt settings. I integrated SaatMoney for KHQR payments, verified signed webhooks and added scheduled checks to reconcile pending transactions when payment confirmations arrived late. I also documented endpoints in Swagger.',
        collaboration: 'I worked with two other developers at Saat R&D Center. We shared the NestJS API and PostgreSQL data model while each of us worked on different parts of the customer, merchant and payment flows. My work connected directly to the shared API and the merchant tools the team was building.',
        features: ['Guest ordering without an account: menu, cart, checkout and order history', 'Menu items with add-ons and pricing managed by restaurant staff', 'SaatMoney integration for KHQR payments', 'Signed webhook verification and scheduled payment reconciliation', 'Staff role management and receipt settings APIs, documented in Swagger'],
        ordering: 'Diners scan a restaurant QR code, browse the menu, choose add-ons and customise their order. They review the cart, check out as a guest, select KHQR payment and can return to their order history without creating an account.',
        merchant: 'Restaurant staff use Next.js forms to create menu items, organise add-ons into option groups and set prices. I also built APIs for staff role management and receipt settings so each restaurant can configure who can manage the menu and how receipts are presented.',
        payments: 'I integrated SaatMoney for KHQR payments. Before trusting a payment notification, the backend verifies the signed webhook payload. When a confirmation is delayed and the transaction remains pending, a scheduled check reconciles the transaction status with the payment provider so the order does not stay stuck in an unconfirmed state.',
        challenges: 'Payment confirmation notifications could arrive late, leaving transactions in a pending state after a diner had paid. The ordering flow also had to stay simple for guests while giving restaurant staff control over menu items, add-ons and pricing.',
        solution: 'I verified signed SaatMoney notifications before updating a transaction and implemented scheduled checks to reconcile pending transactions with the provider. For menu management, I built NestJS APIs and Next.js forms for items, add-ons and pricing, plus APIs for staff roles and receipt settings documented in Swagger.',
        results: 'Diners can browse a restaurant menu, customise an order and check out without an account. Restaurant staff can manage menu items, add-ons, pricing, roles and receipt settings. When a payment confirmation is delayed, the application can check the transaction status and reconcile it rather than leaving the order pending indefinitely.',
        lessons: 'Payment notifications come from an external provider and cannot be assumed to arrive immediately or exactly once. Verify their signatures, keep transaction states explicit and give pending payments a reconciliation path. I also learned to design merchant tools around how restaurant staff actually configure menu options and prices.',
        architectureNote: 'Conceptual view based on the documented implementation. Cards group related responsibilities; they are not a deployment topology.',
        decisions: [
          'Verify the signature of SaatMoney webhooks before accepting a payment notification.',
          'Keep guest checkout account-free while still allowing customers to review order history.',
          'Reconcile pending KHQR transactions on a schedule instead of relying only on webhook delivery.'
        ]
      },
      km: {
        overview: 'Saat Menu គឺជាវេទិកាកុម្ម៉ង់ម្ហូបតាមគណនី QR ដែលបង្កើតក្នុងអំឡុងកម្មសិក្សារបស់ខ្ញុំនៅ Saat R&D Center (ថ្ងៃទី១ ខែកក្កដា – ថ្ងៃទី១ ខែតុលា ឆ្នាំ២០២៦)។ អតិថិជនប្រើលំហូរការកុម្ម៉ង់ React ដើម្បីមើលម៉ឺនុយភោជនីយដ្ឋាន ជ្រើសរើសមុខម្ហូបជាមួយជម្រើសបន្ថែម បញ្ជាទិញជាភ្ញៀវ និងមើលប្រវត្តិការកុម្ម៉ង់។ បុគ្គលិកភោជនីយដ្ឋានប្រើឧបករណ៍ Next.js ដែលភ្ជាប់ទៅ NestJS API និង PostgreSQL រួម។',
        problem: 'ភោជនីយដ្ឋានត្រូវការវិធីងាយស្រួលឱ្យអតិថិជនកុម្ម៉ង់ដោយមិនបង្កើតគណនី។ បុគ្គលិកក៏ត្រូវការគ្រប់គ្រងមុខម្ហូប ជម្រើសបន្ថែម និងតម្លៃដោយខ្លួនឯង ជំនួសឱ្យការសុំអ្នកអភិវឌ្ឍន៍កែម៉ឺនុយ។',
        audience: 'អតិថិជនដែលកុម្ម៉ង់ម្ហូបពីទូរសព្ទ និងបុគ្គលិកភោជនីយដ្ឋានដែលទទួលខុសត្រូវលើមុខម្ហូប ជម្រើសបន្ថែម តម្លៃ តួនាទីបុគ្គលិក និងការកំណត់បង្កាន់ដៃ។',
        role: 'ក្នុងក្រុមអ្នកអភិវឌ្ឍន៍បីនាក់ ខ្ញុំបានបង្កើតកន្ត្រកទិញ React ការបញ្ជាទិញជាភ្ញៀវ និងប្រវត្តិការកុម្ម៉ង់របស់អតិថិជន។ ខ្ញុំបានអភិវឌ្ឍ NestJS API និងទម្រង់ Next.js សម្រាប់មុខម្ហូប ជម្រើសបន្ថែម និងតម្លៃ ព្រមទាំង API សម្រាប់គ្រប់គ្រងតួនាទីបុគ្គលិក និងការកំណត់បង្កាន់ដៃ។ ខ្ញុំបានភ្ជាប់ SaatMoney សម្រាប់ការទូទាត់ KHQR ផ្ទៀងផ្ទាត់ webhook ដែលមានហត្ថលេខា និងបន្ថែមការពិនិត្យតាមកាលកំណត់ដើម្បីផ្សះផ្សាប្រតិបត្តិការរង់ចាំ នៅពេលការបញ្ជាក់ទូទាត់មកយឺត។ ខ្ញុំក៏បានរៀបចំឯកសារ API ក្នុង Swagger។',
        collaboration: 'ខ្ញុំបានធ្វើការជាមួយអ្នកអភិវឌ្ឍន៍ពីរនាក់ទៀតនៅ Saat R&D Center។ យើងប្រើ NestJS API និងគំរូទិន្នន័យ PostgreSQL រួមគ្នា ខណៈនីមួយៗទទួលខុសត្រូវលើផ្នែកផ្សេងៗនៃលំហូរអតិថិជន អាជីវករ និងការទូទាត់។ ការងាររបស់ខ្ញុំបានភ្ជាប់ដោយផ្ទាល់ទៅ API រួម និងឧបករណ៍អាជីវករដែលក្រុមកំពុងបង្កើត។',
        features: ['ការកុម្ម៉ង់ជាភ្ញៀវដោយមិនបង្កើតគណនី៖ ម៉ឺនុយ កន្ត្រក ការបញ្ជាទិញ និងប្រវត្តិការកុម្ម៉ង់', 'មុខម្ហូបជាមួយជម្រើសបន្ថែម និងតម្លៃគ្រប់គ្រងដោយបុគ្គលិកភោជនីយដ្ឋាន', 'ការភ្ជាប់ SaatMoney សម្រាប់ការទូទាត់ KHQR', 'ការផ្ទៀងផ្ទាត់ webhook ដែលមានហត្ថលេខា និងការផ្សះផ្សាការទូទាត់តាមកាលកំណត់', 'API គ្រប់គ្រងតួនាទីបុគ្គលិក និងការកំណត់បង្កាន់ដៃ ដែលមានឯកសារក្នុង Swagger'],
        ordering: 'អតិថិជនស្កេនកូដ QR របស់ភោជនីយដ្ឋាន មើលម៉ឺនុយ ជ្រើសជម្រើសបន្ថែម និងកែសម្រួលការកុម្ម៉ង់។ ពួកគេពិនិត្យកន្ត្រក បញ្ជាទិញជាភ្ញៀវ ជ្រើសការទូទាត់ KHQR ហើយអាចត្រឡប់មកមើលប្រវត្តិការកុម្ម៉ង់វិញបានដោយមិនចាំបាច់បង្កើតគណនី។',
        merchant: 'បុគ្គលិកភោជនីយដ្ឋានប្រើទម្រង់ Next.js ដើម្បីបង្កើតមុខម្ហូប រៀបចំជម្រើសបន្ថែមជាក្រុម និងកំណត់តម្លៃ។ ខ្ញុំក៏បានបង្កើត API សម្រាប់គ្រប់គ្រងតួនាទីបុគ្គលិក និងការកំណត់បង្កាន់ដៃ ដើម្បីឱ្យភោជនីយដ្ឋាននីមួយៗកំណត់បានថានរណាអាចគ្រប់គ្រងម៉ឺនុយ និងរបៀបបង្ហាញបង្កាន់ដៃ។',
        payments: 'ខ្ញុំបានភ្ជាប់ SaatMoney សម្រាប់ការទូទាត់ KHQR។ មុននឹងទុកចិត្តលើការជូនដំណឹងទូទាត់ ផ្នែកខាងក្រោយផ្ទៀងផ្ទាត់ហត្ថលេខានៃ webhook។ នៅពេលការបញ្ជាក់មកយឺត ហើយប្រតិបត្តិការនៅរង់ចាំ ការពិនិត្យតាមកាលកំណត់ផ្សះផ្សាស្ថានភាពប្រតិបត្តិការជាមួយអ្នកផ្តល់សេវាទូទាត់ ដើម្បីកុំឱ្យការកុម្ម៉ង់ជាប់គាំងដោយមិនបានបញ្ជាក់។',
        challenges: 'ការជូនដំណឹងបញ្ជាក់ការទូទាត់អាចមកយឺត ធ្វើឱ្យប្រតិបត្តិការនៅរង់ចាំ ទោះបីអតិថិជនបានបង់ប្រាក់រួចក៏ដោយ។ លំហូរការកុម្ម៉ង់ក៏ត្រូវរក្សាភាពងាយស្រួលសម្រាប់ភ្ញៀវ ខណៈផ្តល់ឱ្យបុគ្គលិកភោជនីយដ្ឋានការគ្រប់គ្រងមុខម្ហូប ជម្រើសបន្ថែម និងតម្លៃ។',
        solution: 'ខ្ញុំបានផ្ទៀងផ្ទាត់ការជូនដំណឹង SaatMoney ដែលមានហត្ថលេខា មុននឹងធ្វើបច្ចុប្បន្នភាពប្រតិបត្តិការ និងបានអនុវត្តការពិនិត្យតាមកាលកំណត់ដើម្បីផ្សះផ្សាប្រតិបត្តិការរង់ចាំជាមួយអ្នកផ្តល់សេវា។ សម្រាប់ការគ្រប់គ្រងម៉ឺនុយ ខ្ញុំបានបង្កើត NestJS API និងទម្រង់ Next.js សម្រាប់មុខម្ហូប ជម្រើសបន្ថែម និងតម្លៃ ព្រមទាំង API សម្រាប់តួនាទីបុគ្គលិក និងការកំណត់បង្កាន់ដៃដែលមានឯកសារក្នុង Swagger។',
        results: 'អតិថិជនអាចមើលម៉ឺនុយភោជនីយដ្ឋាន ជ្រើសរើសការកុម្ម៉ង់ និងបញ្ជាទិញដោយមិនបាច់បង្កើតគណនី។ បុគ្គលិកភោជនីយដ្ឋានអាចគ្រប់គ្រងមុខម្ហូប ជម្រើសបន្ថែម តម្លៃ តួនាទី និងការកំណត់បង្កាន់ដៃ។ នៅពេលការបញ្ជាក់ទូទាត់មកយឺត កម្មវិធីអាចពិនិត្យស្ថានភាពប្រតិបត្តិការ និងផ្សះផ្សាវា ជំនួសឱ្យការទុកឱ្យការកុម្ម៉ង់ជាប់រង់ចាំជារៀងរហូត។',
        lessons: 'ការជូនដំណឹងទូទាត់មកពីអ្នកផ្តល់សេវាខាងក្រៅ ហើយមិនអាចសន្មតថាមកភ្លាមៗ ឬមកតែម្តងបានទេ។ ត្រូវផ្ទៀងផ្ទាត់ហត្ថលេខា រក្សាស្ថានភាពប្រតិបត្តិការឱ្យច្បាស់លាស់ និងផ្តល់ផ្លូវផ្សះផ្សាសម្រាប់ការទូទាត់ដែលនៅរង់ចាំ។ ខ្ញុំក៏បានរៀនរចនាឧបករណ៍អាជីវករតាមរបៀបដែលបុគ្គលិកភោជនីយដ្ឋានពិតជាកំណត់ជម្រើសបន្ថែម និងតម្លៃម៉ឺនុយ។',
        architectureNote: 'ទិដ្ឋភាពគំនិតផ្អែកលើការអនុវត្តដែលបានកត់ត្រា។ កាតនីមួយៗបង្ហាញក្រុមតួនាទី មិនមែនប្លង់ដាក់ប្រើប្រាស់ពេញលេញទេ។',
        decisions: [
          'ផ្ទៀងផ្ទាត់ហត្ថលេខា webhook របស់ SaatMoney មុននឹងទទួលយកការជូនដំណឹងទូទាត់។',
          'រក្សាការបញ្ជាទិញជាភ្ញៀវដោយមិនបង្កើតគណនី ប៉ុន្តែអតិថិជននៅតែអាចមើលប្រវត្តិការកុម្ម៉ង់បាន។',
          'ផ្សះផ្សាប្រតិបត្តិការ KHQR ដែលរង់ចាំតាមកាលកំណត់ ជំនួសឱ្យការពឹងតែលើ webhook ប៉ុណ្ណោះ។'
        ]
      }
    }
  },
  {
    id: 'cookie-shop',
    title: 'Cookie Shop Storefront',
    titleKm: 'ហាងខូគីអនឡាញ',
    category: 'full-stack',
    featured: true,
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Prisma', 'PostgreSQL', 'Telegram', 'Vitest'],
    description: {
      en: 'A bilingual storefront lets shoppers browse cookies, place orders and check payment status. Next.js and Prisma support the storefront and shop admin, with Telegram notifying staff about orders and payment claims.',
      km: 'ហាងអនឡាញពីរភាសាអនុញ្ញាតឱ្យអតិថិជនមើលខូគី បញ្ជាទិញ និងពិនិត្យស្ថានភាពទូទាត់។ Next.js និង Prisma គាំទ្រទំព័រហាង និងផ្ទាំងអ្នកគ្រប់គ្រង ខណៈ Telegram ជូនដំណឹងបុគ្គលិកអំពីការបញ្ជាទិញ និងសំណើបញ្ជាក់ការទូទាត់។'
    },
    details: {
      en: {
        overview: 'The Next.js app serves the Khmer and English storefront, checkout, API routes and authenticated admin. PostgreSQL stores products and categories, orders and line items, and shop settings through Prisma. Order records distinguish fulfillment and payment status.',
        problem: 'A single shop needs a bilingual catalog and a way to collect orders online while letting staff confirm payments and manage fulfillment.',
        features: ['Khmer and English product browsing and checkout', 'Cart, pickup or delivery selection, and order submission', 'Telegram alerts for orders and payment claims', 'Order payment status and manual verification', 'Web admin for products and shop operations'],
        role: 'I implemented product management, including deletion and tests, and updated storefront dark-mode colors to use shared theme tokens. I also integrated payment-flow changes.',
        challenges: 'A customer’s payment claim and the shop’s confirmation are distinct steps. The API records a claim as a conditional state transition and notifies staff while keeping it separate from a verified payment.',
        context: 'A private, bilingual cookie shop. One Next.js application serves the Khmer and English storefront, checkout, API routes, and an authenticated admin. The source code is private.',
        architectureNote: 'Conceptual view based on the documented implementation. Cards group related responsibilities; they are not a deployment topology.',
        decisions: [
          'Use one Next.js application for the storefront, checkout, API routes, and authenticated admin.',
          'Store products, categories, orders, line items, and shop settings in PostgreSQL through Prisma.',
          'Record a customer payment claim as a conditional state transition and keep it separate from staff-confirmed payment.'
        ],
        testing: 'I implemented product management, including deletion, and added tests for that behavior with the project’s Vitest setup.',
        deepDives: [
          {
            title: 'A payment claim is not a payment confirmation',
            challenge: 'A customer’s payment claim and the shop’s confirmation are two different events.',
            why: 'If a claim were treated as confirmed payment, unpaid orders could look settled.',
            constraints: 'The API must record the claim, alert staff, and keep confirmation as a manual staff decision.',
            approach: 'Accept a claim only when the order is in a valid state, notify staff through Telegram, and store confirmation separately.',
            implementation: 'The API records the claim as a conditional state transition and notifies staff; I integrated payment-flow changes around this behavior.',
            outcome: 'Claims never count as verified payments, and staff know when a customer has reported paying.',
            lessons: 'Name and store states after what is actually known.'
          }
        ]
      },
      km: {
        overview: 'កម្មវិធី Next.js ផ្តល់ទំព័រហាងជាភាសាខ្មែរ និងអង់គ្លេស ទំព័របញ្ចប់ការបញ្ជាទិញ API និងផ្ទាំងគ្រប់គ្រងដែលតម្រូវឱ្យចូលគណនី។ PostgreSQL រក្សាទុកផលិតផល ប្រភេទផលិតផល ការបញ្ជាទិញ មុខទំនិញក្នុងការបញ្ជាទិញ និងការកំណត់ហាងតាមរយៈ Prisma។ កំណត់ត្រាការបញ្ជាទិញបែងចែកស្ថានភាពទូទាត់ និងស្ថានភាពរៀបចំទំនិញ។',
        problem: 'ហាងត្រូវការបញ្ជីទំនិញពីរភាសា និងវិធីទទួលការបញ្ជាទិញតាមអនឡាញ ដែលអនុញ្ញាតឱ្យបុគ្គលិកបញ្ជាក់ការទូទាត់ និងគ្រប់គ្រងការរៀបចំទំនិញ។',
        features: ['មើលផលិតផល និងបញ្ចប់ការបញ្ជាទិញជាភាសាខ្មែរ ឬអង់គ្លេស', 'កន្ត្រក ជម្រើសមកយកឬដឹកជញ្ជូន និងការផ្ញើការបញ្ជាទិញ', 'សារជូនដំណឹងតាម Telegram អំពីការបញ្ជាទិញ និងសំណើបញ្ជាក់ការទូទាត់', 'តាមដានស្ថានភាពទូទាត់ និងផ្ទៀងផ្ទាត់ដោយបុគ្គលិក', 'ផ្ទាំងគ្រប់គ្រងផលិតផល និងប្រតិបត្តិការហាង'],
        role: 'ខ្ញុំបានអនុវត្តមុខងារគ្រប់គ្រងផលិតផល រួមទាំងការលុប និងតេស្ត ហើយកែពណ៌របៀបងងឹតរបស់ទំព័រហាងឱ្យប្រើតម្លៃពណ៌រួម។ ខ្ញុំក៏បានបញ្ចូលការកែប្រែលំហូរទូទាត់ផងដែរ។',
        challenges: 'ការរាយការណ៍ថាបានទូទាត់ដោយអតិថិជន និងការបញ្ជាក់ដោយហាងជាជំហានដាច់ពីគ្នា។ API កត់ត្រាសំណើតាមលក្ខខណ្ឌនៃស្ថានភាពបច្ចុប្បន្ន និងជូនដំណឹងបុគ្គលិក ខណៈការទូទាត់នៅតែរង់ចាំការផ្ទៀងផ្ទាត់។',
        context: 'ហាងខូគីឯកជនពីរភាសា។ កម្មវិធី Next.js តែមួយបម្រើទំព័រហាងខ្មែរ និងអង់គ្លេស ការបញ្ចប់ការបញ្ជាទិញ API និងផ្ទាំងគ្រប់គ្រងដែលត្រូវចូលគណនី។ កូដប្រភពជាកូដឯកជន។',
        architectureNote: 'ទិដ្ឋភាពគំនិតផ្អែកលើការអនុវត្តដែលបានកត់ត្រា។ កាតនីមួយៗបង្ហាញក្រុមតួនាទី មិនមែនប្លង់ដាក់ប្រើប្រាស់ពេញលេញទេ។',
        decisions: [
          'ប្រើកម្មវិធី Next.js តែមួយសម្រាប់ទំព័រហាង ការបញ្ចប់ការបញ្ជាទិញ API និងផ្ទាំងគ្រប់គ្រងដែលត្រូវចូលគណនី។',
          'រក្សាទុកផលិតផល ប្រភេទផលិតផល ការបញ្ជាទិញ មុខទំនិញ និងការកំណត់ហាងក្នុង PostgreSQL តាមរយៈ Prisma។',
          'កត់ត្រាការរាយការណ៍ទូទាត់របស់អតិថិជនជាការផ្លាស់ប្តូរស្ថានភាពតាមលក្ខខណ្ឌ ហើយបែងចែកវាពីការទូទាត់ដែលបុគ្គលិកបានបញ្ជាក់។'
        ],
        testing: 'ខ្ញុំបានអនុវត្តមុខងារគ្រប់គ្រងផលិតផល រួមទាំងការលុប និងបានបន្ថែមតេស្តសម្រាប់ឥរិយាបថនោះដោយប្រើ Vitest របស់គម្រោង។',
        deepDives: [
          {
            title: 'ការរាយការណ៍ទូទាត់មិនមែនការបញ្ជាក់ទូទាត់ទេ',
            challenge: 'ការរាយការណ៍ទូទាត់របស់អតិថិជន និងការបញ្ជាក់របស់ហាងជាព្រឹត្តិការណ៍ពីរផ្សេងគ្នា។',
            why: 'បើចាត់ទុកការរាយការណ៍ថាជាការទូទាត់ដែលបានបញ្ជាក់ ការបញ្ជាទិញដែលមិនទាន់បង់ប្រាក់អាចមើលទៅដូចជាបានសងរួច។',
            constraints: 'API ត្រូវកត់ត្រាការរាយការណ៍ ជូនដំណឹងបុគ្គលិក ហើយរក្សាការបញ្ជាក់ជាការសម្រេចដោយបុគ្គលិក។',
            approach: 'ទទួលយកការរាយការណ៍តែពេលការបញ្ជាទិញស្ថិតក្នុងស្ថានភាពត្រឹមត្រូវ ជូនដំណឹងបុគ្គលិកតាម Telegram និងរក្សាការបញ្ជាក់ដាច់ដោយឡែក។',
            implementation: 'API កត់ត្រាការរាយការណ៍ជាការផ្លាស់ប្តូរស្ថានភាពតាមលក្ខខណ្ឌ និងជូនដំណឹងបុគ្គលិក។ ខ្ញុំបានបញ្ចូលការកែប្រែលំហូរទូទាត់ជុំវិញឥរិយាបថនេះ។',
            outcome: 'ការរាយការណ៍មិនត្រូវបានរាប់ជាការទូទាត់ដែលបានផ្ទៀងផ្ទាត់ ហើយបុគ្គលិកដឹងនៅពេលអតិថិជនរាយការណ៍ថាបានបង់ប្រាក់។',
            lessons: 'ដាក់ឈ្មោះ និងរក្សាទុកស្ថានភាពទៅតាមអ្វីដែលពិតជាដឹង។'
          }
        ]
      }
    }
  },
  {
    id: 'tour-map',
    title: 'Interactive Tour Map',
    titleKm: 'ផែនទីដំណើរកម្សាន្តអន្តរកម្ម',
    category: 'full-stack',
    stack: ['Next.js', 'TypeScript', 'Prisma', 'Leaflet'],
    description: {
      en: 'A map-first prototype helps travelers explore tours by location before viewing details or submitting a booking. The same Next.js app includes an editor for tour operators, with Prisma handling persistence.',
      km: 'គំរូកម្មវិធីនេះប្រើផែនទីជាចម្បង ដើម្បីឱ្យអ្នកធ្វើដំណើរស្វែងរកដំណើរកម្សាន្តតាមទីតាំង មុននឹងមើលព័ត៌មាន ឬផ្ញើការកក់។ កម្មវិធី Next.js ដដែលមានផ្នែកកែសម្រួលសម្រាប់អ្នករៀបចំដំណើរកម្សាន្ត និងប្រើ Prisma សម្រាប់រក្សាទុកទិន្នន័យ។'
    },
    details: {
      en: {
        overview: 'This prototype keeps the public map, tour detail and booking screens alongside an admin editor. Leaflet components handle browsing and location selection. The Prisma schema defines the tours and booking records.',
        problem: 'A location-based view makes it easier to decide which tours fit a trip, and operators need a way to place each listing accurately on the map.',
        features: ['Map browsing with markers and location search', 'Tour details and a tour-specific booking form', 'Admin creation and editing with a location picker'],
        role: 'I created the initial scaffold and implemented the map browse view, admin editor and booking flow on the feature branch.',
        challenges: 'The browsing map and editor serve different tasks. The implementation separates the shared map components from browsing markers and location-picking controls.'
      },
      km: {
        overview: 'គំរូនេះដាក់ផែនទីសាធារណៈ ទំព័រព័ត៌មាន និងទម្រង់កក់ក្នុងកម្មវិធីតែមួយជាមួយផ្នែកកែសម្រួលសម្រាប់អ្នកគ្រប់គ្រង។ សមាសភាគ Leaflet គ្រប់គ្រងការរុករកផែនទី និងការជ្រើសទីតាំង។ គ្រោងទិន្នន័យ Prisma កំណត់កំណត់ត្រាដំណើរកម្សាន្ត និងការកក់។',
        problem: 'ការមើលតាមទីតាំងជួយអ្នកធ្វើដំណើរសម្រេចថាដំណើរកម្សាន្តណាសមនឹងផែនការរបស់ពួកគេ។ អ្នករៀបចំក៏ត្រូវការវិធីដាក់ទីតាំងដំណើរកម្សាន្តនីមួយៗឱ្យបានត្រឹមត្រូវលើផែនទី។',
        features: ['រុករកផែនទីដោយប្រើសញ្ញាសម្គាល់ និងការស្វែងរកទីតាំង', 'ទំព័រព័ត៌មាន និងទម្រង់កក់សម្រាប់ដំណើរកម្សាន្តនីមួយៗ', 'បង្កើត និងកែព័ត៌មានតាមផ្ទាំងគ្រប់គ្រងដែលមានឧបករណ៍ជ្រើសទីតាំង'],
        role: 'ខ្ញុំបានបង្កើតគ្រោងកម្មវិធីដំបូង និងអនុវត្តការរុករកផែនទី ផ្នែកកែសម្រួលសម្រាប់អ្នកគ្រប់គ្រង និងលំហូរកក់នៅលើសាខាអភិវឌ្ឍមុខងារ។',
        challenges: 'ផែនទីសម្រាប់រុករក និងផែនទីសម្រាប់កែព័ត៌មានមានការប្រើប្រាស់ខុសគ្នា។ កម្មវិធីបំបែកសមាសភាគផែនទីរួមចេញពីសញ្ញាសម្គាល់សម្រាប់រុករក និងឧបករណ៍ជ្រើសទីតាំង។'
      }
    }
  },
  {
    id: 'web-engineering-labs',
    title: 'Web Engineering Labs',
    titleKm: 'លំហាត់វិស្វកម្មគេហទំព័រ',
    category: 'coursework',
    stack: ['NestJS', 'TypeScript', 'TypeORM', 'SQLite', 'GraphQL', 'Vue', 'Hasura', 'Playwright'],
    description: {
      en: 'A series of course labs covering a receipt API, order notifications, a GraphQL product catalog, a Vue task list and automated storefront tests. Each exercise isolates a different part of a web system, from storage and API design through frontend state and browser testing.',
      km: 'ស៊េរីលំហាត់នេះរួមមាន API សម្រាប់បង្កាន់ដៃ ការជូនដំណឹងអំពីការបញ្ជាទិញ បញ្ជីផលិតផល GraphQL បញ្ជីភារកិច្ច Vue និងតេស្តស្វ័យប្រវត្តិសម្រាប់ហាងអនឡាញ។ លំហាត់នីមួយៗផ្តោតលើផ្នែកផ្សេងគ្នានៃប្រព័ន្ធគេហទំព័រ ចាប់ពីការផ្ទុកទិន្នន័យ និងការរចនា API ដល់ស្ថានភាពទំព័រ និងតេស្តក្នុងកម្មវិធីរុករក។'
    },
    details: {
      en: {
        overview: 'The exercises are maintained on separate branches. The NestJS labs include a SQLite receipt model, in-memory order processing with notifications, and TypeORM product and category models exposed through GraphQL. A separate Vue lab uses Hasura GraphQL for tasks, and the Playwright lab exercises a demo shopping flow.',
        problem: 'These labs make it possible to study persistence, event handling, client data and browser verification in small, focused applications.',
        features: ['Receipt creation, lookup, partial updates and deletion', 'Order lifecycle events and notifications', 'Product and category GraphQL operations in schema-first and code-first exercises', 'Vue task list with GraphQL queries, mutations and a subscription', 'Playwright coverage for cart, checkout and missing checkout information'],
        role: 'I submitted the receipt and order labs, implemented the schema-first and code-first GraphQL exercises, and added the Vue/Hasura and Playwright exercises.',
        challenges: 'Receipt edits update only fields supplied by the caller. The GraphQL lab demonstrates two ways to define the same kind of product and category API, through an explicit schema or decorated TypeScript classes.'
      },
      km: {
        overview: 'លំហាត់នីមួយៗស្ថិតនៅសាខាដាច់ដោយឡែក។ លំហាត់ NestJS រួមមានគំរូបង្កាន់ដៃក្នុង SQLite ការដំណើរការការបញ្ជាទិញក្នុងអង្គចងចាំជាមួយការជូនដំណឹង និងគំរូផលិតផលនិងប្រភេទទំនិញក្នុង TypeORM ដែលអាចប្រើតាម GraphQL។ លំហាត់ Vue ដាច់ដោយឡែកប្រើ Hasura GraphQL សម្រាប់ភារកិច្ច ហើយលំហាត់ Playwright សាកល្បងលំហូរទិញទំនិញក្នុងកម្មវិធីគំរូ។',
        problem: 'លំហាត់ទាំងនេះជួយអនុវត្តការរក្សាទុកទិន្នន័យ ការដោះស្រាយព្រឹត្តិការណ៍ ការគ្រប់គ្រងទិន្នន័យនៅផ្នែកអតិថិជន និងការផ្ទៀងផ្ទាត់ក្នុងកម្មវិធីរុករក តាមរយៈកម្មវិធីតូចៗដែលមានគោលដៅច្បាស់លាស់។',
        features: ['បង្កើត ស្វែងរក កែសម្រួលផ្នែកខ្លះ និងលុបបង្កាន់ដៃ', 'ព្រឹត្តិការណ៍ និងការជូនដំណឹងតាមដំណាក់កាលនៃការបញ្ជាទិញ', 'ប្រតិបត្តិការ GraphQL សម្រាប់ផលិតផល និងប្រភេទទំនិញក្នុងលំហាត់ schema-first និង code-first', 'បញ្ជីភារកិច្ច Vue ដែលមាន GraphQL query, mutation និង subscription', 'តេស្ត Playwright សម្រាប់កន្ត្រក ការបញ្ចប់ការបញ្ជាទិញ និងករណីព័ត៌មានមិនគ្រប់គ្រាន់'],
        role: 'ខ្ញុំបានដាក់ស្នើលំហាត់បង្កាន់ដៃ និងការបញ្ជាទិញ អនុវត្តលំហាត់ GraphQL ទាំង schema-first និង code-first និងបន្ថែមលំហាត់ Vue, Hasura និង Playwright។',
        challenges: 'ការកែបង្កាន់ដៃប្តូរតែវាលដែលមានក្នុងសំណើប៉ុណ្ណោះ។ លំហាត់ GraphQL បង្ហាញវិធីពីរដើម្បីកំណត់ API ប្រភេទដូចគ្នាសម្រាប់ផលិតផល និងប្រភេទទំនិញ ដោយប្រើ schema ដោយផ្ទាល់ ឬថ្នាក់ TypeScript ដែលមាន decorator។'
      }
    }
  },
  {
    id: 'ci-lab',
    title: 'Jenkins Build and Test Lab',
    titleKm: 'លំហាត់ Build និងធ្វើតេស្តដោយ Jenkins',
    category: 'devops',
    stack: ['Jenkins', 'Docker Compose', 'Laravel', 'Vue', 'Spring Boot'],
    description: {
      en: 'A CI lab that uses Docker Compose to model a Jenkins controller and a separate build agent. The included pipeline installs dependencies and runs tests for a Laravel and Vue example app.',
      km: 'លំហាត់ CI នេះប្រើ Docker Compose ដើម្បីរៀបចំ Jenkins controller និង build agent ដាច់ពីគ្នា។ Pipeline ដំឡើង dependencies និងដំណើរការតេស្តសម្រាប់កម្មវិធីគំរូ Laravel និង Vue។'
    },
    details: {
      en: {
        overview: 'The lab includes a Compose configuration, a Laravel/Vue starter with a Jenkins pipeline, and a separate Spring Boot example. The deployment stage calls for an Ansible playbook. A working deployment has not been verified.',
        problem: 'A repeatable CI setup lets students test the same build steps in an agent environment instead of relying on commands run manually on each workstation.',
        features: ['Separate controller and agent services', 'Scripted dependency installation and application setup', 'Automated test stage for the Laravel example'],
        role: 'I submitted the lab configuration, the pipeline and the sample applications in the initial commit.',
        challenges: 'The lab separates build and test stages from deployment so each stage can be checked independently.'
      },
      km: {
        overview: 'លំហាត់នេះមានការកំណត់ Compose គ្រោងកម្មវិធី Laravel និង Vue ជាមួយ Jenkins pipeline និងកម្មវិធីគំរូ Spring Boot ដាច់ដោយឡែក។ ជំហានដាក់ឱ្យដំណើរការតម្រូវឱ្យមាន Ansible playbook។ ការដាក់ឱ្យដំណើរការជាក់ស្តែងនៅមិនទាន់បានផ្ទៀងផ្ទាត់។',
        problem: 'ការរៀបចំ CI ដែលអាចធ្វើឡើងវិញបានអនុញ្ញាតឱ្យសិស្សអនុវត្តជំហាន build ដូចគ្នាក្នុងបរិស្ថាន agent ដោយមិនចាំបាច់ដំណើរការពាក្យបញ្ជាដោយដៃលើកុំព្យូទ័រនីមួយៗ។',
        features: ['សេវា controller និង agent ដាច់ពីគ្នា', 'ស្គ្រីបសម្រាប់ដំឡើង dependencies និងរៀបចំកម្មវិធី', 'ជំហានធ្វើតេស្តស្វ័យប្រវត្តិសម្រាប់កម្មវិធីគំរូ Laravel'],
        role: 'ខ្ញុំបានដាក់ស្នើការកំណត់លំហាត់ pipeline និងកម្មវិធីគំរូនៅក្នុង commit ដំបូង។',
        challenges: 'លំហាត់នេះបែងចែកជំហាន build និងតេស្តចេញពីជំហានដាក់ឱ្យដំណើរការ ដើម្បីអាចពិនិត្យជំហាននីមួយៗដោយឡែក។'
      }
    }
  },
  {
    id: 'night-vision',
    title: 'Nighttime Traffic Sign Study',
    titleKm: 'ការសិក្សាអំពីការរកឃើញផ្លាកសញ្ញាចរាចរណ៍ពេលយប់',
    category: 'frontend',
    stack: ['Python', 'Streamlit', 'OpenCV'],
    detailStack: ['YOLO'],
    description: {
      en: 'An early computer-vision course project exploring whether image preprocessing could help detect traffic signs at night. The team built a Streamlit image preview and scripts to prepare training labels and compare image brightness.',
      km: 'គម្រោងដំបូងក្នុងមុខវិជ្ជាចក្ខុវិស័យកុំព្យូទ័រ សិក្សាថាតើការកែច្នៃរូបភាពជាមុនអាចជួយរកឃើញផ្លាកសញ្ញាចរាចរណ៍ពេលយប់ឬអត់។ ក្រុមបានបង្កើតផ្ទាំងមើលរូបភាពដោយ Streamlit និងស្គ្រីបសម្រាប់រៀបចំស្លាកទិន្នន័យបង្វឹក និងប្រៀបធៀបកម្រិតពន្លឺក្នុងរូបភាព។'
    },
    details: {
      en: {
        overview: 'The team set up a Streamlit image-upload interface and directories for data, preprocessing, training and evaluation. The experiment plan compares original images with contrast enhancement and a filtering-plus-enhancement workflow using YOLO. Inference and evaluation are still planned work.',
        problem: 'Low-light images make road signs harder to distinguish. The study asks whether preprocessing makes them easier for a detector to identify.',
        features: ['Upload and preview a nighttime road image', 'Validate uploaded files and normalize decoded images to RGB', 'Convert dataset annotations to YOLO labels', 'Calculate grayscale brightness statistics and generate histograms'],
        role: 'I initialized the team repository and sprint backlog, contributed to the detector-choice documentation, and integrated the upload view and annotation conversion work.'
      },
      km: {
        overview: 'ក្រុមបានបង្កើតផ្ទាំងបង្ហោះរូបភាពដោយ Streamlit និងរៀបចំថតសម្រាប់ទិន្នន័យ ការកែច្នៃមុន ការបង្វឹក និងការវាយតម្លៃ។ ផែនការពិសោធន៍ប្រើ YOLO ដើម្បីប្រៀបធៀបរូបភាពដើម រូបភាពបង្កើនភាពផ្ទុយ និងរូបភាពដែលឆ្លងកាត់តម្រងមុនពេលបង្កើនភាពផ្ទុយ។ ការបញ្ចូលម៉ូដែលឱ្យទស្សន៍ទាយ និងការវាយតម្លៃនៅស្ថិតក្នុងផែនការ។',
        problem: 'នៅក្នុងរូបភាពដែលមានពន្លឺតិច ផ្លាកសញ្ញាចរាចរណ៍ពិបាកសម្គាល់។ ការសិក្សានេះស្វែងយល់ថាតើការកែច្នៃមុនអាចជួយម៉ូដែលរកឃើញសញ្ញាបានងាយជាងមុនឬអត់។',
        features: ['បង្ហោះ និងមើលរូបភាពផ្លូវពេលយប់', 'ផ្ទៀងផ្ទាត់ឯកសារដែលបានបង្ហោះ និងបម្លែងរូបភាពទៅជា RGB', 'បម្លែងស្លាកសម្គាល់ក្នុងសំណុំទិន្នន័យទៅជាស្លាក YOLO', 'គណនាស្ថិតិកម្រិតពន្លឺនៃរូបភាពប្រផេះ និងបង្កើតអ៊ីស្តូក្រាម'],
        role: 'ខ្ញុំបានបង្កើតឃ្លាំងកូដក្រុម រៀបចំបញ្ជីការងារតាមវគ្គ រួមចំណែកក្នុងឯកសារជ្រើសរើសម៉ូដែល និងបញ្ចូលការងារផ្ទាំងបង្ហោះរូបភាពនិងការបម្លែងស្លាកសម្គាល់។'
      }
    }
  },
  {
    id: 'git-course-notes',
    title: 'Version Control Course Notes',
    titleKm: 'កំណត់ត្រាមេរៀនគ្រប់គ្រងកំណែកូដ',
    category: 'coursework',
    stack: ['Git', 'Java'],
    description: {
      en: 'Introductory programming-environment notes for students learning how teams share, track and assign code changes. The notes document course expectations and include a small Java example.',
      km: 'កំណត់ត្រាណែនាំអំពីបរិស្ថានសរសេរកម្មវិធី សម្រាប់សិស្សរៀនពីរបៀបចែករំលែក តាមដាន និងបែងចែកការកែប្រែកូដក្នុងក្រុម។ ឯកសារពន្យល់ពីការរំពឹងទុកក្នុងមុខវិជ្ជា និងមានឧទាហរណ៍ Java ខ្លីមួយ។'
    },
    details: {
      en: {
        overview: 'The repository contains a student-facing README and Git attributes. The README introduces code sharing, version history, ownership and task division, and embeds a Java console example.',
        problem: 'Students preparing for their first group programming exercise need a reference for collaboration and version-control basics.',
        role: 'I initialized the repository and added the course README.'
      },
      km: {
        overview: 'ឃ្លាំងមាន README សម្រាប់សិស្ស និងការកំណត់ Git attributes។ README ណែនាំពីការចែករំលែកកូដ ប្រវត្តិកំណែ អ្នកទទួលខុសត្រូវលើកូដ និងការបែងចែកភារកិច្ច ព្រមទាំងមានឧទាហរណ៍ Java សម្រាប់ដំណើរការក្នុងកុងសូល។',
        problem: 'សិស្សដែលត្រៀមធ្វើលំហាត់សរសេរកម្មវិធីជាក្រុមលើកដំបូងត្រូវការឯកសារយោងអំពីកិច្ចសហការ និងមូលដ្ឋាននៃការគ្រប់គ្រងកំណែកូដ។',
        role: 'ខ្ញុំបានបង្កើតឃ្លាំងកូដ និងបន្ថែម README សម្រាប់មុខវិជ្ជា។'
      }
    }
  },
  {
    id: 'desktop-onboarding',
    title: 'GitHub Desktop Orientation',
    titleKm: 'លំហាត់ណែនាំ GitHub Desktop',
    category: 'coursework',
    stack: ['Git', 'GitHub', 'GitHub Desktop'],
    description: {
      en: 'A GitHub Desktop onboarding workspace for practicing the first repository workflow. Its single README guides a learner through making and saving a simple text edit.',
      km: 'លំហាត់ចាប់ផ្តើមប្រើ GitHub Desktop សម្រាប់សាកល្បងលំហូរការងារដំបូងជាមួយឃ្លាំងកូដ។ README តែមួយណែនាំអ្នករៀនឱ្យកែ និងរក្សាទុកអត្ថបទសាមញ្ញមួយ។'
    },
    details: {
      en: {
        overview: 'This orientation exercise contains the GitHub Desktop tutorial README and an initial commit. Its scope is the introductory file-editing exercise.',
        problem: 'A first-time GitHub Desktop user needs a small, low-risk workspace to practice editing a tracked file.',
        role: 'I created the initial commit containing the tutorial README.'
      },
      km: {
        overview: 'លំហាត់នេះមាន README របស់កម្មវិធីណែនាំ GitHub Desktop និង commit ដំបូង។ វាផ្តោតលើលំហាត់កែសម្រួលឯកសារសម្រាប់អ្នកចាប់ផ្តើម។',
        problem: 'អ្នកប្រើ GitHub Desktop លើកដំបូងត្រូវការកន្លែងសាកល្បងសាមញ្ញសម្រាប់ហាត់កែឯកសារដែល Git តាមដាន។',
        role: 'ខ្ញុំបានបង្កើត commit ដំបូងដែលមាន README របស់លំហាត់ណែនាំ។'
      }
    }
  }
].map((project) => ({ ...project, name: project.title, visibility: 'private', locked: true }));
