// All site content lives here. Edit this file to change text on any page.

export const company = {
  name: 'PrimeIt Solutions',
  tagline: 'Software · Hardware · Networking · Training',
  email: 'dev@primeitsolutions.tech',
  phone: '+237 679 647 659',
  // WhatsApp number in international format, digits only (no + or spaces).
  whatsapp: '237679647659',
  address: 'Molyko, Buea, Cameroon',
};

export const interests = ['Software', 'Hardware', 'Networking', 'Bootcamp', 'Crash Course', 'Other'];

/* ---------------------------------------------------------------- Services */
export const services = [
  {
    slug: 'software',
    title: 'Software Services',
    short: 'Custom software built around how your business really works.',
    icon: 'bi-code-slash',
    art: 'software',
    interest: 'Software',
    intro:
      'From a simple business website to a full management system, we design, build and support software that fits the way your organisation works, and train your team to use it.',
    offerings: [
      { icon: 'bi-window-stack', title: 'Web applications', text: 'Custom web apps and dashboards: booking, ordering, reporting and client portals.' },
      { icon: 'bi-phone', title: 'Mobile apps', text: 'Apps for Android and iOS that put your service in your customers’ hands.' },
      { icon: 'bi-building-gear', title: 'Business management systems', text: 'Inventory, point of sale, school, clinic and HR systems that replace paper and spreadsheets.' },
      { icon: 'bi-globe2', title: 'Websites & e-commerce', text: 'Fast, mobile-friendly company websites and online shops that are easy to update.' },
      { icon: 'bi-cloud-arrow-up', title: 'Hosting & domains', text: 'Domain names, hosting, business email and SSL set up and managed for you.' },
      { icon: 'bi-wrench-adjustable', title: 'Maintenance & support', text: 'Bug fixes, updates, backups and improvements after launch.' },
    ],
    goodFor: ['Small and growing businesses', 'Schools and training centres', 'Clinics and pharmacies', 'Shops and restaurants', 'Associations and NGOs'],
    related: 'full-stack-web-development',
  },
  {
    slug: 'hardware',
    title: 'Hardware Services',
    short: 'Reliable equipment, correctly chosen, installed and maintained.',
    icon: 'bi-pc-display',
    art: 'hardware',
    interest: 'Hardware',
    intro:
      'We supply, set up and repair the equipment your team depends on, and advise you on what to buy so you do not overspend or end up with the wrong machines.',
    offerings: [
      { icon: 'bi-laptop', title: 'Computers & laptops', text: 'Desktops, laptops and accessories matched to the work each person does.' },
      { icon: 'bi-tools', title: 'Repairs & upgrades', text: 'Diagnosis and repair, plus RAM, SSD and battery upgrades to extend a machine’s life.' },
      { icon: 'bi-printer', title: 'Printers & copiers', text: 'Supply, installation and servicing of printers, scanners and copiers.' },
      { icon: 'bi-camera-video', title: 'CCTV & security', text: 'Camera systems designed, installed and configured for remote viewing.' },
      { icon: 'bi-upc-scan', title: 'POS & barcode equipment', text: 'Tills, receipt printers and scanners set up to work with your software.' },
      { icon: 'bi-hdd', title: 'Data backup & recovery', text: 'Backup setup and help recovering files from failing drives.' },
    ],
    goodFor: ['Offices and agencies', 'Schools and computer labs', 'Shops and supermarkets', 'Clinics and pharmacies', 'Individuals and students'],
    related: 'networking-hardware-technician',
  },
  {
    slug: 'networking',
    title: 'Networking Services',
    short: 'Fast, secure networks for offices, schools and shops.',
    icon: 'bi-diagram-3',
    art: 'networking',
    interest: 'Networking',
    intro:
      'A good network is invisible: it just works. We plan, install and look after wired and wireless networks so your people, devices and cameras stay connected and protected.',
    offerings: [
      { icon: 'bi-wifi', title: 'Wi-Fi design & installation', text: 'Coverage planned for your building so there are no dead spots or dropouts.' },
      { icon: 'bi-ethernet', title: 'Structured cabling', text: 'Neat, labelled, tested cabling for offices, labs and new buildings.' },
      { icon: 'bi-router', title: 'Routers, switches & firewalls', text: 'Supply and configuration of business-grade network equipment.' },
      { icon: 'bi-shield-lock', title: 'Network security', text: 'Firewalls, guest-network separation, VPN and safe remote access.' },
      { icon: 'bi-speedometer2', title: 'Internet & links', text: 'Help choosing and setting up internet connections and failover.' },
      { icon: 'bi-search', title: 'Audits & troubleshooting', text: 'Find and fix slow, unreliable or insecure networks.' },
    ],
    goodFor: ['Offices and co-working spaces', 'Schools and universities', 'Hotels and restaurants', 'Shops with several branches', 'Clinics and hospitals'],
    related: 'home-office-networking',
  },
];

