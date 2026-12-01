import { Label } from '../atoms/Label.js'
import { Arrow } from '../atoms/Arrow.js'

// Organism: the legends. Two layouts for the same four cards (portraits and Legend Arts from the game):
//  - Wide screens (1024px and up): the pinned card fan. Near-black glass plates with a very large radius and a soft edge,
//    overlapping at staggered heights, the right-hand two tilted. The headline sits above them and nothing covers it.
//  - Phones and tablets: a swipeable rail of the same plates (scroll-snap, a card peeking in from the right, position dots).
const A = (p) => `${import.meta.env.BASE_URL}akofena/${p}`
const cards = [
  { id: 'yaa', name: 'Yaa Asantewaa', logo: A('portraits/yaa.webp'), figure: 'The Queen Mother Who Said No', caption: 'Legend Art: The Shot Before the Chiefs' },
  { id: 'shango', name: 'Shango', logo: A('portraits/shango.webp'), figure: 'Thunder at the Threshold', caption: 'Legend Art: Storm of Axes' },
  { id: 'amina', name: 'Queen Amina', logo: A('portraits/amina.webp'), figure: 'The Road-Opening Queen', caption: 'Legend Art: The Open Road' },
  { id: 'ananse', name: 'Kwaku Ananse', logo: A('portraits/ananse.webp'), figure: 'The Man Who Bought the Stories', caption: 'Legend Art: The Stories Are Mine' },
]
const mark = (c) => `<img src="${c.logo}" alt="${c.name}" class="fan-portrait" width="288" height="384" loading="lazy" />`
const body = (c) => `<p class="fan-serif fan-figure">${c.figure}</p><div class="fan-brand">${mark(c)}</div><p class="fan-serif fan-caption"><b>${c.name}</b><br>${c.caption}</p>`

export const PartnerFan = () => `
  <section id="fan" class="pad-x relative z-10 flex flex-col items-center justify-start overflow-hidden bg-paper py-20 text-center lg:h-screen lg:min-h-screen lg:py-0 lg:pt-[14vh]">
    <div data-fan-head class="relative z-0 will-change-[filter]">
      ${Label('The roster · 19 legends', { cls: 'text-muted' })}
      <h2 class="t-hero mt-6" aria-label="Choose your legend">
        <span class="block"><em>choose</em> your legend,</span><span class="block"><em>then</em> call on them</span>
      </h2>
    </div>

    <div class="pointer-events-none absolute inset-0 hidden lg:block">
      ${cards.map((c, i) => `
        <a href="/legends/${c.id}" data-fan-card aria-label="Read the story of ${c.name}" style="--i:${i}" class="fan-card">${body(c)}</a>`).join('')}
    </div>
    <a href="/legends" data-fan-cta class="cta t-label absolute bottom-[4vh] left-1/2 hidden -translate-x-1/2 lg:inline-flex"><span>Explore all 19 legends</span>${Arrow()}</a>

    <div data-rail class="partner-rail mt-10 w-full lg:hidden">
      <ul class="rail-track" tabindex="0" aria-label="Legends. Swipe sideways to see them all.">
        ${cards.map((c) => `<li class="fan-card fan-card--rail"><a href="/legends/${c.id}" aria-label="Read the story of ${c.name}" class="flex h-full w-full flex-col justify-between">${body(c)}</a></li>`).join('')}
      </ul>
      <div class="rail-dots" aria-hidden="true">${cards.map((_, i) => `<span class="${i === 0 ? 'on' : ''}"></span>`).join('')}</div>
      <a href="/legends" class="link t-label mt-4"><span>Explore all 19 legends</span>${Arrow()}</a>
    </div>
  </section>`
