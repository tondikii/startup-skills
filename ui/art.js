const icons = {
  'arrow-right': '<path d="M5 12h14M13 6l6 6-6 6"/>',
  'arrow-left': '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  'arrow-up-right': '<path d="M7 17 17 7M8 7h9v9"/>',
  check: '<path d="m5 12 4.2 4.2L19 6.5"/>',
  calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M8 3v4M16 3v4M3.5 10h17"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  'map-pin': '<path d="M20 10.5c0 5.2-8 10.5-8 10.5S4 15.7 4 10.5a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10.5" r="2.6"/>',
  shield: '<path d="M12 3.5 19 6v5.4c0 4.4-2.9 7.7-7 9.1-4.1-1.4-7-4.7-7-9.1V6l7-2.5Z"/><path d="m9 12 2.2 2.2L15.3 10"/>',
  info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5"/><path d="M12 7.8h.01"/>',
  alert: '<path d="M12 4 3.5 19h17L12 4Z"/><path d="M12 10v4.2"/><path d="M12 16.8h.01"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  'chevron-right': '<path d="m9 5 7 7-7 7"/>',
  'credit-card': '<rect x="3" y="5.5" width="18" height="13" rx="3"/><path d="M3 10h18M7 15h4"/>',
  refund: '<path d="M4 8h11a5 5 0 0 1 0 10H8"/><path d="m8 4-4 4 4 4"/>',
  users: '<circle cx="9" cy="8" r="3.2"/><path d="M3 19c.3-3.2 2.7-5 6-5s5.7 1.8 6 5"/><path d="M16 5.2a3.2 3.2 0 0 1 0 6.1M17 14.3c2.2.4 3.7 1.9 4 4.2"/>',
  ticket: '<path d="M4 7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2.2a2.6 2.6 0 0 0 0 5.6V17a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2.2a2.6 2.6 0 0 0 0-5.6V7Z"/><path d="M14 6.5v11" stroke-dasharray="2.5 2.8"/>',
  spark: '<path d="M12 3.5 13.8 9l5.5 1.8-5.5 1.8L12 18.1l-1.8-5.5L4.7 10.8 10.2 9 12 3.5Z"/><path d="m18.5 16 .7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2Z"/>',
  moon: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z"/>',
  spinner: '<path d="M12 3.5a8.5 8.5 0 1 0 8.5 8.5" />',
  lock: '<rect x="4.5" y="10" width="15" height="10.5" rx="3"/><path d="M8 10V7.5a4 4 0 0 1 8 0V10"/><path d="M12 14v2.5"/>',
  court: '<rect x="3.5" y="5" width="17" height="14" rx="2"/><path d="M12 5v14M8 5v14M16 5v14M3.5 9.5h17M3.5 14.5h17"/>',
  refresh: '<path d="M20 7v5h-5"/><path d="M19 12a7 7 0 1 0-2 5"/>',
  user: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20c.5-4 3-6 7-6s6.5 2 7 6"/>',
  wallet: '<path d="M4 7.5A2.5 2.5 0 0 1 6.5 5H18a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6.5A2.5 2.5 0 0 1 4 16.5v-9Z"/><path d="M4 8h16M15.5 12.5h3"/>',
  trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0V4Z"/><path d="M8 5H5v2a3 3 0 0 0 3 3M16 5h3v2a3 3 0 0 1-3 3M12 13v4M8.5 20h7M10 17h4"/>'
}

export function icon(name, size = 20, className = '') {
  const classes = ['icon', className].filter(Boolean).join(' ')
  return `<svg class="${classes}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${icons[name] ?? icons.info}</svg>`
}

export const brandMark = `
<svg viewBox="0 0 40 40" width="38" height="38" aria-hidden="true" focusable="false">
  <rect x="2" y="2" width="36" height="36" rx="12" fill="#0b3a2c"/>
  <rect x="9.5" y="9.5" width="21" height="21" rx="3" fill="none" stroke="#fffdf8" stroke-width="1.7"/>
  <path d="M20 9.5v21M9.5 20h21" stroke="#fffdf8" stroke-width="1.2" opacity=".7"/>
  <circle cx="29" cy="11" r="4.3" fill="#dff37f"/>
</svg>`

