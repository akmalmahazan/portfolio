// ─────────────────────────────────────────────────────────────
// The words about you, your projects and your certificates live here.
//
//  - An empty string ('') means "not set": the page hides that thing.
//  - Avoid em dashes in visible text (use a comma, colon or "to").
// ─────────────────────────────────────────────────────────────

export const person = {
  name: 'Akmal Arif Mahazan',
  fullName: 'Akmal Arif bin Mahazan',
  email: 'akmalmahazan@gmail.com',
  github: 'https://github.com/akmalmahazan',
  linkedin: 'https://www.linkedin.com/in/akmal-arif-mahazan',
  // The PDF in the public folder. Set to '' to hide the link.
  resume: '/resume.pdf',
}

// ─── Projects ────────────────────────────────────────────────
// The first project is shown big, the next two as a pair, the rest three in a row.
// live:  a URL to the running site. repo: a URL to the code.
// image: the name of a 16:9 screenshot in public/img, saved at two widths
//        (name-960.webp and name-1920.webp). Leave it out to use the drawing
//        with the same id in components/Illustrations.jsx.
// story: [heading, text] pairs, shown as rows on the project page. Add a third item for
//        pictures under the text: a list of [name, alt, caption], each saved as
//        public/img/name.webp at 960 x 540.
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
    repo: 'https://github.com/akmalmahazan/mailshield_ai',
    image: 'mailshield',
    imageAlt: 'MailShield AI sign-in page: Every email, checked before you trust it',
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
    id: 'pdflah',
    label: 'Side project',
    title: 'PDFLah!',
    short: 'Merge, convert and edit PDFs right in the browser. Your files never leave your device.',
    stack: ['JavaScript', 'Vite'],
    role: '',
    when: '',
    status: '',
    live: '',
    repo: 'https://github.com/akmalmahazan/PDFLah',
    image: 'pdflah',
    imageAlt: 'PDFLah! home page: Your PDFs, sorted here lah, with Convert, Pages and Edit panels',
    story: [
      [
        'The idea',
        'Many PDF sites ask you to upload your file first. This one never does, so private documents stay private.',
      ],
      [
        'What I built',
        'A set of PDF tools that run inside the page: merge, split, rotate, reorder, edit, and convert to Word, PowerPoint or Excel. There is no server to upload to.',
      ],
      [
        'Really hiding text',
        'Drawing a box over a word only hides it, and the text can still be copied. The secure download turns edited pages into images, then reopens the file to check that the text is gone.',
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
    image: 'soc-lab',
    imageAlt: 'n8n workflow: a webhook receives the alert, a filter checks it, AbuseIPDB looks up the IP address, then Telegram sends the message',
    story: [
      [
        'The problem',
        'Reading about SIEM and SOAR is not the same as watching an alert travel. I wanted to build the whole path myself and see every step.',
      ],
      [
        'What I built',
        'Wazuh collects logs from an Ubuntu endpoint and raises alerts. n8n picks them up, asks AbuseIPDB whether the source IP has a bad history, and sends the result to Telegram. Suricata watches the network traffic on the same endpoint.',
        [
          ['soc-telegram', 'Two Telegram messages from the Wazuh Alert Relay bot, each with the rule, alert level, attacker IP and abuse score', 'What Telegram shows me: the rule, the attacker IP and its AbuseIPDB score.'],
        ],
      ],
      [
        'Tested with real attacks',
        'From Kali I ran a port scan, SSH brute-force attacks with three different tools, and a web vulnerability scan. Wazuh alone missed the port scan. After I added Suricata, the lab caught it.',
        [
          ['soc-brute-force', 'Wazuh dashboard with 89 authentication failures and a chart of password guessing, SSH and brute force techniques', 'Wazuh during the SSH brute-force test: 89 failed logins, matched to MITRE ATT&CK techniques.'],
          ['soc-port-scan', 'Wazuh event list with two rows reading Suricata: Alert, NMAP Port Scan Detected', 'The port scan, now caught by Suricata and listed in Wazuh.'],
        ],
      ],
      [
        'Too many alerts',
        'One web scan raised more than 8,000 alerts and flooded my Telegram. I added a limit per IP address in n8n, which cut it to about two alerts per attack.',
        [
          ['soc-flood', 'Wazuh dashboard with 8,057 alerts in total and a sharp spike on the chart', 'The web scan in Wazuh: 8,057 alerts in 15 minutes.'],
        ],
      ],
      [
        "What's next",
        'pfSense as the firewall and gateway, automated attack simulations, and a Windows machine to monitor.',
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
    image: 'prtg',
    imageAlt: 'PRTG live map of the network: a router, a main switch, two access switches and four PCs, each with its sensor status',
    story: [
      [
        'The network',
        'One physical Cisco router and three switches, set up over console cable. Users sit on VLANs 10 and 20, management has its own VLAN 99, and the router passes traffic between them.',
      ],
      [
        'What it watches',
        'PRTG covers all five areas of the FCAPS model: fault, configuration, accounting, performance and security. Ping and SNMP sensors send fault alerts to Teams, and thresholds track bandwidth and CPU.',
        [
          ['prtg-pc-down', 'PRTG live map with one PC and its link marked red, while the router, switches and other PCs stay up', 'One PC goes down, and the live map turns it red.'],
        ],
      ],
      [
        'Automatic backups',
        "Four Python scripts pull each device's running config over serial. PRTG runs them daily and keeps timestamped copies.",
        [
          ['prtg-rollback', 'Config viewer for Switch 2 with a rollback menu listing ten timestamped backups', 'The config viewer: pick a saved copy of Switch 2 to roll back to.'],
        ],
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
    image: 'fkpark',
    imageAlt: 'FKPark sign-in page with username, password and role fields',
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
    story: [
      ['The setup', 'A Windows Server 2022 domain controller running on Hyper-V, with three client machines joined to the domain.'],
      [
        'What it manages',
        'Domain users and security groups, Group Policy restrictions, hidden file shares and Folder Redirection.',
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
    story: [
      ['What it does', 'Two people can chat and send each other files in real time, one on Windows and the other on Ubuntu.'],
      ['How it works', 'The two sides talk over TCP sockets. Separate threads handle typing, receiving and sending files, so you can keep chatting during a transfer. A shared password encrypts everything.'],
      ['Tested', 'I rebuilt it in Python in 2026 and sent a picture from Windows to an Ubuntu virtual machine. Its SHA-256 hash was the same on both sides.'],
    ],
  },
]

// MailShield's own test results, from the reports folder in its repository.
export const mailshieldResults = {
  // evaluation.txt, modern phishing test set
  figure: '92.4%',
  text: 'of 1,035 modern phishing emails caught in testing. Before I retrained the model, it was 72.6%.',
  // xai_comparison.csv: SHAP values for one phishing email in the test set
  words: [
    ['click', 0.148],
    ['get', 0.101],
    ['free', 0.053],
    ['site', 0.037],
    ['minutes', 0.035],
    ['today', 0.026],
  ],
}

// ─── Tech stack (the moving row of logos) ────────────────────
// Only tools used in a project above or in this site, and only ones with an
// official logo in logos.js. NLTK and LIME have none, so they appear as text
// on the MailShield page instead.
export const techStack = [
  'Python', 'React', 'PostgreSQL', 'Cisco', 'JavaScript', 'scikit-learn', 'Windows Server',
  'Flask', 'Nmap', 'PHP', 'Ubuntu', 'SHAP', 'MySQL', 'PRTG', 'Vite', 'Kali Linux', 'Gmail API',
  'sqlmap', 'Bootstrap', 'Suricata', 'SQLite', 'Telegram', 'n8n', 'Wazuh', 'Chart.js',
]

// ─── Credentials ─────────────────────────────────────────────
// kind: 'certification' (an exam passed) or 'course' (training completed).
// date / valid / verify: leave '' if you don't have it; the page hides empty fields.
// verify: a URL to a verification page (Credly, Oracle, etc). Set → the title becomes a link.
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

// ─── GitHub activity ─────────────────────────────────────────
// The chart and the latest repositories load live from GitHub when someone opens the page.
export const githubSection = {
  user: 'akmalmahazan',
  // Repositories to leave out (the profile README has the same name as the username).
  exclude: ['akmalmahazan'],
  show: 3,
}

// ─── Music ───────────────────────────────────────────────────
// The record player in the corner. The song is in the public folder.
// Set file to '' to remove the player. volume goes from 0 to 100.
export const music = { file: '/background-song.mp3', volume: 35 }
