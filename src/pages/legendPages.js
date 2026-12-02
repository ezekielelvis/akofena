import { routeTheme, PLAY_URL } from '../data/content.js'
import { legends } from '../data/legends.js'
import { stories } from '../data/stories/index.js'
import { PageHero, Rise } from '../organisms/PageHero.js'
import { Label } from '../atoms/Label.js'
import { Arrow } from '../atoms/Arrow.js'
import { anton, padX, section, link, btnOutline, story, type } from '../styles/ui.js'

// Pages: /legends (the index) and /legends/<id> (one long page per legend, written for learning).
const A = (p) => `${import.meta.env.BASE_URL}akofena/${p}`
const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;')

const GROUPS = [
  ['Documented history', 'People who appear in written records from their own time or soon after, alongside oral history.'],
  ['History and oral tradition', 'Real historical settings and probably real people, whose stories were carried mainly by oral tradition and written down later.'],
  ['Inspired by documented history', 'Original fighters built on a real institution rather than a single named person.'],
  ['Oral tradition', 'Founders and heroes known through the memory of the peoples who tell their stories. The details vary by teller.'],
  ['Folklore', 'Stories understood as stories: tales and beliefs, not claims about a person.'],
  ['Religion and oral tradition', 'Figures who are also honoured in living religious practice.'],
]
const groupOf = (e) => GROUPS.find(([g]) => g === e) ? e : 'Oral tradition'

// Index cards: the picture, the text inside, a soft shadow rising from the bottom edge
const lcard = `relative block aspect-video overflow-hidden isolate rounded-[18px] border border-line bg-panel [transition:transform_0.35s_var(--ease-out),border-color_0.3s,box-shadow_0.35s] [&:hover]:[transform:translateY(-4px)] [&:hover]:border-(--page) [&:hover]:[box-shadow:0_18px_40px_-22px_rgba(0,0,0,0.9)] [&:hover_img]:[transform:scale(1.05)] after:content-[''] after:absolute after:inset-0 after:-z-1 after:pointer-events-none after:bg-[linear-gradient(to_top,rgba(8,8,8,0.88)_0%,rgba(8,8,8,0.5)_26%,rgba(8,8,8,0)_55%)]`
const indexText = 'text-[18px] leading-[1.7] text-[rgba(243,239,239,0.82)] text-pretty [&+p]:mt-[1em] [:where(&_b)]:font-semibold [:where(&_b)]:text-linen'
// The opener: below desktop the facts stack, with tighter tracking and a darker wash so they stay readable.
const shade = 'bg-[linear-gradient(to_top,var(--color-paper)_6%,rgba(8,8,8,0.82)_55%,rgba(8,8,8,0.3))] lg:bg-[linear-gradient(to_top,var(--color-paper)_4%,rgba(8,8,8,0.55)_45%,rgba(8,8,8,0.35))]'
const meta = `text-muted before:content-['/'] before:mx-[0.9em] max-lg:block max-lg:text-[rgba(243,239,239,0.82)] max-lg:before:content-none`
// Phones and tablets: Previous and Next share a row, the way back sits under them.
const pager = 'grid content-start gap-[4px] py-[28px] [transition:transform_200ms_var(--ease-out),color_200ms_ease] active:[transform:scale(0.98)] fine:hover:text-(--page)'
const pagerName = `${anton} text-[length:clamp(22px,2.4vw,34px)] uppercase leading-none`

const card = (l) => {
  const s = stories[l.id]
  return `
  <a href="/legends/${l.id}" data-reveal class="${lcard}" aria-label="${esc(l.name)}: ${esc(l.epithet)}">
    <img src="${A(`key/${l.id}.webp`)}" alt="" width="1536" height="864" loading="lazy" decoding="async" class="absolute inset-0 -z-2 size-full object-cover [transition:transform_0.7s_var(--ease-out)]" />
    <span class="absolute inset-x-0 bottom-0 flex flex-col gap-[2px] py-[20px] px-[22px]">
      <span class="${anton} text-[length:clamp(20px,2.2vw,26px)] uppercase leading-[1.05]">${l.name}</span>
      <span class="font-editorialnew italic text-[17px] text-[rgba(243,239,239,0.82)]">${l.epithet}</span>
    </span>
  </a>`
}

