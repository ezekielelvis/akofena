import { routeTheme } from '../data/content.js'
import { Label } from '../atoms/Label.js'
import terms from '../data/legal/terms.html?raw'
import privacy from '../data/legal/privacy.html?raw'
import credits from '../data/legal/credits.txt?raw'
import { padX, type } from '../styles/ui.js'

// Pages: /terms, /privacy and /credits. The wording is the game's own (akofena.reluspatial.com: terms.html,
// privacy.html, CREDITS.txt), copied into src/data/legal. When the game's documents change, update those files too.
const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// The credits file is plain text: keep its line breaks and make the addresses clickable.
const linked = (text) => escape(text).replace(/https?:\/\/[^\s),;]*[^\s),;.]/g, (u) => `<a href="${u}" target="_blank" rel="noopener">${u}</a>`)

// A single readable column. The documents are raw HTML, so their elements are styled from the container.
const legalBody = [
  'max-w-[760px] mx-auto text-[16px] leading-[1.65] font-normal text-muted wrap-break-word',
  '[:where(&_h2)]:mt-48 [:where(&_h2)]:mb-16 [:where(&_h2)]:text-[22px] [:where(&_h2)]:leading-[1.3] [:where(&_h2)]:font-semibold [:where(&_h2)]:text-ink',
  '[:where(&_h3)]:mt-32 [:where(&_h3)]:mb-16 [:where(&_h3)]:text-[18px] [:where(&_h3)]:leading-[1.3] [:where(&_h3)]:font-semibold [:where(&_h3)]:text-ink',
  '[:where(&_h2_.n)]:mr-[12px] [:where(&_h2_.n)]:text-(--page)',
  '[:where(&_p)]:my-16 [:where(&_ul)]:my-16 [:where(&_ul)]:list-disc [:where(&_ul)]:pl-[22px] [:where(&_li)]:my-8',
  '[:where(&_strong)]:font-semibold [:where(&_strong)]:text-ink [:where(&_.summary-title)]:font-semibold [:where(&_.summary-title)]:text-ink',
  '[:where(&_a)]:text-ink [:where(&_a)]:underline [:where(&_a)]:underline-offset-[3px]',
  '[:where(&_.summary)]:my-32 [:where(&_.summary)]:py-8 [:where(&_.summary)]:px-24 [:where(&_.summary)]:border [:where(&_.summary)]:border-line [:where(&_.summary)]:rounded-lg [:where(&_.summary)]:bg-panel',
  '[:where(&_.legal-table)]:overflow-x-auto [:where(&_table)]:min-w-[560px] [:where(&_table)]:border-collapse [:where(&_table)]:text-[14px]',
  '[:where(&_th,&_td)]:py-[12px] [:where(&_th,&_td)]:pr-16 [:where(&_th,&_td)]:border-b [:where(&_th,&_td)]:border-line [:where(&_th,&_td)]:text-left [:where(&_th,&_td)]:align-top',
  '[:where(&_th)]:font-semibold [:where(&_th)]:text-ink',
].join(' ')

const page = (path, title, body) => ({
  path, theme: routeTheme.home, title: `${title} | AKOFENA: Blades of the Ancestors`, curtain: title,
  render: () => `
  <article class="${padX} pb-80 lg:pb-112 pt-[clamp(140px,22vh,220px)] bg-paper">
    <div class="${legalBody}">
      ${Label('AKOFENA', { cls: 'text-muted' })}
      <h1 class="${type['heading-lg']} mt-16 mb-32 text-ink">${title}</h1>
      ${body}
    </div>
  </article>`,
})

export const legalPages = [
  page('/terms', 'Terms of Service', terms),
  page('/privacy', 'Privacy Policy', privacy),
  page('/credits', 'Credits', `<div class="whitespace-pre-wrap wrap-anywhere">${linked(credits)}</div>`),
]
