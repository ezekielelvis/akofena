import { routeTheme } from '../data/content.js'
import { stages } from '../data/game.js'
import { legends } from '../data/legends.js'
import { stories } from '../data/stories/index.js'
import { PageHero, Rise } from '../organisms/PageHero.js'
import { ReadMore, homeOf } from '../organisms/Arena.js'
import { padX, section, link, type } from '../styles/ui.js'

// Page: /stages. Every home ground on the public roster, with whose it is and who they were.
const A = (p) => `${import.meta.env.BASE_URL}akofena/${p}`

const place = (s, i) => {
  const home = s.home.map((id) => legends.find((l) => l.id === id))
  const one = home.length === 1 ? stories[home[0].id] : null
  return `
  <article id="${s.id}" class="grid items-center gap-y-24 gap-x-[clamp(24px,4vw,64px)] scroll-mt-[100px] min-[1000px]:grid-cols-[1.6fr_1fr] min-[1000px]:even:grid-cols-[1fr_1.6fr] min-[1000px]:even:[&>img]:order-2">
    <img data-reveal src="${A(`stages/${s.id}.webp`)}" alt="${s.name}, ${s.subtitle}" width="1536" height="864" loading="lazy" decoding="async" class="w-full aspect-video object-cover rounded-[18px]" />
    <div data-reveal class="grid gap-[12px] text-[17px] leading-[1.6] text-[rgba(243,239,239,0.84)]">
      <p class="text-[12px] tracking-[0.18em] uppercase text-(--page)">${String(i + 1).padStart(2, '0')} · ${s.subtitle}</p>
      <h2 class="font-display font-normal text-[length:clamp(34px,4vw,64px)] leading-[1.08] uppercase text-ink">${s.name}</h2>
      <p class="text-[14px] text-muted">Home of ${homeOf(s)}${one ? ` · ${one.where} · ${one.when}` : ''}</p>
      ${home.map((l) => `<p>${home.length > 1 ? `<b>${l.name}.</b> ` : ''}${l.teaser}</p>`).join('')}
      <p class="flex flex-wrap gap-y-8 gap-x-[22px]">${home.map((l) => `<a href="/legends/${l.id}" class="${link} ${type.label}"><span>${l.name}’s story</span></a>`).join('')}</p>
    </div>
  </article>`
}

export const StagesPage = {
  path: '/stages', theme: routeTheme.home, title: 'Home Stages | AKOFENA: Blades of the Ancestors', curtain: 'Home Ground',
  render: () => PageHero({ label: `${stages.length} home stages`, title: 'Stages', text: 'Kumasi in 1900. Great Accra on market day. The road to Zazzau before the gates close. Each stage is a place where a legend’s story happened or is told.' }) +
    Rise(`<div class="${padX} ${section} grid gap-[clamp(56px,9vw,128px)] bg-paper">${stages.map(place).join('')}</div>${ReadMore()}`),
}
