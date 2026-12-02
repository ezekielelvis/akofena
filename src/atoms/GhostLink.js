import { Arrow } from './Arrow.js'
import { cta, type as text } from '../styles/ui.js'

// Atom: Ghost CTA Link. Uppercase 12px tracked, no fill/border, 45° arrow.
export const GhostLink = ({ label, href = '#', type, external = false }) => {
  const inner = `<span>${label}</span>${Arrow()}`
  return type
    ? `<button type="${type}" class="inline-flex ${cta} ${text.label}">${inner}</button>`
    : `<a href="${href}" class="inline-flex ${cta} ${text.label}" ${external ? 'target="_blank" rel="noopener noreferrer"' : ''}>${inner}</a>`
}