/* -------------------------------------------------------- Academy courses */
export const courses = [
  // ---- Bootcamps
  {
    slug: 'full-stack-web-development',
    type: 'Bootcamp',
    title: 'Full-Stack Web Development Bootcamp',
    duration: '12 weeks',
    level: 'Beginner to job-ready',
    art: 'training',
    summary: 'Learn to design, build and publish complete web applications, from the page to the server and database.',
    outcomes: ['Build responsive websites with HTML, CSS and Bootstrap', 'Write JavaScript and Node.js back-ends', 'Work with databases and APIs', 'Finish with a portfolio project you can show employers'],
    audience: 'Career changers, graduates and self-taught beginners who want a structured, hands-on path into web development.',
    requirements: 'A laptop and a willingness to practise daily. No coding experience needed.',
    curriculum: [
      { title: 'Web foundations', weeks: 'Weeks 1-2', topics: ['HTML structure and forms', 'CSS layout, flexbox and grid', 'Git and GitHub basics'] },
      { title: 'JavaScript and problem solving', weeks: 'Weeks 3-5', topics: ['Variables, functions and data structures', 'The DOM and events', 'Debugging and clean code'] },
      { title: 'Front-end with Bootstrap', weeks: 'Weeks 6-7', topics: ['Responsive design', 'Bootstrap components', 'Accessibility and performance'] },
      { title: 'Back-end with Node.js', weeks: 'Weeks 8-9', topics: ['Express routes and templates', 'Forms and validation', 'Sending email'] },
      { title: 'Databases and APIs', weeks: 'Week 10', topics: ['Storing and querying data', 'Building and using APIs', 'Authentication basics'] },
      { title: 'Capstone project', weeks: 'Weeks 11-12', topics: ['Plan and build a real project', 'Deploy it online', 'Present your work'] },
    ],
  },
  {
    slug: 'networking-hardware-technician',
    type: 'Bootcamp',
    title: 'Networking & Hardware Technician Bootcamp',
    duration: '8 weeks',
    level: 'Beginner to technician',
    art: 'hardware',
    summary: 'Get hands-on with computers and networks: assemble, repair, cable, configure and troubleshoot.',
    outcomes: ['Assemble, upgrade and repair computers', 'Install and troubleshoot operating systems', 'Plan, cable and configure a small office network', 'Diagnose common hardware and network faults'],
    audience: 'Aspiring IT technicians, school leavers and anyone who wants practical skills for IT support work.',
    requirements: 'No experience needed. Curiosity and a willingness to work with your hands.',
    curriculum: [
      { title: 'PC hardware and assembly', weeks: 'Weeks 1-2', topics: ['Components and how they work together', 'Building a PC step by step', 'Upgrades and safe handling'] },
      { title: 'Operating systems and troubleshooting', weeks: 'Week 3', topics: ['Installing Windows and Linux', 'Drivers and updates', 'A fault-finding method'] },
      { title: 'Networking fundamentals', weeks: 'Weeks 4-5', topics: ['IP addressing and the OSI model', 'DNS, DHCP and routing basics', 'Wired and wireless standards'] },
      { title: 'LAN, Wi-Fi and cabling', weeks: 'Week 6', topics: ['Terminating and testing cable', 'Access point setup', 'Switch configuration'] },
      { title: 'Routers, security and support', weeks: 'Week 7', topics: ['Router and firewall basics', 'Securing a network', 'Customer support skills'] },
      { title: 'Capstone: small office network', weeks: 'Week 8', topics: ['Design and quote a network', 'Build and test it', 'Document and present'] },
    ],
  },
  // ---- Crash courses
  {
    slug: 'web-basics-html-css',
    type: 'Crash Course',
    title: 'Web Basics: HTML & CSS',
    duration: '1 week',
    level: 'Beginner',
    art: 'crash',
    summary: 'Build and publish your first responsive web page in a week.',
    outcomes: ['Structure a page with HTML', 'Style and lay it out with CSS', 'Make it work on phones', 'Publish it online'],
    audience: 'Complete beginners and business owners who want to understand how websites are made.',
    requirements: 'A laptop. No experience needed.',
    curriculum: [{ title: 'What you will cover', weeks: '1 week', topics: ['HTML elements and forms', 'CSS box model and flexbox', 'Responsive layouts', 'Publishing a site'] }],
  },
  {
    slug: 'javascript-essentials',
    type: 'Crash Course',
    title: 'JavaScript Essentials',
    duration: '2 weeks',
    level: 'Beginner to intermediate',
    art: 'crash',
    summary: 'Learn the language of the web and add real interactivity to your pages.',
    outcomes: ['Write and read JavaScript confidently', 'Work with the DOM and events', 'Fetch and display data', 'Debug common problems'],
    audience: 'Learners who know basic HTML and CSS and want to make pages interactive.',
    requirements: 'Basic HTML and CSS, or our Web Basics crash course.',
    curriculum: [{ title: 'What you will cover', weeks: '2 weeks', topics: ['Variables, functions and loops', 'Arrays and objects', 'DOM manipulation and events', 'Fetching data from APIs'] }],
  },
  {
    slug: 'computer-maintenance-repair',
    type: 'Crash Course',
    title: 'Computer Maintenance & Repair',
    duration: '1 week',
    level: 'Beginner',
    art: 'crash',
    summary: 'Keep computers running and fix the most common faults yourself.',
    outcomes: ['Open and clean a computer safely', 'Replace RAM, drives and batteries', 'Reinstall an operating system', 'Diagnose slow and failing machines'],
    audience: 'Computer owners, office staff and anyone starting out in IT support.',
    requirements: 'None.',
    curriculum: [{ title: 'What you will cover', weeks: '1 week', topics: ['Components and safe handling', 'Upgrades and replacements', 'Operating system installation', 'Troubleshooting method'] }],
  },
  {
    slug: 'home-office-networking',
    type: 'Crash Course',
    title: 'Home & Office Networking',
    duration: '1 week',
    level: 'Beginner',
    art: 'crash',
    summary: 'Understand networks and set up reliable Wi-Fi for a home or small office.',
    outcomes: ['Understand IP addresses, routers and switches', 'Set up and secure a Wi-Fi network', 'Share printers and files', 'Fix common connection problems'],
    audience: 'Small business owners, office managers and beginners in IT.',
    requirements: 'None.',
    curriculum: [{ title: 'What you will cover', weeks: '1 week', topics: ['How networks work', 'Router and access point setup', 'Wi-Fi security', 'Troubleshooting connections'] }],
  },
  {
    slug: 'microsoft-office-productivity',
    type: 'Crash Course',
    title: 'Microsoft Office & Productivity',
    duration: '1 week',
    level: 'Beginner',
    art: 'crash',
    summary: 'Work faster with Word, Excel, PowerPoint and email.',
    outcomes: ['Write and format professional documents', 'Use Excel formulas and tables', 'Create clear presentations', 'Manage email and files efficiently'],
    audience: 'Students, job seekers and office staff.',
    requirements: 'Basic computer use.',
    curriculum: [{ title: 'What you will cover', weeks: '1 week', topics: ['Word documents and templates', 'Excel formulas, tables and charts', 'PowerPoint presentations', 'Email and file organisation'] }],
  },
  {
    slug: 'cybersecurity-awareness',
    type: 'Crash Course',
    title: 'Cybersecurity Awareness',
    duration: '3 days',
    level: 'Beginner',
    art: 'crash',
    summary: 'Protect yourself and your organisation from scams, malware and data loss.',
    outcomes: ['Spot phishing and common scams', 'Create and manage strong passwords', 'Secure devices and accounts', 'Back up data and respond to incidents'],
    audience: 'Staff teams, managers and anyone who uses a computer or phone for work.',
    requirements: 'None.',
    curriculum: [{ title: 'What you will cover', weeks: '3 days', topics: ['Phishing and social engineering', 'Passwords and two-factor sign-in', 'Safe devices and public Wi-Fi', 'Backups and what to do after an incident'] }],
  },
];

