import { Label } from '../atoms/Label.js'
import { Arrow } from '../atoms/Arrow.js'
import { stages } from '../data/game.js'
import { legends } from '../data/legends.js'
import { PLAY_URL } from '../data/content.js'

// Organisms drawn from the game's welcome page: Legend Arts, home stages and the trailer.
// Full-screen numbers. Plays and players are figures supplied by the project owner: update them here.
// animations/media.js adds .is-in when the screen is in view; the CSS choreography hangs off that (--d is each delay).
const count = (n, suffix) => `<span data-count="${n}" data-suffix="">${n}</span><i>${suffix}</i>`
const big = (n, suffix, label, d) => `
  <li style="--d:${d}ms">
    <b>${count(n, suffix)}</b>
    <span class="num-label">${label}</span>
  </li>`
export const Stats = () => `
  <section id="stats" class="pad-x numbers" data-inview aria-labelledby="statsTitle">
    <h2 id="statsTitle" class="t-hero" aria-label="AKOFENA in numbers">
      <span class="mask"><span style="--d:100ms">AKOFENA</span></span>
      <span class="mask"><span style="--d:220ms">in numbers</span></span>
    </h2>
    <ul class="num-big">${big(200, 'K+', 'Plays', 450)}${big(55, 'K+', 'Players', 580)}${big(521, 'K+', 'Cowries earned', 710)}${big(181, '', 'Tournaments created', 840)}</ul>
  </section>`

// The trailer, played full screen from the hero button.
export const TrailerDialog = () => `
  <dialog id="trailer" class="trailer-dialog" aria-label="AKOFENA trailer">
    <div class="trailer-stage">
      <video controls playsinline preload="none" data-wide="${A('video/trailer-16x9.mp4')}" data-tall="${A('video/trailer-9x16.mp4')}"></video>
      <form method="dialog"><button class="btn-ghost">Close ✕</button></form>
    </div>
  </dialog>`

// Videos carry data-src only; animations/media.js loads and plays them when they come into view.
const A = (p) => `${import.meta.env.BASE_URL}akofena/${p}`
const nameOf = (id) => legends.find((l) => l.id === id)?.name
export const homeOf = (stage) => (stage.home.length > 1 ? 'the Three Who Walked' : nameOf(stage.home[0]))

const head = (label, title, text) => `
  <div class="mb-48 max-w-[760px]">
    ${Label(label, { cls: 'text-[var(--page)]' })}
    <h2 class="t-heading-lg mt-6">${title}</h2>
    <p class="t-lead mt-6 text-muted">${text}</p>
  </div>`

const clip = (src, poster, label) => `<video data-src="${A(`video/${src}.mp4`)}" poster="${A(`media/${poster}.webp`)}" muted loop playsinline preload="none" aria-label="${label}"></video>`

const arts = ['shango', 'amina', 'yennenga', 'ananse', 'tohazie', 'agorkoli']
export const LegendArts = () => `
  <section id="arts" class="arts" aria-labelledby="artsTitle" aria-roledescription="carousel">
    <h2 id="artsTitle" class="t-hero">Legend Arts</h2>
    <div class="car-track" data-car tabindex="0" aria-label="Legend Arts. Scroll sideways for more.">
      ${arts.map((id) => {
        const l = legends.find((x) => x.id === id)
        return `<a href="/legends/${id}" class="car-slide">${clip(`art-${id}`, `art-${id}`, `${l.name}’s Legend Art in a match`)}<span><b>${l.name}</b>${l.art}</span></a>`
      }).join('')}
    </div>
    <div class="car-controls">
      <button type="button" data-car-step="-1" aria-label="Previous Legend Art">←</button>
      <div class="car-dots" aria-hidden="true">${arts.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div>
      <button type="button" data-car-step="1" aria-label="Next Legend Art">→</button>
    </div>
  </section>`

export const stageCard = (s) => `
  <figure class="stage-card">
    <img src="${A(`stages/${s.id}.webp`)}" alt="${s.name}, ${s.subtitle}" width="960" height="540" loading="lazy" decoding="async" />
    <figcaption><b>${s.name}</b><span>${s.subtitle} · Home of ${homeOf(s)}</span></figcaption>
  </figure>`

// Home shows five places, one at a time and full screen. /stages tells the rest.
const featured = ['kumase-1900', 'kakum-night', 'keta-anyako', 'great-accra-1625', 'zazzau-road'].map((id) => stages.find((s) => s.id === id))
export const HomeGrounds = () => `
  <section id="places" class="places" aria-labelledby="placesTitle" aria-roledescription="carousel">
    ${featured.map((s, i) => `
      <figure class="pl-slide${i ? '' : ' on'}">
        <img src="${A(`stages/${s.id}.webp`)}" alt="${s.name}, ${s.subtitle}" loading="lazy" decoding="async" />
        <figcaption class="pad-x"><span>${s.subtitle}</span><b>${s.name}</b><span>Home of ${homeOf(s)}</span></figcaption>
      </figure>`).join('')}
    <h2 id="placesTitle" class="t-hero">Home stages</h2>
    <div class="pl-bar pad-x">
      <div class="pl-tabs">${featured.map((s, i) => `<button type="button" class="${i ? '' : 'on'}" aria-pressed="${!i}"><i></i>${s.name}</button>`).join('')}</div>
      <a href="/stages" class="btn-ghost">All ${stages.length} stages →</a>
    </div>
  </section>`

// The "Read more" clip, shown on the stages page.
export const ReadMore = () => `
  <section class="pad-x section grid items-center gap-48 bg-paper lg:grid-cols-[1.3fr_1fr]">
    <div class="media-frame">${clip('read-more-720', 'read-more', 'On the character select, Read more opens a legend’s story')}</div>
    <div>
      <h3 class="t-heading">Read more</h3>
      <p class="t-lead mt-6 text-muted">On the character select, Read more tells you who each legend really was, with history and legend kept apart.</p>
      <a href="/legends" class="link t-label mt-8"><span>Read the legends here</span>${Arrow()}</a>
    </div>
  </section>`

const text = encodeURIComponent('Fight as the legends of Africa in AKOFENA: Blades of the Ancestors. Free in your browser:')
const url = encodeURIComponent(PLAY_URL)
export const share = [
  ['WhatsApp', `https://wa.me/?text=${text}%20${url}`],
  ['X', `https://twitter.com/intent/tweet?text=${text}&url=${url}`],
  ['Facebook', `https://www.facebook.com/sharer/sharer.php?u=${url}`],
]
