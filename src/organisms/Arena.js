import { Label } from '../atoms/Label.js'
import { Arrow } from '../atoms/Arrow.js'
import { stages } from '../data/game.js'
import { legends } from '../data/legends.js'
import { PLAY_URL } from '../data/content.js'
import { padX, section, link, btnGhost, type } from '../styles/ui.js'

// Organisms drawn from the game's welcome page: Legend Arts, home stages and the trailer.
// Full-screen numbers. Plays and players are figures supplied by the project owner: update them here.
// animations/media.js adds .is-in when the screen is in view; the CSS choreography hangs off that (--d is each delay).
// Numbers screen: words rise from masks, figures lift and count. `.is-armed` / `.is-in` are set by animations/media.js.
const rise = '[.is-armed_&]:opacity-0 [.is-armed_&]:[translate:0_32px] [.is-armed.is-in_&]:opacity-100 [.is-armed.is-in_&]:[translate:0_0] [.is-armed.is-in_&]:[transition:opacity_700ms_var(--ease-out)_var(--d,0ms),translate_900ms_var(--ease-out)_var(--d,0ms)]'
const mask = 'block overflow-hidden align-bottom pt-[0.06em] px-[0.2em]'
const masked = 'block [.is-armed_&]:[translate:0_110%] [.is-armed.is-in_&]:[translate:0_0] [.is-armed.is-in_&]:[transition:translate_900ms_var(--ease-out)_var(--d)]'
const count = (n, suffix) => `<span data-count="${n}" data-suffix="" class="text-(--page)">${n}</span><i class="not-italic text-[0.55em] align-[0.55em] ml-[0.04em] text-(--page)">${suffix}</i>`
const big = (n, suffix, label, d) => `
  <li style="--d:${d}ms" class="grid justify-items-center gap-[4px]">
    <b class="${rise} font-display font-normal text-[length:clamp(56px,min(11vw,17svh),170px)] leading-[1.05] whitespace-nowrap tabular-nums">${count(n, suffix)}</b>
    <span class="${rise} font-display text-[length:clamp(20px,2.2vw,32px)] uppercase">${label}</span>
  </li>`
export const Stats = () => `
  <section id="stats" class="${padX} relative z-10 isolate flex flex-col items-center justify-center gap-[clamp(24px,4vh,48px)] min-h-svh pt-[96px] pb-48 overflow-hidden bg-black text-center" data-inview aria-labelledby="statsTitle">
    <h2 id="statsTitle" class="${type.hero}" aria-label="AKOFENA in numbers">
      <span class="${mask}"><span class="${masked}" style="--d:100ms">AKOFENA</span></span>
      <span class="${mask}"><span class="${masked}" style="--d:220ms">in numbers</span></span>
    </h2>
    <ul class="list-none grid grid-cols-2 gap-y-[clamp(24px,5vh,56px)] gap-x-[clamp(16px,5vw,80px)] w-full max-w-[1100px]">${big(200, 'K+', 'Plays', 450)}${big(55, 'K+', 'Players', 580)}${big(521, 'K+', 'Cowries earned', 710)}${big(181, '', 'Tournaments created', 840)}</ul>
  </section>`

// The trailer, played full screen from the hero button.
export const TrailerDialog = () => `
  <dialog id="trailer" class="w-screen h-dvh max-w-none max-h-none m-0 p-0 border-0 bg-black text-ink" aria-label="AKOFENA trailer">
    <div class="trailer-stage relative size-full bg-black">
      <video class="size-full object-contain" controls playsinline preload="none" data-wide="${A('video/trailer-16x9.mp4')}" data-tall="${A('video/trailer-9x16.mp4')}"></video>
      <form method="dialog" class="absolute top-16 right-16"><button class="${btnGhost}">Close ✕</button></form>
    </div>
  </dialog>`

// Videos carry data-src only; animations/media.js loads and plays them when they come into view.
const A = (p) => `${import.meta.env.BASE_URL}akofena/${p}`
const nameOf = (id) => legends.find((l) => l.id === id)?.name
export const homeOf = (stage) => (stage.home.length > 1 ? 'the Three Who Walked' : nameOf(stage.home[0]))

