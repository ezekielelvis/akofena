import { asante } from './asante.js'
import { eweNorth } from './ewe-north.js'
import { coast } from './coast.js'
import { wider } from './wider.js'

// The long-form story for every legend, keyed by legend id (see data/legends.js for names, epithets and portraits).
export const stories = { ...asante, ...eweNorth, ...coast, ...wider }
