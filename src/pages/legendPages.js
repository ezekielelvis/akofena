import { routeTheme, PLAY_URL } from '../data/content.js'
import { legends } from '../data/legends.js'
import { moves, stages } from '../data/game.js'
import { stageCard } from '../organisms/Arena.js'
import { stories } from '../data/stories/index.js'
import { PageHero, Rise } from '../organisms/PageHero.js'
import { Label } from '../atoms/Label.js'
import { Arrow } from '../atoms/Arrow.js'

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

const card = (l) => {
  const s = stories[l.id]
  return `
  <a href="/legends/${l.id}" data-reveal class="lcard group" aria-label="${esc(l.name)}: ${esc(l.epithet)}">
    <img src="${A(`key/${l.id}.webp`)}" alt="" width="1536" height="864" loading="lazy" decoding="async" />
    <span class="lcard-body">
      <span class="lcard-name">${l.name}</span>
      <span class="lcard-epithet">${l.epithet}</span>
    </span>
  </a>`
}

const LegendsIndex = () => `
  <section class="pad-x section bg-paper">
    <div class="grid gap-48 lg:grid-cols-[1fr_1.2fr]">
      <div>
        ${Label('How to read these pages', { cls: 'text-muted' })}
        <h2 class="t-heading mt-6 !normal-case">Not every story rests on the same evidence.</h2>
      </div>
      <div class="prose-legend">
        <p>Every legend in AKOFENA is rooted in African history, tradition or folklore. A queen who led a war in 1900 left letters, newspaper reports and official records. A founding hero of a coastal people is known through oral tradition kept by drummers, priests and elders. A spider who bought every story from the Sky God is not a person at all.</p>
        <p>Each page here says plainly which kind of story it is, and keeps <b>what the record shows</b> apart from <b>what tradition remembers</b>. Where historians disagree, or where we have found little firm writing, we say so rather than fill the gap.</p>
        <p class="note">These pages are an educational summary written for this site. Dates marked "c." are approximate, and spellings of African names vary between sources. Check what matters against the books listed at the foot of each page, and with the communities whose histories these are.</p>
      </div>
    </div>
  </section>
  ${GROUPS.map(([g, blurb]) => {
    const list = legends.filter((l) => groupOf(stories[l.id].evidence) === g)
    if (!list.length) return ''
    return `
    <section class="pad-x pb-80 bg-paper">
      <div class="max-w-[1400px]">
        ${Label(`${g} · ${list.length}`, { cls: 'text-[var(--page)]' })}
        <p class="t-lead mt-3 max-w-[640px] text-muted">${blurb}</p>
        <div class="lgrid mt-8">${list.map(card).join('')}</div>
      </div>
    </section>`
  }).join('')}
  <section class="pad-x pb-112 bg-paper"><a href="${PLAY_URL}" class="btn-outline t-label"><span>Play as any of them</span>${Arrow()}</a></section>`

export const LegendsPage = {
  path: '/legends', theme: routeTheme.home, title: 'The Legends | AKOFENA: Blades of the Ancestors', curtain: 'The Legends',
  render: () => PageHero({ label: '19 legends of Africa', title: 'Legends', text: 'Read who they were. History, tradition and folklore from Ghana, Togo, Benin, Nigeria, Burkina Faso and South Africa, kept apart so you can tell which is which.' }) + Rise(LegendsIndex()),
}

const para = (t) => `<p data-s>${t}</p>`

// One row of the long read: a quiet heading on the left, the text on the right. A hairline draws in above it.
const row = (heading, body) => `
  <section class="ssec" data-story-sec>
    <h2 data-s>${heading}</h2>
    <div class="sbody">${body}</div>
  </section>`