const head = (label, title, text) => `
  <div class="mb-48 max-w-[760px]">
    ${Label(label, { cls: 'text-[var(--page)]' })}
    <h2 class="${type['heading-lg']} mt-6">${title}</h2>
    <p class="${type.lead} mt-6 text-muted">${text}</p>
  </div>`

const clip = (src, poster, label, cls) => `<video class="w-full object-cover rounded-[18px] bg-panel ${cls}" data-src="${A(`video/${src}.mp4`)}" poster="${A(`media/${poster}.webp`)}" muted loop playsinline preload="none" aria-label="${label}"></video>`

const arrowBtn = 'absolute z-2 top-1/2 [translate:0_-50%] size-[60px] max-[701px]:size-[44px] rounded-full border border-[rgba(243,239,239,0.55)] bg-[rgba(0,0,0,0.6)] text-ink text-[24px] max-[701px]:text-[18px] cursor-pointer [transition:border-color_160ms_ease,scale_160ms_var(--ease-out)] [&:hover]:border-ink active:[scale:0.95]'
const arts = ['shango', 'amina', 'yennenga', 'ananse', 'tohazie', 'agorkoli']
export const LegendArts = () => `
  <section id="arts" class="relative z-10 flex flex-col justify-center gap-[28px] min-h-svh pt-[88px] pb-[40px] bg-paper text-center" aria-labelledby="artsTitle" aria-roledescription="carousel">
    <h2 id="artsTitle" class="${type.hero}">Legend Arts</h2>
    <div class="car-track [--w:calc(100%-clamp(24px,4vw,64px))] relative flex gap-8 overflow-x-auto snap-x snap-mandatory px-[calc(clamp(24px,4vw,64px)/2)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" data-car tabindex="0" aria-label="Legend Arts. Scroll sideways for more.">
      ${arts.map((id) => {
        const l = legends.find((x) => x.id === id)
        return `<a href="/legends/${id}" class="relative flex-none w-(--w) snap-center opacity-35 [scale:0.94] [transition:opacity_500ms_var(--ease-out),scale_500ms_var(--ease-out)] [&.on]:opacity-100 [&.on]:[scale:1]">${clip(`art-${id}`, `art-${id}`, `${l.name}’s Legend Art in a match`, 'h-[calc(100svh-270px)] min-h-[360px] max-[701px]:h-[64svh]')}<span class="block absolute inset-x-0 bottom-0 pt-[64px] px-[28px] pb-[22px] rounded-b-[18px] text-left text-[15px] text-ink bg-[linear-gradient(to_top,rgba(0,0,0,0.85),transparent)]"><b class="block font-display font-normal text-[length:clamp(28px,3.5vw,52px)] leading-[1.15] uppercase text-ink">${l.name}</b>${l.art}</span></a>`
      }).join('')}
    </div>
    <div class="car-controls flex items-center justify-center gap-24 h-[10px]">
      <button type="button" class="${arrowBtn} left-[clamp(20px,3vw,52px)]" data-car-step="-1" aria-label="Previous Legend Art">←</button>
      <div class="car-dots flex gap-8" aria-hidden="true">${arts.map((_, i) => `<i class="size-[7px] rounded-full bg-line-strong [transition:width_250ms_var(--ease-out),background_250ms] [&.on]:w-[24px] [&.on]:bg-(--page) ${i ? '' : 'on'}"></i>`).join('')}</div>
      <button type="button" class="${arrowBtn} right-[clamp(20px,3vw,52px)]" data-car-step="1" aria-label="Next Legend Art">→</button>
    </div>
  </section>`

const caption = 'opacity-0 [translate:0_24px] [transition:opacity_500ms_var(--ease-out),translate_700ms_var(--ease-out)] [.pl-slide.on_&]:opacity-100 [.pl-slide.on_&]:[translate:0_0] [.pl-slide.on_&]:[transition-delay:250ms]'
// the active tab's bar fills while the places advance by themselves (.is-auto)
const tabBar = `relative h-[3px] rounded-[3px] overflow-hidden bg-[rgba(243,239,239,0.25)] [.on>&]:after:content-[''] [.on>&]:after:absolute [.on>&]:after:inset-0 [.on>&]:after:bg-(--page) [.on>&]:after:origin-left [.is-auto_.on>&]:after:[animation:pl-fill_5s_linear_both]`

