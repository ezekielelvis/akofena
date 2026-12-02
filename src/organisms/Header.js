import { Logo } from '../atoms/Logo.js'
import { OutlineButton } from '../atoms/OutlineButton.js'
import { Arrow } from '../atoms/Arrow.js'
import { NavGroup } from '../molecules/NavGroup.js'
import { navGroups, PLAY_URL } from '../data/content.js'
import { padX, btnOutline, type } from '../styles/ui.js'

// the menu buttons are compact on touch, with a 44px hit area
const menuBtn = 'touch:min-w-0 touch:min-h-[44px] touch:py-[10px] touch:px-[18px]'

// Organism: Top Navigation. Fixed like SVZ: the wordmark collapses to the "C" and the nav columns tuck away once you scroll.
// Logo left, four tracked column groups centre, outlined button right.
export const Header = () => `
  <header id="site-header" class="${padX} fixed inset-x-0 top-0 z-40 grid grid-cols-[1fr_auto] items-start gap-8 py-3 max-lg:bg-[linear-gradient(to_bottom,var(--color-paper)_62%,transparent)] lg:grid-cols-[1fr_auto_1fr] lg:py-6">
    <a href="/" aria-label="AKOFENA home" class="justify-self-start">${Logo({ collapse: true })}</a>
    <nav data-nav-cols class="hidden grid-flow-col gap-80 lg:grid" aria-label="Primary">${navGroups.map((g) => NavGroup(g)).join('')}</nav>
    <div class="justify-self-end">
      <span data-header-play class="hidden lg:inline-block [html[data-route='/']_&]:hidden">${OutlineButton({ label: 'Play now', href: PLAY_URL })}</span>
      <span class="lg:hidden">${OutlineButton({ label: 'Menu', id: 'menu-btn', cls: menuBtn })}</span>
    </div>
  </header>
  <div id="mobile-menu" class="invisible fixed inset-0 z-50 overflow-hidden opacity-0 lg:hidden" aria-hidden="true">
  <div id="menu-panel" class="${padX} h-full overflow-y-auto bg-paper py-6">
    <div class="flex items-start justify-between">${Logo()}<button id="menu-close" class="${btnOutline} ${type.label} ${menuBtn}">Close</button></div>
    <nav class="mt-48 grid gap-32 md:grid-cols-2" aria-label="Mobile">${navGroups.filter((g) => g.title !== 'Play').map((g) => NavGroup(g, { mobile: true })).join('')}
      <a data-nav-close href="${PLAY_URL}" class="${btnOutline} ${type.label} w-fit md:col-span-2"><span>Play now</span>${Arrow()}</a>
    </nav>
  </div>
  </div>`
