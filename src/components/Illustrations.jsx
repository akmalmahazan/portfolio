import { person } from '../data.js'
import { LogoName } from './Logo.jsx'

// Drawn HTML/CSS illustrations, shown when a project has no screenshot.
// Each one is a single image to screen readers (role="img" + a description).

function MailShield() {
  // Each word gets a shade of yellow by how much it pushed the verdict (w = weight 1 to 3).
  const words = [
    ['Your', 0],
    ['account', 1],
    ['will', 0],
    ['be', 0],
    ['suspended', 3],
    ['within', 1],
    ['24', 2],
    ['hours.', 2],
    ['Verify', 3],
    ['now', 2],
    ['at', 0],
    ['the', 0],
    ['link', 2],
    ['below.', 0],
  ]
  return (
    <div className="ill ill-mail">
      <div className="ill-mail-card">
        <div className="ill-mail-row">
          <span className="ill-mail-key">From</span>
          <span className="ill-mail-from">
            support@<span className="w w3">secure-mybank-login</span>.co
          </span>
        </div>
        <p className="ill-mail-body">
          {words.map(([w, weight], i) => (
            <span key={i} className={weight ? `w w${weight}` : undefined}>
              {w}{' '}
            </span>
          ))}
        </p>
      </div>
      <div className="ill-verdict">
        <span>Verdict: Phishing</span>
      </div>
    </div>
  )
}

function SocPipeline() {
  const steps = [
    ['Wazuh', 'raises the alert'],
    ['n8n', 'picks it up'],
    ['AbuseIPDB', 'checks the source IP'],
    ['Telegram', 'messages my phone'],
  ]
  return (
    <div className="ill ill-soc">
      <ol className="ill-soc-list">
        {steps.map(([name, caption], i) => (
          <li key={name} className="ill-soc-step">
            <span className="ill-soc-name">
              <LogoName name={name} size={14} />
            </span>
            <span className="ill-soc-caption">{caption}</span>
            {i < steps.length - 1 && <span className="ill-soc-arrow" />}
          </li>
        ))}
      </ol>
    </div>
  )
}

function BotChat() {
  return (
    <div className="ill ill-bot">
      <p className="bubble bubble-me">/list</p>
      <div className="bubble bubble-bot">
        <p className="bubble-title">Paid this month</p>
        <p>· Name</p>
        <p>· Name</p>
        <p>· Name</p>
        <p>…</p>
        <p className="bubble-note">Sample layout, not real members</p>
      </div>
      <p className="bubble bubble-me">/excel</p>
    </div>
  )
}

function Fcaps() {
  // The five FCAPS areas, with what the project used for each.
  const rows = [
    ['Fault', 'ping and SNMP alerts'],
    ['Configuration', 'daily backups'],
    ['Accounting', 'traffic per PC'],
    ['Performance', 'bandwidth and CPU'],
    ['Security', 'ACL and user roles'],
  ]
  return (
    <div className="ill ill-sheet ill-fcaps">
      {rows.map(([area, how]) => (
        <p key={area} className="ill-fcaps-row">
          <span className="ill-fcaps-area">
            <span className="w w3">{area[0]}</span>
            {area.slice(1)}
          </span>
          <span className="ill-soc-caption">{how}</span>
        </p>
      ))}
    </div>
  )
}

function Report() {
  // Five findings, blacked out: the details belong in the report, not on a public page.
  const widths = [78, 60, 88, 52, 70]
  return (
    <div className="ill ill-sheet ill-report">
      <p className="ill-report-head">
        Assessment report <span className="ill-stamp">Authorised</span>
      </p>
      {widths.map((w, i) => (
        <p key={w} className="ill-report-row">
          <span>Finding {i + 1}</span>
          <span className="ill-report-bar">
            <span style={{ width: `${w}%` }} />
          </span>
        </p>
      ))}
    </div>
  )
}

function Domain() {
  return (
    <div className="ill ill-domain">
      <p className="ill-node ill-node-main">
        <LogoName name="Windows" size={14} /> domain controller
      </p>
      <div className="ill-domain-clients">
        {[1, 2, 3].map((n) => (
          <p key={n} className="ill-node">
            Client {n}
          </p>
        ))}
      </div>
    </div>
  )
}

