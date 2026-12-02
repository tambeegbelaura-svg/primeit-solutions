export const company = {
  name: 'PrimeIt Solutions',
  tagline: 'Software · Hardware · Networking · Training',
  email: 'hello@primeitsolutions.com',
  phone: '+1 (555) 010-2030',
  // WhatsApp number in international format, digits only (no + or spaces).
  whatsapp: '237679647659',
  address: '123 Tech Avenue, Suite 400, Your City',
};

// Absolute "/#..." links work from every page, not just the home page.
export const navLinks = [
  { href: '/#services', label: 'Services' },
  { href: '/#training', label: 'Training' },
  { href: '/#about', label: 'About' },
  { href: '/blog', label: 'Blog', page: 'blog' },
  { href: '/#contact', label: 'Contact' },
];

export const services = [
  {
    art: 'software',
    title: 'Software Services',
    text: 'Custom software built around how your business really works.',
    items: ['Web & mobile app development', 'Business systems & automation', 'Website design & hosting', 'Maintenance & support'],
  },
  {
    art: 'hardware',
    title: 'Hardware Services',
    text: 'Reliable equipment, correctly chosen, installed and maintained.',
    items: ['Computer & laptop sales', 'Repairs & upgrades', 'Printer, CCTV & POS setup', 'Equipment maintenance plans'],
  },
  {
    art: 'networking',
    title: 'Networking Services',
    text: 'Fast, secure networks for offices, schools and shops.',
    items: ['LAN/Wi-Fi design & installation', 'Structured cabling', 'Routers, switches & firewalls', 'Network monitoring & security'],
  },
];

export const training = {
  bootcamps: [
    { art: 'training', title: 'Full-Stack Web Development Bootcamp', duration: '12 weeks', level: 'Beginner → Job-ready', topics: ['HTML, CSS, JavaScript', 'Node.js & Bootstrap', 'Databases & APIs', 'Capstone project'] },
    { art: 'hardware', title: 'Networking & Hardware Bootcamp', duration: '8 weeks', level: 'Beginner → Technician', topics: ['PC assembly & repair', 'LAN/Wi-Fi setup', 'Routers & switches', 'Troubleshooting'] },
  ],
  crash: [
    { title: 'Web Basics: HTML & CSS', duration: '1 week' },
    { title: 'JavaScript Essentials', duration: '2 weeks' },
    { title: 'Computer Maintenance & Repair', duration: '1 week' },
    { title: 'Home & Office Networking', duration: '1 week' },
    { title: 'Microsoft Office & Productivity', duration: '1 week' },
    { title: 'Cybersecurity Awareness', duration: '3 days' },
  ],
};

export const stats = [
  { value: '150+', label: 'Projects delivered' },
  { value: '500+', label: 'Students trained' },
  { value: '60+', label: 'Happy clients' },
  { value: '10+', label: 'Years of experience' },
];

export const values = [
  ['Quality first', 'Clean code, genuine hardware and properly tested networks.'],
  ['Transparent', 'Clear timelines, honest pricing, no surprises.'],
  ['Teaching mindset', 'We train people, so we explain what we do and why.'],
];

export const interests = ['Software', 'Hardware', 'Networking', 'Bootcamp', 'Crash Course', 'Other'];

// Blog category -> illustration file in /public/img
export const coverFor = (category) =>
  ({ Software: 'software', Hardware: 'hardware', Networking: 'networking', Training: 'training' })[category] || 'software';
