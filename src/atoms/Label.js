import { type } from '../styles/ui.js'

// Atom: 12px tracked uppercase metadata label (no sentences).
export const Label = (text, { cls = '' } = {}) => `<p class="${type.caption} ${cls}">${text}</p>`