export const courtArt = `
<svg class="court-art" viewBox="0 0 560 440" role="img" aria-label="Illustrated top-down badminton court with crisp white lines">
  <defs>
    <linearGradient id="hero-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#e9f3e6"/>
      <stop offset="1" stop-color="#cfe6d4"/>
    </linearGradient>
    <linearGradient id="court-green" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#1b664f"/>
      <stop offset="1" stop-color="#0b3a2c"/>
    </linearGradient>
    <pattern id="hero-grid" width="28" height="28" patternUnits="userSpaceOnUse">
      <path d="M28 0H0V28" fill="none" stroke="#fffdf8" stroke-opacity=".28" stroke-width="1"/>
    </pattern>
    <filter id="soft-shadow" x="-20%" y="-20%" width="140%" height="160%">
      <feDropShadow dx="0" dy="18" stdDeviation="18" flood-color="#0b3a2c" flood-opacity=".2"/>
    </filter>
  </defs>
  <rect x="0" y="0" width="560" height="440" rx="44" fill="url(#hero-bg)"/>
  <rect x="0" y="0" width="560" height="440" rx="44" fill="url(#hero-grid)" opacity=".55"/>
  <circle cx="442" cy="76" r="120" fill="#fffdf8" opacity=".24"/>
  <circle cx="84" cy="356" r="90" fill="#a9d1b4" opacity=".42"/>
  <g transform="rotate(-4 280 220)" filter="url(#soft-shadow)">
    <rect x="70" y="76" width="420" height="288" rx="20" fill="url(#court-green)"/>
    <g fill="none" stroke="#fffdf8" stroke-linecap="round">
      <rect x="88" y="94" width="384" height="252" stroke-width="3.2"/>
      <path d="M88 112h384M88 328h384" stroke-width="2.2" opacity=".92"/>
      <path d="M150 94v252M410 94v252" stroke-width="2.2" opacity=".92"/>
      <path d="M236 94v252M324 94v252" stroke-width="2.2" opacity=".92"/>
      <path d="M88 220h148M324 220h148" stroke-width="2.2" opacity=".92"/>
      <path d="M280 76v288" stroke-width="5" opacity=".98"/>
      <circle cx="280" cy="76" r="5.5" fill="#fffdf8" stroke="none"/>
      <circle cx="280" cy="364" r="5.5" fill="#fffdf8" stroke="none"/>
    </g>
    <path d="M280 76v288" stroke="#dff37f" stroke-width="12" opacity=".13"/>
  </g>
  <g transform="translate(458 80) rotate(16)">
    <circle r="37" fill="#fffdf8" opacity=".95"/>
    <g transform="translate(-17 -20)" fill="#0b3a2c">
      <path d="M17 28c-3.4 0-6.2-2.2-6.2-5 0-2.9 2.8-5.2 6.2-5.2s6.2 2.3 6.2 5.2c0 2.8-2.8 5-6.2 5Z"/>
      <path d="m12 19-6.5-10M15.2 17.5 11.6 5.8M19.4 17.6l4.1-11.4M22 19.4l7.2-8.6" stroke="#0b3a2c" stroke-width="2.8" stroke-linecap="round"/>
      <path d="m8 12 4.2 3M13.8 8.5l2.4 4.4M21.5 9.2l-1.8 4.5M26.4 13.4l-4.2 2.4" stroke="#fffdf8" stroke-width="1.6" stroke-linecap="round" opacity=".7"/>
      <circle cx="17" cy="29" r="3.7" fill="#dff37f"/>
    </g>
  </g>
  <circle cx="80" cy="368" r="11" fill="#dff37f"/>
  <circle cx="102" cy="388" r="4" fill="#fffdf8" opacity=".8"/>
</svg>`

export const emptyCourtArt = `
<svg class="empty-court-art" viewBox="0 0 180 120" aria-hidden="true" focusable="false">
  <rect x="22" y="20" width="136" height="80" rx="12" fill="#e3efe4"/>
  <g fill="none" stroke="#8db79a" stroke-width="1.8" stroke-linecap="round">
    <rect x="34" y="30" width="112" height="60" rx="4"/>
    <path d="M90 20v80" stroke-width="2.6"/>
    <path d="M34 44h112M34 76h112M56 30v60M124 30v60M66 30v60M114 30v60"/>
  </g>
  <circle cx="142" cy="26" r="10" fill="#fffdf8" stroke="#0b3a2c" stroke-width="2"/>
  <path d="M138 29c1.8 1.7 4.5 1.7 6.3 0l2.2 3.3-4 2.6-2.6-2.3-2.6 2.3-4-2.6 2.2-3.3" fill="#dff37f" stroke="#0b3a2c" stroke-width="1.6" stroke-linejoin="round"/>
</svg>`
