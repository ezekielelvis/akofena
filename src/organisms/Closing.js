import { Label } from '../atoms/Label.js'
import { Shape } from '../atoms/Shape.js'
import { Arrow } from '../atoms/Arrow.js'
import { PLAY_URL } from '../data/content.js'

// Organism: closing call to action. A second hero (SVZ ends the page the way it starts) with figures that slide
// sideways as it passes, and one unmistakable primary action.
const fig = 'var(--color-fig)'
const mv = (html, m) => html.replace('<div ', `<div data-cmove="${m}" `)

export const Closing = () => `
  <section id="closing" class="pad-x relative flex min-h-svh flex-col items-center justify-center overflow-hidden bg-paper py-112 text-center">
    ${mv(Shape('nkyinkyim', { cls: 'left-[8vw] -top-[2vh] w-[22vw] max-w-[320px]', color: fig, scroll: false }), '26,0,0')}
    ${mv(Shape('duafe', { cls: 'right-[8vw] top-[14vh] w-[16vw] max-w-[240px]', color: fig, scroll: false }), '-30,0,0')}
    ${mv(Shape('adinkrahene', { cls: '-right-[4vw] bottom-[4vh] w-[24vw] max-w-[360px]', color: fig, scroll: false }), '-22,0,0')}
    ${mv(Shape('akoma', { cls: '-left-[3vw] bottom-[6vh] w-[17vw] max-w-[250px]', color: fig, scroll: false }), '28,0,0')}
    <div class="relative w-full max-w-[1100px]">
      ${Label('The arena is open', { cls: 'text-muted' })}
      <h2 class="t-hero mt-6" style="font-size:clamp(2.1rem,5vw,4.5rem)" aria-label="Free in your browser, right now">
        <span class="block overflow-hidden pb-[0.1em]"><span data-close-line class="block"><em>free in</em> your browser,</span></span>
        <span class="block overflow-hidden pb-[0.1em]"><span data-close-line class="block">right now</span></span>
      </h2>
      <a href="${PLAY_URL}" data-cursor="Play" class="btn-outline t-label mt-10 inline-flex"><span>Play now</span>${Arrow()}</a>
    </div>
  </section>`
