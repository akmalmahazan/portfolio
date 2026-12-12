// ─────────────────────────────────────────────────────────────
// All the words on the site live here. Edit text in this file;
// you never need to open a component to change content.
//
// Rules of thumb:
//  - An empty string ('') means "not set": the UI hides that thing.
//  - Avoid em dashes in visible text (use a comma, colon or "to").
// ─────────────────────────────────────────────────────────────

export const person = {
  name: 'Akmal Arif',
  heroName: 'Akmal Arif Mahazan', // the big name at the top of the home page
  fullName: 'Akmal Arif bin Mahazan',
  email: 'akmalmahazan@gmail.com',
  github: 'https://github.com/akmalmahazan',
  linkedin: 'https://www.linkedin.com/in/akmal-arif-mahazan',
  githubUser: 'akmalmahazan',
  location: 'Selangor, Malaysia',
  degree: 'BSc Computer Science (Computer Systems & Networking)',
  university: 'UMPSA (Universiti Malaysia Pahang Al-Sultan Abdullah)',
  photo: '/akmal.webp', // in the public folder; '' hides it
  photoSmall: '/akmal-480.webp', // same portrait, 480px wide, for phones
  timeZone: 'Asia/Kuala_Lumpur',
  timeZoneLabel: 'MYT',
  // The PDF in the public folder. Set to '' to show "Resume (soon)" instead.
  resume: '/resume.pdf',
}

export const hero = {
  status: 'Open to industrial training, Feb to Aug 2027',
  // The intro paragraph. Plain strings are normal text.
  // { claim, note } pieces become numbered claims with a margin note (the evidence).
  // { mark } pieces get the yellow highlighter stroke.
  intro: [
    'Computer Science student at ',
    { claim: 'UMPSA', note: "Systems & Networking · Dean's List, semesters 4 to 6" },
    ', on the ',
    { mark: 'defending side of security' },
    '. I built ',
    {
      claim: 'a phishing detector that explains itself',
      note: 'Random Forest + LIME/SHAP, read-only Gmail API',
    },
    ', run ',
    { claim: 'a home SOC lab', note: 'Wazuh → n8n → AbuseIPDB → Telegram, plus Suricata' },
    ' that alerts my phone, and practise on ',
    { claim: 'CTF challenges', note: 'SQLi, blind XXE, SSRF, a ROP chain, a custom VM in angr' },
    ' when the alerts are quiet.',
  ],
  evidenceButton: 'Show the evidence',
  evidenceButtonOpen: 'Hide the evidence',
  primaryAction: 'See selected work',
  facts: [
    'Based in Selangor',
    'BSc Computer Science (Computer Systems & Networking), UMPSA',
  ],
}

export const sections = {
  work: {
    number: '01',
    label: 'Selected work',
    heading: 'My case files.',
    mark: 'case files',
    lede: 'What I built, why I built it, and what comes next.',
  },
  stack: {
    number: '02',
    label: 'Tech stack',
    heading: 'Tools I have actually used.',
    mark: 'actually used',
    lede: 'Every tool here is used in at least one of the projects above.',
  },
  credentials: {
    number: '03',
    label: 'Credentials',
    heading: 'Paper trail, labelled honestly.',
    mark: 'labelled honestly',
    lede: 'Certifications are exams I passed. Courses are training I completed.',
  },
  github: {
    number: '04',
    label: 'On GitHub',
    heading: 'Latest pushes, fetched live.',
    mark: 'fetched live',
    lede: 'My contributions and my newest repositories.',
  },
  contact: {
    number: '05',
    label: 'Contact',
    heading: 'Got a SOC, network or cloud team that takes interns?',
    mark: 'takes interns',
    lede: "I'm open to industrial training from 22 Feb to 7 Aug 2027, in a SOC, network or cloud team, in KL, Selangor, Penang or Kedah.",
  },
}

