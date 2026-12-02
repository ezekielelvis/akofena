import { Arrow } from '../atoms/Arrow.js'
import { padX, cta, link, type } from '../styles/ui.js'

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
// Near-black glass plates. No backdrop-filter: on a pinned, 3D-transformed section it makes Chrome drop the section's paint.
const plate = 'flex flex-col justify-between aspect-3/4 py-[22px] px-24 text-left rounded-[28px] border border-[rgba(255,255,255,0.1)] [background:linear-gradient(160deg,rgba(255,255,255,0.05),rgba(255,255,255,0)_42%,rgba(255,255,255,0.025)),rgba(10,10,11,0.9)] [box-shadow:inset_0_1px_0_rgba(255,255,255,0.1),inset_0_0_30px_rgba(255,255,255,0.01),0_40px_80px_-30px_#000]'
const fanned = '[--w:clamp(230px,19vw,380px)] w-(--w) absolute top-[62%] left-[calc(50%+(var(--i)-1.5)*var(--w)*0.8)] pointer-events-auto cursor-pointer [&:hover]:border-[rgba(255,255,255,0.32)]'
const railed = 'relative flex-none w-[min(74vw,300px)] sm:w-[min(42vw,320px)] snap-start'
const serif = 'font-editorialnew not-italic font-normal text-[length:clamp(15px,1.25vw,20px)] leading-[1.1] tracking-[-0.01em] text-ink'
const brand = 'flex flex-1 items-center justify-center gap-[12px] min-h-0 my-[12px] font-bold text-[length:clamp(18px,1.8vw,30px)] tracking-[-0.03em] text-ink whitespace-nowrap'

const mark = (c) => `<img src="${c.logo}" alt="${c.name}" class="size-full object-cover rounded-[18px] [filter:saturate(0.95)]" width="288" height="384" loading="lazy" />`
const body = (c) => `<p class="${serif} self-end">${c.figure}</p><div class="${brand}">${mark(c)}</div><p class="${serif}"><b class="font-bold">${c.name}</b><br>${c.caption}</p>`

export const PartnerFan = () => `
  <section id="fan" class="${padX} relative z-10 flex flex-col items-center justify-start overflow-hidden bg-paper py-20 text-center lg:h-screen lg:min-h-screen lg:py-0 lg:pt-[14vh]">
    <div data-fan-head class="relative z-0 will-change-[filter]">
      <h2 class="${type.hero}" aria-label="Choose your legend, then call on them">
        <span class="block">choose your legend,</span><span class="block">then call on them</span>
      </h2>
    </div>

    <div class="pointer-events-none absolute inset-0 hidden lg:block">
      ${cards.map((c, i) => `
        <a href="/legends/${c.id}" data-fan-card aria-label="Read the story of ${c.name}" style="--i:${i}" class="${plate} ${fanned}">${body(c)}</a>`).join('')}
    </div>
    <a href="/legends" data-fan-cta class="${cta} ${type.label} absolute bottom-[4vh] left-1/2 hidden -translate-x-1/2 lg:inline-flex"><span>Explore all 19 legends</span>${Arrow()}</a>

    <div data-rail class="[--edge:clamp(24px,5vw,64px)] mx-[calc(var(--edge)*-1)] mt-10 w-full lg:hidden">
      <ul class="rail-track flex gap-[14px] overflow-x-auto snap-x snap-mandatory [scroll-padding-inline:var(--edge)] pt-[6px] px-(--edge) pb-[10px] [-webkit-overflow-scrolling:touch] overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden text-left list-none focus-visible:[outline:1px_solid_var(--color-line-strong)] focus-visible:[outline-offset:-1px]" tabindex="0" aria-label="Legends. Swipe sideways to see them all.">
        ${cards.map((c) => `<li class="${plate} ${railed}"><a href="/legends/${c.id}" aria-label="Read the story of ${c.name}" class="flex h-full w-full flex-col justify-between">${body(c)}</a></li>`).join('')}
      </ul>
      <div class="rail-dots flex justify-center gap-8 mt-[18px]" aria-hidden="true">${cards.map((_, i) => `<span class="size-[6px] rounded-full bg-line-strong [transition:width_250ms_var(--ease-out),background_250ms_var(--ease-out)] [&.on]:w-[22px] [&.on]:bg-ink ${i === 0 ? 'on' : ''}"></span>`).join('')}</div>
      <a href="/legends" class="${link} ${type.label} mt-4"><span>Explore all 19 legends</span>${Arrow()}</a>
    </div>
  </section>`
