import { findLogo } from '../logos.js'

// Some brands are black or navy, which would vanish on this dark page. Those are drawn
// in the page's pale ink, as the brands do themselves on dark backgrounds.
function brandOnDark(hex) {
  const [r, g, b] = [0, 2, 4].map((i) => (parseInt(hex.slice(i, i + 2), 16) / 255) ** 2.2)
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 0.11 ? 'var(--color-ink)' : `#${hex}`
}

// A small logo for a tool, platform or company, looked up by name.
//   mono:     draw it in the surrounding text colour (used inside buttons)
//   fallback: when there is no official logo, show a dashed letter placeholder
//             (false = show nothing)
// The brand colour is passed as the CSS variable --brand.
// Logos are decorative: the name is always written next to them, so they're aria-hidden.
export function Logo({ name, size = 14, mono = false, fallback = true, className = '' }) {
  const logo = findLogo(name)

  if (!logo) {
    if (!fallback) return null
    return (
      <span
        className={`logo logo-missing ${className}`}
        style={{ '--logo-size': `${size}px` }}
        aria-hidden="true"
        title="No official logo available"
      >
        {name.trim().charAt(0).toUpperCase()}
      </span>
    )
  }

  if (logo.src) {
    // Wordmarks are drawn a little taller so their letters match the text size.
    const height = logo.wordmark ? Math.round(size * 0.95) : size
    return (
      <img
        className={`logo logo-img ${logo.wordmark ? 'logo-wordmark' : ''} ${className}`}
        src={logo.src}
        width={Math.round(height * logo.ratio)}
        height={height}
        // The base CSS sets img { height: auto }, which would ignore the height attribute
        // and show the file at full size. --logo-h makes CSS use the size we want.
        style={{ '--logo-h': `${height}px` }}
        alt=""
        aria-hidden="true"
      />
    )
  }

  return (
    <svg
      className={`logo ${mono ? 'is-mono' : ''} ${className}`}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
      style={{ '--brand': brandOnDark(logo.hex) }}
    >
      <path fill="currentColor" d={logo.path} />
    </svg>
  )
}

// Logo + name. When the logo is a wordmark (the name written out, like Wazuh's),
// the wordmark replaces the text and the name stays available to screen readers.
export function LogoName({ name, size = 14, mono = false, fallback = true }) {
  const logo = findLogo(name)
  if (logo?.wordmark) {
    return (
      <>
        <Logo name={name} size={size} mono={mono} />
        <span className="visually-hidden">{name}</span>
      </>
    )
  }
  return (
    <>
      <Logo name={name} size={size} mono={mono} fallback={fallback} />
      {name}
    </>
  )
}