// ─── Projects ────────────────────────────────────────────────
// live:  a URL to the running site. Empty → the "Live site" button is hidden.
// repo:  a URL to the code. Empty → the "Code on GitHub" button is hidden.
// image: a path to a screenshot in /public (e.g. '/shots/mailshield.png').
//        Empty → a drawn illustration is shown instead.
// illustration: which drawn illustration to use when there is no image.
// story: [heading, text] pairs, shown as rows on the project page.
export const projects = [
  {
    id: 'mailshield',
    label: 'Final-year project',
    title: 'MailShield AI',
    short:
      'A phishing detector for Gmail that shows you why an email looks dangerous, not just that it does.',
    stack: ['Python', 'Flask', 'scikit-learn', 'NLTK', 'LIME', 'SHAP', 'PostgreSQL', 'Gmail API'],
    role: 'Solo: research, model and web app',
    when: 'Mar 2026 to Feb 2027',
    status: 'In progress',
    live: '',
    repo: '',
    image: '',
    imageAlt: '',
    illustration: 'mailshield',
    story: [
      [
        'The problem',
        'Most phishing filters give a yes or no. People learn nothing from that, so the next convincing email still gets them. I wanted a checker that explains its reasoning.',
      ],
      [
        'What I built',
        'A Flask web app. You sign in with Google, it reads your latest 20 inbox emails through the official Gmail API with read-only access, cleans the text, and a Random Forest model sorts each one into legitimate, suspicious or phishing with a confidence score.',
      ],
      [
        'Showing the why',
        'LIME and SHAP point to the exact words that pushed each verdict, and rule-based advice tells you what to do next. Email bodies are never stored, and sensitive fields are encrypted with Fernet.',
      ],
      [
        "What's next",
        'Turning the highlighted signals into plain-language explanations, and checking headers, links and attachments too.',
      ],
    ],
  },
  {
    id: 'soc-lab',
    label: 'Side project',
    title: 'SOC home lab',
    short:
      "A small security operations setup at home that detects an attack, checks the attacker's IP and messages my phone.",
    stack: ['Wazuh', 'Suricata', 'n8n', 'AbuseIPDB', 'Telegram', 'Kali Linux', 'Ubuntu'],
    role: 'Solo',
    when: '2026, ongoing',
    status: 'Running',
    live: '',
    repo: 'https://github.com/akmalmahazan/soc-home-lab',
    image: '',
    imageAlt: '',
    illustration: 'soc',
    story: [
      [
        'The problem',
        'Reading about SIEM and SOAR is not the same as watching an alert travel. I wanted to build the whole path myself and see every step.',
      ],
      [
        'What I built',
        'Wazuh collects logs from an Ubuntu endpoint and raises alerts. n8n picks them up, asks AbuseIPDB whether the source IP has a bad history, and sends the result to Telegram. Suricata watches the network traffic on the same endpoint.',
      ],
      [
        'Tested with real attacks',
        'From Kali I ran a port scan, SSH brute-force attacks with three different tools, and a web vulnerability scan. Wazuh alone missed the port scan. After I added Suricata, the lab caught it.',
      ],
      [
        'Too many alerts',
        'One web scan raised more than 8,000 alerts and flooded my Telegram. I added a limit per IP address in n8n, which cut it to about two alerts per attack.',
      ],
      [
        "What's next",
        'pfSense as the firewall and gateway, automated attack simulations, and a Windows machine to monitor.',
      ],
    ],
  },
  {
    id: 'contribution-bot',
    label: 'Community tool',
    title: 'Contribution tracker bot',
    short: 'A Telegram bot that tracks monthly contributions for a 37-member community program.',
    stack: ['Python', 'python-telegram-bot', 'SQLite', 'Render'],
    role: 'Developer',
    when: '2026',
    status: 'Deployed',
    live: '',
    repo: '',
    image: '',
    imageAlt: '',
    illustration: 'bot',
    story: [
      [
        'The problem',
        'Tracking who had paid each month meant a hand-kept spreadsheet and a lot of scrolling back through the group chat.',
      ],
      [
        'What I built',
        'Paste a batch of names and the bot fuzzy-matches them to the member list, then records the month. /list shows who has paid, /excel exports a sheet with a money breakdown, and /undo takes back a mistake.',
      ],
      [
        'Kept it free to run',
        "It runs in webhook mode on Render's free tier with SQLite. That tier can wipe files on a restart, which I treat as a known risk to fix as it grows.",
      ],
    ],
  },
  {
    id: 'prtg-monitoring',
    label: 'Coursework',
    title: 'Network monitoring with PRTG',
    short: 'A real Cisco network, monitored for faults, traffic, performance and security, with automatic config backups.',
    stack: ['Cisco IOS', 'PRTG', 'Python'],
    role: '',
    when: '',
    status: '',
    live: '',
    repo: '',
    image: '',
    imageAlt: '',
    illustration: 'fcaps',
    story: [
      [
        'The network',
        'One physical Cisco router and three switches, set up over console cable. Users sit on VLANs 10 and 20, management has its own VLAN 99, and the router passes traffic between them.',
      ],
      [
        'What it watches',
        'PRTG covers all five areas of the FCAPS model: fault, configuration, accounting, performance and security. Ping and SNMP sensors send fault alerts to Teams, and thresholds track bandwidth and CPU.',
      ],
      [
        'Automatic backups',
        "Four Python scripts pull each device's running config over serial. PRTG runs them daily and keeps timestamped copies.",
      ],
    ],
  },
  {
    id: 'campus-assessment',
    label: 'Security assessment',
    title: 'Campus network assessment',
    short: 'An authorised vulnerability assessment of a campus network segment and a web portal, with fixes for what it found.',
    stack: ['Nmap', 'sqlmap'],
    role: '',
    when: '2025',
    status: '',
    live: '',
    repo: '',
    image: '',
    imageAlt: '',
    illustration: 'report',
    // Kept general on purpose: the weaknesses found belong in the report, not on a public page.
    story: [
      [
        'Permission first',
        'The work had a defined scope and a signed ethical-hacking agreement before any testing started.',
      ],
      [
        'What I did',
        'I mapped live hosts, open ports and services with Nmap, arp-scan and dig. Then I tested for SQL injection, weak passwords and phishing.',
      ],
      ['The result', 'Five findings, each rated by CVSS, with recommended fixes.'],
    ],
  },
  {
    id: 'active-directory',
    label: 'Group coursework',
    title: 'Active Directory setup',
    short: 'A Windows Server 2022 domain that manages logins, permissions and shared folders from one place.',
    stack: ['Windows Server', 'Hyper-V'],
    role: 'Group project',
    when: '',
    status: '',
    live: '',
    repo: '',
    image: '',
    imageAlt: '',
    illustration: 'domain',
    story: [
      ['The setup', 'A Windows Server 2022 domain controller running on Hyper-V, with three client machines joined to the domain.'],
      [
        'What it manages',
        'Domain users and security groups, Group Policy restrictions, hidden file shares and Folder Redirection.',
      ],
    ],
  },
  {
    id: 'fkpark',
    label: 'Group coursework',
    title: 'FKPark',
    short: 'A campus parking website where students book spaces, security staff issue summonses and admins manage the areas.',
    stack: ['PHP', 'MySQL', 'JavaScript', 'Bootstrap', 'Chart.js'],
    role: 'Group project',
    when: '',
    status: '',
    live: 'https://fkpark.infinityfreeapp.com',
    repo: 'https://github.com/akmalmahazan/fkpark',
    image: '',
    imageAlt: '',
    illustration: 'parking',
    story: [
      [
        'For students',
        'Register a vehicle, see which areas have space, and book a spot. Scanning a QR code at the space starts the parking session.',
      ],
      [
        'For staff',
        'Security staff approve vehicles and issue summonses that add demerit points. Admins manage parking areas, close them for events and watch live occupancy.',
      ],
      [
        'Security basics',
        'Passwords are hashed with bcrypt, pages are limited by role, forms carry CSRF tokens and database queries use prepared statements.',
      ],
    ],
  },
  {
    id: 'chat-app',
    label: 'Networking project',
    title: 'Cross-platform chat',
    short: 'A Python chat app that sends encrypted messages and files between Windows and Ubuntu in real time, over TCP sockets.',
    stack: ['Python', 'Windows', 'Ubuntu'],
    role: '',
    when: '',
    status: '',
    live: '',
    repo: 'https://github.com/akmalmahazan/cross-platform-chat',
    image: '',
    imageAlt: '',
    illustration: 'chat',
    story: [
      ['What it does', 'Two people can chat and send each other files in real time, one on Windows and the other on Ubuntu.'],
      ['How it works', 'The two sides talk over TCP sockets. Separate threads handle typing, receiving and sending files, so you can keep chatting during a transfer. A shared password encrypts everything.'],
      ['Tested', 'I rebuilt it in Python in 2026 and sent a picture from Windows to an Ubuntu virtual machine. Its SHA-256 hash was the same on both sides.'],
    ],
  },
  {
    id: 'portfolio',
    label: 'Personal site',
    title: 'This portfolio',
    short: 'The website you are on now: my projects, certificates and GitHub activity, laid out like a casebook.',
    stack: ['React', 'Vite', 'JavaScript', 'CSS'],
    role: '',
    when: '2026',
    status: '',
    live: '',
    repo: 'https://github.com/akmalmahazan/portfolio',
    image: '',
    imageAlt: '',
    illustration: 'portfolio',
    story: [
      [
        'The idea',
        'A casebook. Claims in the introduction are numbered like footnotes, and each one has its evidence next to it.',
      ],
      [
        'Small details',
        'A plane shoots down my real GitHub contribution squares, and the Penang sunset in the footer is drawn entirely in dots.',
      ],
      [
        'Made for everyone',
        'It works on phones and with a keyboard, and it keeps still for visitors who ask their device for less motion.',
      ],
    ],
  },
]

