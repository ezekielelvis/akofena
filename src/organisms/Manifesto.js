import { KeywordWords } from '../molecules/KeywordWords.js'
import { OutlineButton } from '../atoms/OutlineButton.js'
import { Dot } from '../atoms/Dot.js'
import { manifesto } from '../data/content.js'
import { padX } from '../styles/ui.js'

const legend3d = 'absolute top-1/2 [translate:0_-50%] z-0 w-[clamp(170px,26vw,460px)] h-[min(88vh,100%)] pointer-events-none opacity-0 [transition:opacity_0.8s_ease] [&.is-ready]:opacity-100'

// Organism: pinned manifesto on near-black. It is what "WE aRE" zooms into (scenes.js): the R fills the screen, the sheet
// goes dark, and this paragraph rises out of the black. It overlaps the end of the zoom (-75vh) so it starts rising the
// moment the screen goes black. The plain words fade in a wave and the keywords themselves zoom into a big centred stack;
// the button waits below it.
export const Manifesto = () => `
  <section id="manifesto" class="${padX} relative z-10 -mt-[75vh] flex min-h-svh items-center justify-center overflow-hidden bg-paper py-80 text-ink">
    <div data-legend3d data-model="${import.meta.env.BASE_URL}akofena/models/oseitutu.glb" data-face="right" data-anim="intro" class="${legend3d} hidden lg:block left-[1vw]" aria-hidden="true"><canvas class="block size-full"></canvas></div>
    <div data-legend3d data-model="${import.meta.env.BASE_URL}akofena/models/amina.glb" data-face="left" data-anim="intro" class="${legend3d} hidden lg:block right-[1vw]" aria-hidden="true"><canvas class="block size-full"></canvas></div>
    <p data-manifesto class="text-(length:--text-subheading) leading-(--leading-subheading) tracking-[-0.038em] relative z-10 max-w-[min(1180px,88vw)] lg:max-w-[min(920px,54vw)] text-left font-light normal-case md:uppercase [text-wrap:pretty] md:text-[length:clamp(28px,2.8vw,46px)] md:leading-[1.1] [&_.kw]:font-normal [&_.kw]:text-[var(--page)]">${KeywordWords(manifesto)}</p>
    <div data-kw-cta class="absolute inset-x-0 top-[82%] z-10 flex items-center justify-center gap-4"><span class="text-ink">${OutlineButton({ label: 'See how it plays', href: '/game' })}</span>${Dot()}</div>
  </section>`
