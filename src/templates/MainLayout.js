import { Header } from '../organisms/Header.js'
import { Footer } from '../organisms/Footer.js'
import { dot } from '../styles/ui.js'

// Template: persistent shell. Header, footer, and cursor stay mounted;
// only #page is swapped by the router.
export const MainLayout = () => `
  <a href="#main" class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">Skip to content</a>
  ${Header()}
  <main id="main"><div id="page"></div></main>
  ${Footer()}
  <div id="cursor" class="${dot} pointer-events-none fixed left-0 top-0 z-[90] hidden size-4 [&.invert]:bg-white [&.invert]:mix-blend-difference" aria-hidden="true"></div>`