// In the ring: the Legend Art, the home stage and the move list, from the game's own data.
const ring = (l) => {
  const m = moves[l.id], stage = stages.find((s) => s.home.includes(l.id))
  const byName = new Map() // the same move can answer to several inputs
  m.specials.forEach(([name, input]) => byName.set(name, [...(byName.get(name) ?? []), input]))
  const clip = ['shango', 'amina', 'yennenga', 'ananse', 'tohazie', 'agorkoli'].includes(l.id)
    ? `<div class="media-frame" data-s><video data-src="${A(`video/art-${l.id}.mp4`)}" poster="${A(`media/art-${l.id}.webp`)}" muted loop playsinline preload="none" aria-label="${esc(l.name)}’s Legend Art in a match"></video></div>` : ''
  const line = (name, input, cls = '') => `<li class="${cls}"><b>${name}</b><kbd>${input}</kbd></li>`
  return row('In the ring', `${clip}
    <ul class="movelist" data-s>${line(`${m.art[0]}<small>Legend Art · full meter</small>`, m.art[1], 'is-art')}${[...byName].map(([n, inputs]) => line(n, inputs.join(' &nbsp; '))).join('')}</ul>
    <p class="fineprint" data-s>Inputs assume you face right. T is the trait button and H is Heavy. The game’s own move list and Basic Training have the full detail.</p>
    ${stage ? `<div data-s class="mt-8">${stageCard(stage)}</div>` : ''}`)
}

function legendPage(l, i) {
  const s = stories[l.id]
  const prev = legends[(i + legends.length - 1) % legends.length], next = legends[(i + 1) % legends.length]
  const render = () => `
    <div data-read-progress class="read-progress" aria-hidden="true"></div>
    <section id="top" class="pad-x relative flex min-h-[82svh] flex-col justify-end overflow-hidden bg-paper pb-48 pt-[150px] md:min-h-[88svh] md:pb-80 md:pt-[200px]">
      <img src="${A(`key/${l.id}.webp`)}" alt="${esc(`${l.name}, ${l.epithet}`)}" width="1536" height="864" class="absolute inset-0 size-full object-cover" />
      <div class="absolute inset-0 bg-[linear-gradient(to_top,var(--color-paper)_4%,rgba(8,8,8,0.55)_45%,rgba(8,8,8,0.35))]" aria-hidden="true"></div>
      <div class="relative max-w-[1100px]">
        <a href="/legends" data-hero-in class="link t-label mb-8 inline-flex"><span>All legends</span></a>
        <p data-hero-in class="t-caption text-[var(--page)]">${s.evidence}<span class="text-muted"> &nbsp;/&nbsp; ${esc(s.where)} &nbsp;/&nbsp; ${esc(s.when)}</span></p>
        <h1 class="t-display mt-6"><span class="block overflow-hidden pb-[0.06em]"><span data-hero-line class="block">${l.name}</span></span></h1>
        <p data-hero-in class="t-lead mt-6 max-w-[640px] !text-[26px] text-[var(--page)]">${l.epithet}</p>
        <p data-hero-in class="mt-4 max-w-[620px] text-[17px] leading-[1.55] text-muted">${l.teaser}</p>
      </div>
    </section>
    ${Rise(`
    <div class="story pad-x">
      <dl class="facts" data-facts>${s.facts.map(([k, v]) => `<div data-f><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>

      <div data-story>
        ${ring(l)}
        ${s.sections.map((sec) => row(sec.h, sec.p.map(para).join(''))).join('')}
        ${row(s.remembered.h, s.remembered.p.map(para).join(''))}


        ${row('Still unsettled', `<ul class="plain">${s.debated.map((d) => `<li data-s>${esc(d)}</li>`).join('')}</ul>`)}
        ${row('Today', s.legacy.map(para).join(''))}
        ${row('Timeline', `<ol class="dates">${s.timeline.map(([d, t]) => `<li data-s><b>${esc(d)}</b><span>${esc(t)}</span></li>`).join('')}</ol>`)}
        ${row('Further reading', `<ul class="plain books">${s.reading.map((r) => `<li data-s>${esc(r)}</li>`).join('')}</ul><p class="fineprint" data-s>An educational summary written for this site. Where sources disagree, check the books above and the communities whose history this is.</p>`)}
      </div>

      <nav class="pager" aria-label="More legends">
        <a href="/legends/${prev.id}"><span class="t-caption">Previous</span><b>${prev.name}</b></a>
        <a href="/legends" class="pager-mid"><span class="t-caption">Back to</span><b>All 19 legends</b></a>
        <a href="/legends/${next.id}" class="pager-r"><span class="t-caption">Next</span><b>${next.name}</b></a>
      </nav>
    </div>`)}`
  return { path: `/legends/${l.id}`, theme: routeTheme.home, title: `${l.name}: ${l.epithet} | AKOFENA Legends`, curtain: l.name, render }
}

export const legendPages = legends.map(legendPage)
