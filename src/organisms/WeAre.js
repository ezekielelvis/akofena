// Organism: the "WE aRE" sheet. Ember orange, the site's accent colour, with near-black lettering. (A live backdrop-filter on a pinned, zoomed section made Chrome drop its paint, so there is none.)
// rounded top, rises over the static hero. The three type pieces converge as it rises, then the whole wordmark zooms
// into the R (scenes.js). The letters stay near-black, so as the sheet darkens to the manifesto's ground they merge with it.
export const WeAre = () => `
  <section id="weare" data-rise class="pad-x relative flex min-h-svh flex-col items-center justify-center overflow-hidden rounded-t-xl bg-[#f2631f] text-[#080808]">
    <div data-weare-bg aria-hidden="true" class="pointer-events-none absolute inset-0 " style="background-image:linear-gradient(165deg,#ff8f45 0%,#f2631f 55%,#d9490f 100%)"></div>
    <div data-weare class="relative w-full text-center">
      <h2 data-invert class="t-mega flex items-baseline justify-center" aria-label="We are">
        <span data-weare-piece="left">WE</span>
        <span data-weare-piece="accent" class="font-dirtyline-36-daysoftype-2022 mx-[0.04em] inline-block text-[1.6em] font-normal normal-case italic leading-[0.5] tracking-[-0.03em]">a</span>
        <span data-weare-piece="right">RE</span>
      </h2>
    </div>
  </section>`
