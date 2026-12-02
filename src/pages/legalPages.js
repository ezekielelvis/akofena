import { routeTheme } from '../data/content.js'
import { Label } from '../atoms/Label.js'
import terms from '../data/legal/terms.html?raw'
import privacy from '../data/legal/privacy.html?raw'
import credits from '../data/legal/credits.txt?raw'

// Pages: /terms, /privacy and /credits. The wording is the game's own (akofena.reluspatial.com: terms.html,
// privacy.html, CREDITS.txt), copied into src/data/legal. When the game's documents change, update those files too.
const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// The credits file is plain text: keep its line breaks and make the addresses clickable.
const linked = (text) => escape(text).replace(/https?:\/\/[^\s),;]*[^\s),;.]/g, (u) => `<a href="${u}" target="_blank" rel="noopener">${u}</a>`)

const page = (path, title, body) => ({
  path, theme: routeTheme.home, title: `${title} | AKOFENA: Blades of the Ancestors`, curtain: title,
  render: () => `
  <article class="pad-x section legal bg-paper">
    <div class="legal-body">
      ${Label('AKOFENA', { cls: 'text-muted' })}
      <h1 class="t-heading-lg">${title}</h1>
      ${body}
    </div>
  </article>`,
})

export const legalPages = [
  page('/terms', 'Terms of Service', terms),
  page('/privacy', 'Privacy Policy', privacy),
  page('/credits', 'Credits', `<div class="legal-credits">${linked(credits)}</div>`),
]
