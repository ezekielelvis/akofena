// Organism: Hero. The game's gameplay video with just the AKOFENA wordmark, bottom left. Sticky and static: the "WE aRE"
// sheet rises over it, and its top edge already peeks at the fold on load.
export const Hero = () => `
  <section id="top" class="pad-x relative z-0 flex min-h-[calc(100svh-16px)] flex-col items-start justify-end overflow-hidden bg-paper pb-[8vh] [@media(min-width:1024px)_and_(min-height:780px)]:sticky [@media(min-width:1024px)_and_(min-height:780px)]:top-0">
    <video class="pointer-events-none absolute inset-0 size-full object-cover" src="${import.meta.env.BASE_URL}akofena/video/hero.mp4" poster="${import.meta.env.BASE_URL}akofena/media/hero-poster.webp" autoplay muted loop playsinline preload="auto" aria-hidden="true"></video>
    <div class="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(8,8,8,0.85),rgba(8,8,8,0.15)_55%,rgba(8,8,8,0.55))]" aria-hidden="true"></div>
    <h1 class="relative">
      <img data-hero-in src="${import.meta.env.BASE_URL}akofena/media/akofena-logo.png" alt="AKOFENA: Blades of the Ancestors" width="760" height="189" class="w-[clamp(240px,32vw,520px)] drop-shadow-[0_8px_30px_rgba(0,0,0,0.6)]" />
    </h1>
    <a data-hero-in href="https://akofena.reluspatial.com/" class="btn-gold relative mt-6">Play now</a>
  </section>`
