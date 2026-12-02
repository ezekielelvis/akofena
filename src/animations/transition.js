import { gsap } from 'gsap'
import { EASE } from './motion.js'

// First load: a curtain with huge type that lifts off the page. Page-to-page changes use the View Transitions API.
const q = (s) => document.querySelector(s)

function setTitle(text) {
  q('#curtain-title').innerHTML = text.split(' ')
    .map((w) => `<span class="inline-block overflow-hidden pb-[0.1em] align-bottom"><span data-ct class="inline-block">${w}</span></span>`).join(' ')
}
// Panel takes the destination page's colour (state indication: you can see where you are going)
const paint = (theme) => { const p = q('#curtain-panel'); p.style.background = theme.color; p.style.color = theme.on }
const hide = () => { const c = q('#curtain'); c.style.visibility = 'hidden'; c.style.pointerEvents = 'none' }

// First load: the curtain is already covering the page. Type rises, falls away, panel lifts.
export function intro(onLift, theme) {
  return new Promise((resolve) => {
    paint(theme)
    setTitle('AKOFENA')
    gsap.set('[data-ct]', { yPercent: 140 })
    gsap.set('#curtain-panel', { yPercent: 0 })
    gsap.timeline({ onComplete: () => { hide(); resolve() } })
      .to('[data-ct]', { yPercent: 0, duration: 0.9, ease: EASE, stagger: 0.07 })
      .to('[data-ct]', { yPercent: -115, duration: 0.6, ease: EASE }, '+=0.45')
      .to('#curtain-panel', { yPercent: -100, duration: 1.05, ease: EASE }, '-=0.2')
      .add(onLift, '-=0.75')
  })
}

// Page change. The browser snapshots the old page, `update` swaps the DOM, and CSS (motion layer in main.css) animates
// between the two. Nothing transforms #page itself, so pinned sections and fixed elements inside it are never disturbed.
// `onShow` runs as the new page starts to appear.
export async function transition(update, onShow, { back = false, animate = true } = {}) {
  if (!animate || !document.startViewTransition) {
    update(); onShow()
    if (animate) document.getElementById('page').animate({ opacity: [0, 1] }, { duration: 300, easing: 'ease-out' })
    return
  }
  document.documentElement.dataset.nav = back ? 'back' : 'forward'
  const vt = document.startViewTransition(update)
  await vt.updateCallbackDone
  await vt.ready.catch(() => {}) // rejects when the browser skips the animation (hidden tab); the page is swapped anyway
  onShow()
  await vt.finished
}
