import { dot } from '../styles/ui.js'

// Atom: the accent dot (the single magenta).
export const Dot = (cls = '') => `<span class="inline-block size-[20px] ${dot} ${cls}" aria-hidden="true"></span>`