// ─── Tech stack (the scrolling row of logos) ─────────────────
// Built from the projects' stack lists above, each tool once, so it only
// ever shows tools you really used. To choose your own list instead, replace
// this with an array, e.g. ['Python', 'Wazuh', 'Suricata'], and update
// sections.stack.lede to match.
export const techStack = [...new Set(projects.flatMap((p) => p.stack))]

// ─── Credentials ─────────────────────────────────────────────
// kind: 'certification' (an exam passed) or 'course' (training completed).
// date / valid / verify: leave '' if you don't have it; the UI hides empty fields.
// verify: a URL to a verification page (Credly, Oracle, etc). Set → a "Show credential ↗" button appears.
// logo: the company whose logo is shown (see src/logos.js).
export const credentials = [
  {
    kind: 'certification',
    title: 'Oracle Cloud Infrastructure Certified Architect Associate',
    issuer: 'Oracle',
    logo: 'Oracle',
    date: 'Dec 2026',
    valid: 'Valid to Dec 2028',
    verify: 'https://catalog-education.oracle.com/ords/certview/sharebadge?id=FE19972A0FFE9E574FE0FC4509EF65BE1072868281D20CD693A8C19BF244A72A',
  },
  {
    kind: 'certification',
    title: 'Oracle Cloud Infrastructure 2025 Certified Foundations Associate',
    issuer: 'Oracle',
    logo: 'Oracle',
    date: 'Jun 2026',
    valid: 'Valid to Jun 2028',
    verify: 'https://catalog-education.oracle.com/ords/certview/sharebadge?id=B69097C0F2371584B12A4BA9B4BA3CC0DA6391B4ABE150E142D4D1AD0B53C513',
  },
  {
    kind: 'certification',
    title: 'CompTIA Data+',
    issuer: 'CompTIA',
    logo: 'CompTIA',
    date: 'Apr 2026',
    valid: 'Valid to Apr 2029',
    verify: 'https://www.credly.com/badges/235d5a91-e6d7-4784-9ebb-587eb3a16190/linked_in_profile',
  },
  {
    kind: 'course',
    type: 'Course · Cisco NetAcad',
    title: 'CCNA: Introduction to Networks',
    logo: 'Cisco',
    date: 'Jul 2024',
    verify: 'https://www.credly.com/badges/e4464c01-515b-45e6-b049-01f0e576a22e/linked_in_profile',
  },
  {
    kind: 'course',
    type: 'Course · Cisco NetAcad',
    title: 'Introduction to Cybersecurity',
    logo: 'Cisco',
    date: 'Nov 2026',
    verify: 'https://www.credly.com/badges/50e94326-d9c0-4c60-ad3a-4bb0e031b7df/linked_in_profile',
  },
  {
    kind: 'course',
    type: 'Training course',
    title: 'AWS Cloud Practitioner Essentials',
    logo: 'AWS',
    date: 'Oct 2026',
    verify: '',
  },
]

