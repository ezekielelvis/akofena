import { padX, btnGhost } from '../styles/ui.js'

// Gold button in the style of the AKOFENA wordmark: gold gradient face, deep-red extruded edge.
const btnGold = 'inline-block pt-[14px] px-[40px] pb-[13px] rounded-[6px] bg-[linear-gradient(180deg,#ffe98a_0%,#fbc82a_48%,#e68a00_100%)] text-[#3b0c0c] text-[length:clamp(18px,1.6vw,22px)] font-extrabold tracking-[0.08em] uppercase leading-none [box-shadow:0_5px_0_#8c1c1c,0_14px_28px_-6px_rgba(0,0,0,0.6)] [text-shadow:0_1px_0_rgba(255,255,255,0.45)] [transition:transform_160ms_var(--ease-out),box-shadow_160ms_var(--ease-out),filter_160ms_ease] active:[transform:translateY(4px)_scale(0.98)] active:[box-shadow:0_1px_0_#8c1c1c,0_6px_14px_-6px_rgba(0,0,0,0.6)] fine:hover:brightness-108'

// Organism: Hero. The game's gameplay video with the wordmark, pitch and buttons bottom left. Sticky and static: the "WE aRE"
// sheet rises over it, and its top edge already peeks at the fold on load.
export const Hero = () => `
  <section id="top" class="${padX} relative z-0 flex min-h-[calc(100svh-16px)] flex-col items-start justify-end overflow-hidden bg-paper pb-[8vh] pt-[120px] [@media(min-width:1024px)_and_(min-height:600px)]:sticky [@media(min-width:1024px)_and_(min-height:600px)]:top-0">
    <video class="pointer-events-none absolute inset-0 size-full object-cover" src="${import.meta.env.BASE_URL}akofena/video/${innerWidth >= 900 && innerWidth * devicePixelRatio >= 1400 ? 'hero-1080' : 'hero'}.mp4" poster="${import.meta.env.BASE_URL}akofena/media/${innerWidth >= 900 ? 'hero-poster' : 'hero-poster-720'}.webp" autoplay muted loop playsinline preload="auto" aria-hidden="true"></video>
    <div class="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(8,8,8,0.85),rgba(8,8,8,0.15)_55%,rgba(8,8,8,0.55))]" aria-hidden="true"></div>
    <h1 class="relative">
      <img data-hero-in src="${import.meta.env.BASE_URL}akofena/media/akofena-logo.png" alt="AKOFENA: Blades of the Ancestors" width="760" height="189" class="w-[clamp(240px,32vw,520px)] drop-shadow-[0_8px_30px_rgba(0,0,0,0.6)]" />
    </h1>
    <p data-hero-in class="relative mt-6 font-display text-[length:clamp(30px,4vw,56px)] leading-[1.08] uppercase text-balance">Fight as the legends of Africa.</p>
    <p data-hero-in class="relative mt-4 max-w-[560px] text-[16px] font-normal leading-[1.55] text-ink/85">Yaa Asantewaa, Shaka, Shango, Kwaku Ananse and 15 more, each with their own weapons, home ground and Legend Art. Free on your phone, tablet or computer, with nothing to download.</p>
    <div data-hero-in class="relative mt-7 flex flex-wrap items-center gap-4">
      <a href="https://akofena.reluspatial.com/" class="${btnGold}">Play now</a>
      <button type="button" data-trailer class="${btnGhost}" aria-haspopup="dialog">▶&#xFE0E; Watch the trailer · 0:31</button>
    </div>
  </section>`
