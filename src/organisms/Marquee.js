import { OutlineButton } from '../atoms/OutlineButton.js'
import { anton } from '../styles/ui.js'

// Organism: giant marquee. Two rows of oversized type slide against each other as you scroll (the second is outlined),
// then dim behind a short statement. The words are the game and its fighters, so they do not repeat the value words.
const row = (text) => `<span class="pr-[0.3em]">${text}</span><span class="pr-[0.3em]">${text}</span>`

export const Marquee = () => `
  <section id="marquee" class="relative z-10 h-[88svh] min-h-[520px] overflow-hidden bg-paper text-ink lg:h-screen">
    <div data-marq-row="1" class="${anton} absolute left-0 top-[27%] flex -translate-y-1/2 whitespace-nowrap uppercase leading-none will-change-transform" style="font-size:17vw;word-spacing:0.3em" aria-hidden="true">${row('Akofena Blades Ancestors')}</div>
    <div data-marq-row="2" class="${anton} text-[rgba(243,239,239,0.16)] absolute left-0 top-[64%] flex -translate-y-1/2 whitespace-nowrap uppercase leading-none will-change-transform" style="font-size:17vw;word-spacing:0.3em" aria-hidden="true">${row('Shango Amina Yaa Ananse')}</div>
    <p class="sr-only">Akofena, Blades of the Ancestors: Shango, Amina, Yaa Asantewaa, Ananse.</p>
    <div data-marq-out class="pointer-events-none absolute inset-x-0 top-1/2 flex -translate-y-1/2 flex-col items-center px-6 text-center opacity-0">
      <span class="pointer-events-auto text-ink">${OutlineButton({ label: 'Explore the game', href: '/game' })}</span>
    </div>
  </section>`