export const githubSection = {
  // The daily drawing of your contribution squares, made by the snake action in your profile repo.
  contributions: 'https://raw.githubusercontent.com/akmalmahazan/akmalmahazan/output/github-snake.svg',
  // Repos to leave out (your profile README repo has the same name as your username).
  exclude: ['akmalmahazan'],
  show: 3,
}

// The music button in the menu. For another song: YouTube → Share → Copy.
// An empty list hides the button.
export const songs = [
  { title: 'Fake Plastic Trees', artist: 'Radiohead', link: 'https://www.youtube.com/watch?v=n5h0qHwNrHk' },
  { title: 'Die On This Hill', artist: 'SIENNA SPIRO', link: 'https://www.youtube.com/watch?v=otzXtiodkEE' },
  { title: 'Apocalypse', artist: 'CAS', link: 'https://www.youtube.com/watch?v=sElE_BfQ67s' },
]
// How loud songs start, from 0 to 100. Visitors can change it.
export const songVolume = 15

export const footer = {
  about: 'Computer Science student at UMPSA, on the defending side of security.',
  links: [
    ['Work', '#work'],
    ['Tech stack', '#stack'],
    ['Credentials', '#credentials'],
    ['GitHub activity', '#github'],
    ['Contact', '#contact'],
  ],
  builtWith: 'Built with React, Motion and Lenis',
  place: 'Penang', // next to the clock
}
