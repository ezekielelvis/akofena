import { Label } from '../atoms/Label.js'
import { Heading } from '../atoms/Heading.js'
import { type } from '../styles/ui.js'

// Molecule: label + heading (words brighten on scroll via data-scrub) + optional serif lede.
export const SectionHeader = ({ label, title, text, size = 'heading-lg' }) => `
  <div data-reveal class="max-w-[1100px]">
    ${label ? Label(label, { cls: 'text-muted' }) : ''}
    ${Heading(title, { size, cls: label ? 'mt-6' : '', attrs: 'data-scrub' })}
    ${text ? `<p class="${type.lead} mt-32 max-w-[640px] text-muted">${text}</p>` : ''}
  </div>`