// Home shows five places, one at a time and full screen. /stages tells the rest.
const featured = ['kumase-1900', 'kakum-night', 'keta-anyako', 'great-accra-1625', 'zazzau-road'].map((id) => stages.find((s) => s.id === id))
export const HomeGrounds = () => `
  <section id="places" class="relative z-10 isolate h-svh min-h-[560px] overflow-hidden bg-black after:content-[''] after:absolute after:inset-0 after:z-1 after:pointer-events-none after:bg-[linear-gradient(to_bottom,rgba(0,0,0,0.75),rgba(0,0,0,0)_40%,rgba(0,0,0,0)_50%,rgba(0,0,0,0.92))]" aria-labelledby="placesTitle" aria-roledescription="carousel">
    ${featured.map((s, i) => `
      <figure class="pl-slide absolute inset-0 opacity-0 invisible [transition:opacity_900ms_ease,visibility_0s_900ms] [&.on]:opacity-100 [&.on]:visible [&.on]:[transition:opacity_900ms_ease] ${i ? '' : 'on'}">
        <img src="${A(`stages/${s.id}.webp`)}" alt="${s.name}, ${s.subtitle}" loading="lazy" decoding="async" class="size-full object-cover [scale:1.12] [transition:scale_6s_linear] [.pl-slide.on_&]:[scale:1] motion-reduce:[scale:1] motion-reduce:[transition:none]" />
        <figcaption class="${padX} absolute z-2 inset-x-0 bottom-[130px] max-[701px]:bottom-[170px] grid gap-[6px] text-[15px] text-[rgba(243,239,239,0.85)]"><span class="${caption}">${s.subtitle}</span><b class="${caption} font-display font-normal text-[length:clamp(44px,8vw,132px)] leading-[1.05] uppercase text-ink">${s.name}</b><span class="${caption}">Home of ${homeOf(s)}</span></figcaption>
      </figure>`).join('')}
    <h2 id="placesTitle" class="${type.hero} absolute z-2 top-[84px] inset-x-24">Home stages</h2>
    <div class="${padX} absolute z-3 inset-x-0 bottom-24 flex flex-wrap [align-items:end] justify-between gap-y-16 gap-x-32">
      <div class="pl-tabs flex-[1_1_600px] flex gap-[12px] overflow-x-auto [scrollbar-width:none]">${featured.map((s, i) => `<button type="button" class="flex-[1_0_140px] grid gap-[10px] text-left text-[13px] cursor-pointer text-[rgba(243,239,239,0.55)] [&.on]:text-ink ${i ? '' : 'on'}" aria-pressed="${!i}"><i class="${tabBar}"></i>${s.name}</button>`).join('')}</div>
      <a href="/stages" class="${btnGhost}">All ${stages.length} stages →</a>
    </div>
  </section>`

// The "Read more" clip, shown on the stages page.
export const ReadMore = () => `
  <section class="${padX} ${section} grid items-center gap-48 bg-paper lg:grid-cols-[1.3fr_1fr]">
    <div>${clip('read-more-720', 'read-more', 'On the character select, Read more opens a legend’s story', 'aspect-video')}</div>
    <div>
      <h3 class="${type.heading}">Read more</h3>
      <p class="${type.lead} mt-6 text-muted">On the character select, Read more tells you who each legend really was, with history and legend kept apart.</p>
      <a href="/legends" class="${link} ${type.label} mt-8"><span>Read the legends here</span>${Arrow()}</a>
    </div>
  </section>`

const text = encodeURIComponent('Fight as the legends of Africa in AKOFENA: Blades of the Ancestors. Free in your browser:')
const url = encodeURIComponent(PLAY_URL)
export const share = [
  ['WhatsApp', `https://wa.me/?text=${text}%20${url}`],
  ['X', `https://twitter.com/intent/tweet?text=${text}&url=${url}`],
  ['Facebook', `https://www.facebook.com/sharer/sharer.php?u=${url}`],
]