function Parking() {
  // 'car' = taken, 'you' = the booked space, '' = free
  const bays = ['car', '', 'car', 'car', '', 'car', 'you', '']
  return (
    <div className="ill ill-parking">
      {bays.map((b, i) => (
        <span key={i} className={`bay ${b === 'you' ? 'is-booked' : ''}`}>
          {b === 'car' && <span className="bay-car" />}
          {b === 'you' && 'Booked'}
          {b === '' && 'Free'}
        </span>
      ))}
    </div>
  )
}

function ChatApp() {
  return (
    <div className="ill ill-bot">
      <p className="ill-chat-who">
        <LogoName name="Windows" size={14} />
      </p>
      <p className="bubble bubble-bot">Can you send the file?</p>
      <p className="ill-chat-who is-right">
        <LogoName name="Ubuntu" size={14} />
      </p>
      <p className="bubble bubble-me">Sending it now</p>
      <p className="bubble bubble-me">report.pdf</p>
    </div>
  )
}

function Portfolio() {
  return (
    <div className="ill ill-sheet ill-site">
      <p className="ill-site-name">{person.heroName}</p>
      <p className="ill-site-intro">
        On the <span className="w w3">defending side of security</span>
        <sup>1</sup>
      </p>
      <div className="ill-site-cards">
        <span />
        <span />
        <span />
      </div>
    </div>
  )
}

const ILLUSTRATIONS = {
  mailshield: {
    Comp: MailShield,
    alt: 'Illustration: an email from support@secure-mybank-login.co saying the account will be suspended within 24 hours. Words like suspended and Verify are highlighted as strong phishing signals, and a bar below reads Verdict: Phishing.',
  },
  soc: {
    Comp: SocPipeline,
    alt: 'Illustration: a pipeline of four steps. Wazuh raises the alert, n8n picks it up, AbuseIPDB checks the source IP, Telegram messages my phone.',
  },
  bot: {
    Comp: BotChat,
    alt: 'Illustration: a Telegram chat. The command /list gets a reply listing who paid this month, marked as a sample layout, not real members. Then the command /excel.',
  },
  fcaps: {
    Comp: Fcaps,
    alt: 'Illustration: the five FCAPS areas. Fault: ping and SNMP alerts. Configuration: daily backups. Accounting: traffic per PC. Performance: bandwidth and CPU. Security: ACL and user roles.',
  },
  report: {
    Comp: Report,
    alt: 'Illustration: an assessment report stamped Authorised, listing five findings with their details blacked out.',
  },
  domain: {
    Comp: Domain,
    alt: 'Illustration: a Windows domain controller connected to three client machines.',
  },
  parking: {
    Comp: Parking,
    alt: 'Illustration: a car park from above with taken and free spaces. One space is highlighted as booked.',
  },
  portfolio: {
    Comp: Portfolio,
    alt: 'Illustration: a small copy of this website, with my name, a highlighted line and three project cards.',
  },
  chat: {
    Comp: ChatApp,
    alt: 'Illustration: a chat between a Windows and an Ubuntu computer. One asks for a file and the other sends it.',
  },
}

// Shows the project's screenshot if it has one, otherwise its drawn illustration.
export function Preview({ project, large = false }) {
  if (project.image) {
    return (
      <div className={`preview ${large ? 'preview-large' : ''}`}>
        <img
          src={project.image}
          alt={project.imageAlt || `Screenshot of ${project.title}`}
          width="1200"
          height="900"
          loading={large ? 'eager' : 'lazy'}
        />
      </div>
    )
  }
  const ill = ILLUSTRATIONS[project.illustration]
  if (!ill) return null
  return (
    <div className={`preview preview-drawn ${large ? 'preview-large' : ''}`} role="img" aria-label={ill.alt}>
      <div aria-hidden="true" className="preview-stage">
        <ill.Comp />
      </div>
      <span className="preview-tag" aria-hidden="true">
        Illustration
      </span>
    </div>
  )
}