const LegendsIndex = () => `
  <section class="${padX} ${section} bg-paper">
    <div class="grid gap-48 lg:grid-cols-[1fr_1.2fr]">
      <div>
        ${Label('How to read these pages', { cls: 'text-muted' })}
        <h2 class="${type.headingBase} mt-6">Not every story rests on the same evidence.</h2>
      </div>
      <div>
        <p class="${indexText}">Every legend in AKOFENA is rooted in African history, tradition or folklore. A queen who led a war in 1900 left letters, newspaper reports and official records. A founding hero of a coastal people is known through oral tradition kept by drummers, priests and elders. A spider who bought every story from the Sky God is not a person at all.</p>
        <p class="${indexText}">Each page here says plainly which kind of story it is, and keeps <b>what the record shows</b> apart from <b>what tradition remembers</b>. Where historians disagree, or where we have found little firm writing, we say so rather than fill the gap.</p>
        <p class="mt-[1em] text-[14px] leading-[1.7] text-muted text-pretty">These pages are an educational summary written for this site. Dates marked "c." are approximate, and spellings of African names vary between sources. Check what matters against the books listed at the foot of each page, and with the communities whose histories these are.</p>
      </div>
    </div>
  </section>
  ${GROUPS.map(([g, blurb]) => {
    const list = legends.filter((l) => groupOf(stories[l.id].evidence) === g)
    if (!list.length) return ''
    return `
    <section class="${padX} pb-80 bg-paper">
      <div class="max-w-[1400px]">
        ${Label(`${g} · ${list.length}`, { cls: 'text-[var(--page)]' })}
        <p class="${type.lead} mt-3 max-w-[640px] text-muted">${blurb}</p>
        <div class="mt-8 grid grid-cols-[repeat(auto-fill,minmax(min(100%,420px),1fr))] gap-[18px]">${list.map(card).join('')}</div>
      </div>
    </section>`
  }).join('')}
  <section class="${padX} pb-112 bg-paper"><a href="${PLAY_URL}" class="${btnOutline} ${type.label}"><span>Play as any of them</span>${Arrow()}</a></section>`

export const LegendsPage = {
  path: '/legends', theme: routeTheme.home, title: 'The Legends | AKOFENA: Blades of the Ancestors', curtain: 'The Legends',
  render: () => PageHero({ label: '19 legends of Africa', title: 'Legends', text: 'Read who they were. History, tradition and folklore from Ghana, Togo, Benin, Nigeria, Burkina Faso and South Africa, kept apart so you can tell which is which.' }) + Rise(LegendsIndex()),
}

const para = (t) => `<p data-s class="${story.para}">${t}</p>`

// One row of the long read: a quiet heading on the left, the text on the right. A hairline draws in above it.
const row = (heading, body) => `
  <section class="${story.section}" data-story-sec>
    <h2 data-s class="${story.heading}">${heading}</h2>
    <div class="${story.body}">${body}</div>
  </section>`