/* ----------------------------------------------------------- Shared pieces */
export const whyUs = [
  { icon: 'bi-layers', title: 'One team, three disciplines', text: 'Software, hardware and networking under one roof, so nothing falls between suppliers.' },
  { icon: 'bi-mortarboard', title: 'We teach what we do', text: 'Our trainers are working technicians who explain the why, not just the how.' },
  { icon: 'bi-geo-alt', title: 'Local and reachable', text: 'Based in Molyko, Buea. Call, WhatsApp or visit us.' },
  { icon: 'bi-receipt', title: 'Clear quotes', text: 'You know the scope, timeline and price before work starts.' },
];

export const process = [
  { title: 'Discover', text: 'We listen, ask questions and look at what you already have.' },
  { title: 'Plan', text: 'You get a clear scope, timeline and quote with no surprises.' },
  { title: 'Deliver', text: 'We build or install, test everything and hand it over properly.' },
  { title: 'Support', text: 'Training, maintenance and help when you need it.' },
];

export const values = [
  ['Quality first', 'Clean code, genuine hardware and properly tested networks.'],
  ['Transparent', 'Clear timelines, honest pricing, no surprises.'],
  ['Teaching mindset', 'We train people, so we explain what we do and why.'],
];

export const faqs = [
  { q: 'How do I get a quote?', a: 'Use the contact form, WhatsApp or call us. Tell us what you need and we will reply within one business day, usually after a short conversation or site visit.' },
  { q: 'How do I join a bootcamp or crash course?', a: 'Open the course page and click “Enrol interest”, or contact us on WhatsApp. We will confirm the next intake, fees and what to bring.' },
  { q: 'Which course should I choose?', a: 'Choose a bootcamp if you want a full skill set or a career change. Choose a crash course to learn one skill quickly. Not sure? Ask us and we will help you pick.' },
  { q: 'Can you help if I need software, hardware and networking?', a: 'Yes. That is the point of working with one team. We plan the whole job together so the systems fit each other.' },
];

export const coverFor = (category) =>
  ({ Software: 'software', Hardware: 'hardware', Networking: 'networking', Training: 'training' })[category] || 'software';
