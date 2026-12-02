import { routeTheme } from '../data/content.js'
import { stages } from '../data/game.js'
import { legends } from '../data/legends.js'
import { stories } from '../data/stories/index.js'
import { PageHero, Rise } from '../organisms/PageHero.js'
import { ReadMore, homeOf } from '../organisms/Arena.js'

// Page: /stages. Every home ground on the public roster, with whose it is and who they were.
const A = (p) => `${import.meta.env.BASE_URL}akofena/${p}`

const place = (s, i) => {
  const home = s.home.map((id) => legends.find((l) => l.id === id))
  const one = home.length === 1 ? stories[home[0].id] : null
  return `
  <article id="${s.id}" class="place-row">
    <img data-reveal src="${A(`stages/${s.id}.webp`)}" alt="${s.name}, ${s.subtitle}" width="1536" height="864" loading="lazy" decoding="async" />
    <div data-reveal class="place-text">
      <p class="place-no">${String(i + 1).padStart(2, '0')} · ${s.subtitle}</p>
      <h2>${s.name}</h2>
      <p class="place-home">Home of ${homeOf(s)}${one ? ` · ${one.where} · ${one.when}` : ''}</p>
      ${home.map((l) => `<p>${home.length > 1 ? `<b>${l.name}.</b> ` : ''}${l.teaser}</p>`).join('')}
      <p class="place-links">${home.map((l) => `<a href="/legends/${l.id}" class="link t-label"><span>${l.name}’s story</span></a>`).join('')}</p>
    </div>
  </article>`
}

export const StagesPage = {
  path: '/stages', theme: routeTheme.home, title: 'Home Stages | AKOFENA: Blades of the Ancestors', curtain: 'Home Ground',
  render: () => PageHero({ label: `${stages.length} home stages`, title: 'Stages', text: 'Kumasi in 1900. Great Accra on market day. The road to Zazzau before the gates close. Each stage is a place where a legend’s story happened or is told.' }) +
    Rise(`<div class="pad-x section places-list bg-paper">${stages.map(place).join('')}</div>${ReadMore()}`),
}