function legendPage(l, i) {
  const s = stories[l.id]
  const prev = legends[(i + legends.length - 1) % legends.length], next = legends[(i + 1) % legends.length]
  const render = () => `
    <div data-read-progress class="fixed inset-x-0 top-0 z-45 h-[2px] bg-(--page) [transform:scaleX(0)] origin-left pointer-events-none" aria-hidden="true"></div>
    <section id="top" class="${padX} relative flex min-h-[82svh] flex-col justify-end overflow-hidden bg-paper pb-48 pt-[150px] md:min-h-[88svh] md:pb-80 md:pt-[200px]">
      <img src="${A(`key/${l.id}.webp`)}" alt="${esc(`${l.name}, ${l.epithet}`)}" width="1536" height="864" class="absolute inset-0 size-full object-cover" />
      <div class="${shade} absolute inset-0" aria-hidden="true"></div>
      <div class="relative max-w-[1100px]">
        <a href="/legends" data-hero-in class="${link} ${type.label} mb-8"><span>All legends</span></a>
        <p data-hero-in class="text-(length:--text-caption) leading-(--leading-caption) max-lg:leading-[1.7] tracking-[0.2em] max-lg:tracking-[0.1em] uppercase font-normal text-(--page)">${s.evidence}<span class="${meta}">${esc(s.where)}</span><span class="${meta}">${esc(s.when)}</span></p>
        <h1 class="${type.display} mt-6"><span class="block overflow-hidden pb-[0.06em]"><span data-hero-line class="block">${l.name}</span></span></h1>
        <p data-hero-in class="font-editorialnew italic font-normal tracking-[-0.02em] mt-6 max-w-[640px] text-[length:clamp(21px,5.4vw,26px)] leading-[1.3] text-(--page) text-balance">${l.epithet}</p>
        <p data-hero-in class="mt-4 max-w-[620px] text-[17px] leading-[1.55] text-muted">${l.teaser}</p>
      </div>
    </section>
    ${Rise(`
    <div class="${story.wrap} ${padX}">
      <dl class="max-w-[1240px] mx-auto grid grid-cols-[repeat(auto-fit,minmax(min(100%,150px),1fr))] gap-y-[22px] gap-x-[clamp(20px,3vw,48px)] py-[28px]" data-facts>${s.facts.map(([k, v]) => `<div data-f><dt class="text-[11px] tracking-[0.1em] uppercase text-muted">${esc(k)}</dt><dd class="mt-[6px] text-[16px] leading-[1.4] text-balance">${esc(v)}</dd></div>`).join('')}</dl>

      <div data-story>
        ${s.sections.map((sec) => row(sec.h, sec.p.map(para).join(''))).join('')}
        ${row(s.remembered.h, s.remembered.p.map(para).join(''))}


        ${row('Still unsettled', `<ul class="${story.list}">${s.debated.map((d) => `<li data-s class="${story.item}">${esc(d)}</li>`).join('')}</ul>`)}
        ${row('Today', s.legacy.map(para).join(''))}
        ${row('Timeline', `<ol class="list-none tabular-nums">${s.timeline.map(([d, t]) => `<li data-s class="grid grid-cols-[minmax(110px,0.34fr)_1fr] gap-[20px] py-[10px]"><b class="text-[17px] font-medium tracking-[0.02em] text-(--page)">${esc(d)}</b><span class="${story.span}">${esc(t)}</span></li>`).join('')}</ol>`)}
        ${row('Further reading', `<ul class="${story.list}">${s.reading.map((r) => `<li data-s class="${story.item} font-editorialnew italic">${esc(r)}</li>`).join('')}</ul><p class="${story.fineprint}" data-s>An educational summary written for this site. Where sources disagree, check the books above and the communities whose history this is.</p>`)}
      </div>

      <nav class="max-w-[1240px] mx-auto grid grid-cols-[1fr_1fr] lg:grid-cols-[1fr_1fr_1fr] items-start gap-x-[20px] mt-[clamp(48px,7vw,112px)] border-t border-line lg:border-t-0" aria-label="More legends">
        <a href="/legends/${prev.id}" class="${pager}"><span class="${type.caption} text-muted">Previous</span><b class="${pagerName}">${prev.name}</b></a>
        <a href="/legends" class="${pager} justify-items-center text-center col-span-full row-start-2 border-t border-line lg:col-auto lg:row-auto lg:border-t-0"><span class="${type.caption} text-muted">Back to</span><b class="${pagerName}">All 19 legends</b></a>
        <a href="/legends/${next.id}" class="${pager} text-right justify-items-end"><span class="${type.caption} text-muted">Next</span><b class="${pagerName}">${next.name}</b></a>
      </nav>
    </div>`)}`
  return { path: `/legends/${l.id}`, theme: routeTheme.home, title: `${l.name}: ${l.epithet} | AKOFENA Legends`, curtain: l.name, render }
}

export const legendPages = legends.map(legendPage)
