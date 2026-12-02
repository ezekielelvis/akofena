import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { HomePage } from '../pages/HomePage.js'
import { TechnologyPage } from '../pages/TechnologyPage.js'
import { AiAdvisoryPage } from '../pages/AiAdvisoryPage.js'
import { CompanyPage } from '../pages/CompanyPage.js'
import { ContactPage } from '../pages/ContactPage.js'
import { LegendsPage, legendPages } from '../pages/legendPages.js'
import { GamePage } from '../pages/GamePage.js'
import { StagesPage } from '../pages/StagesPage.js'
import { mountPage } from '../animations/scenes.js'
import { intro, transition } from '../animations/transition.js'
import { scrollToTarget } from '../animations/smooth.js'
import { motionOn } from '../animations/motion.js'

// Tiny History-API router. Internal links swap #page with a view transition.
// The site may be served under a sub-path (GitHub Pages): routes are matched on the path with that base removed,
// and history entries are written with it put back.
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '')
const appPath = (p) => (BASE && p.startsWith(BASE) ? p.slice(BASE.length) : p) || '/'
const routes = [HomePage, GamePage, StagesPage, LegendsPage, ...legendPages, TechnologyPage, AiAdvisoryPage, CompanyPage, ContactPage]
const match = (path) => routes.find((r) => r.path === (path.replace(/\/+$/, '') || '/')) ?? HomePage
const pageEl = () => document.getElementById('page')

let current = null, mounted = null, busy = false, queued = null, depth = 0

// The page's signature colour drives the dot, cursor, hover bars, featured cell, link/field states
function applyTheme(route) {
  const r = document.documentElement.style
  r.setProperty('--page', route.theme.color)
  r.setProperty('--on-page', route.theme.on)
}

function swap(route) {
  mounted?.destroy()
  current = route
  applyTheme(route)
  pageEl().innerHTML = route.render()
  document.title = route.title
  mounted = mountPage(pageEl())
}

const settle = (hash) => {
  ScrollTrigger.sort()
  ScrollTrigger.refresh()
  hash ? scrollToTarget(hash, { immediate: true }) : scrollToTarget(0, { immediate: true })
}

// `nav` is set for browser back/forward: the URL has already changed, so nothing is pushed.
async function go(href, nav = null) {
  if (busy) { queued = [href, nav]; return } // the latest request runs next, so the page never disagrees with the URL
  const url = new URL(href, location.origin), route = match(url.pathname)
  const push = () => { if (!nav) history.pushState({ depth: ++depth }, '', BASE + url.pathname + url.hash) }
  if (route === current) {
    push()
    scrollToTarget(url.hash || 0)
    return
  }
  busy = true
  try {
    await transition(
      () => { swap(route); push(); settle(url.hash) },
      () => mounted.enter(),
      { back: nav?.back, animate: motionOn() && !nav?.native },
    )
  } finally {
    busy = false
    const next = queued
    queued = null
    if (next) go(...next)
  }
}

export async function startRouter() {
  swap(match(appPath(location.pathname)))
  const hash = location.hash
  const lift = () => { mounted.enter(); settle(hash) }
  if (motionOn()) await intro(lift, current.theme)
  else { document.getElementById('curtain').style.display = 'none'; lift() }
  document.fonts?.ready.then(() => ScrollTrigger.refresh())

  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]')
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank') return
    const href = a.getAttribute('href')
    if (href.startsWith('#')) {
      e.preventDefault()
      const el = href.length > 1 && href !== '#top' ? document.querySelector(href) : null
      scrollToTarget(el ?? 0)
    } else if (href.startsWith('/') && !href.startsWith('//')) {
      e.preventDefault()
      go(href)
    }
  })
  depth = history.state?.depth ?? 0
  window.addEventListener('popstate', (e) => {
    const to = e.state?.depth ?? 0, back = to < depth
    depth = to
    // hasUAVisualTransition: the browser already animated it (swipe back), so don't animate twice.
    go(appPath(location.pathname) + location.hash, { back, native: e.hasUAVisualTransition })
  })
}
