import { Arrow } from './Arrow.js'
import { link, type } from '../styles/ui.js'

// Atom: Hairline Link, uppercase tracked text with an iron underline.
export const HairlineLink = ({ label, href = '#', external = false, arrow = true, cls = '' }) =>
  `<a href="${href}" class="${link} ${type.label} ${cls}" ${external ? 'target="_blank" rel="noopener noreferrer"' : ''}><span>${label}</span>${arrow ? Arrow(10) : ''}</a>`
