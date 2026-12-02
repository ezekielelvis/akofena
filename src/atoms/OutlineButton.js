import { Arrow } from './Arrow.js'
import { btnOutline, type } from '../styles/ui.js'

// Atom: Discovery-Call outlined button (1px #d4d2d2, 8px radius, 12px 24px padding).
export const OutlineButton = ({ label, href = '#', id = '', cls = '' }) =>
  id
    ? `<button id="${id}" class="${btnOutline} ${type.label} ${cls}"><span>${label}</span></button>`
    : `<a href="${href}" data-cursor="Let's talk" class="${btnOutline} ${type.label} ${cls}"><span>${label}</span>${Arrow()}</a>`
