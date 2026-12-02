import { type } from '../styles/ui.js'

// Molecule: tracked-caps column header with stacked 12px sub-items (8px row gap).
export const NavGroup = ({ title, items }, { mobile = false } = {}) =>
  mobile
    ? `<div><p class="${type.caption} text-muted">${title}</p><ul class="mt-2 flex flex-col">${items.map((i) => `<li><a data-nav-close href="${i.href}" class="${type.subheading} inline-block py-1.5 text-ink">${i.label}</a></li>`).join('')}</ul></div>`
    : `<div><p class="${type.caption} text-muted">${title}</p><ul class="mt-2 flex flex-col gap-2">${items.map((i) => `<li><a href="${i.href}" data-cursor="Go" class="${type.label} text-muted transition-transform duration-300 hover:translate-x-1 inline-block">${i.label}</a></li>`).join('')}</ul></div>`
