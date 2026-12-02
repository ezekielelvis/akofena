// Atom: Decorative Background Shape (oversized geometric forms bleeding off canvas).
// Outer wrapper takes position/size + scroll/pointer parallax; inner SVG drifts on its own.
const shapes = {
  cross: { vb: '0 0 200 200', d: '<path d="M80 0h40v80h80v40h-80v80H80v-80H0V80h80z"/>' },
  crossHole: { vb: '0 0 200 200', d: '<path fill-rule="evenodd" d="M80 0h40v80h80v40h-80v80H80v-80H0V80h80zM100 80a20 20 0 1 0 0 40 20 20 0 0 0 0-40z"/>' },
  arrow: { vb: '0 0 200 200', d: '<path d="M20 160 150 30v70h30V0H80v30h70L0 140z"/>' },
  ring: { vb: '0 0 200 200', d: '<path fill-rule="evenodd" d="M100 0a100 100 0 1 0 0 200 100 100 0 0 0 0-200zm0 40a60 60 0 1 1 0 120 60 60 0 0 1 0-120z"/>' },
  triangle: { vb: '0 0 200 200', d: '<path d="M0 200 100 20l100 180z"/>' },
  bar: { vb: '0 0 200 24', d: '<rect width="200" height="24"/>' },
  block: { vb: '0 0 80 240', d: '<rect width="80" height="240"/>' },
  // Adinkra symbols of the Akan (Ghana), drawn as simple strokes. Each is wrapped so the colour comes from `color`.
  adinkrahene: { vb: '0 0 200 200', d: '<g fill="none" stroke="currentColor" stroke-width="12"><circle cx="100" cy="100" r="90"/><circle cx="100" cy="100" r="60"/><circle cx="100" cy="100" r="30"/></g><circle cx="100" cy="100" r="9" fill="currentColor"/>' },
  sankofa: { vb: '0 0 200 200', d: '<g fill="none" stroke="currentColor" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"><path d="M100 184C22 124 8 56 54 36c27-11 42 7 46 26 4-19 19-37 46-26 46 20 32 88-46 148z"/><path d="M66 82a15 15 0 1 1 15 15 8 8 0 1 1-8-8"/><path d="M134 82a15 15 0 1 0-15 15 8 8 0 1 0 8-8"/></g>' },
  dwennimmen: { vb: '0 0 200 200', d: '<g fill="none" stroke="currentColor" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"><path d="M96 100C70 58 20 64 20 108c0 40 50 42 50 12 0-22-26-22-26-6"/><path d="M104 100c26-42 76-36 76 8 0 40-50 42-50 12 0-22 26-22 26-6"/><path d="M84 100h32M100 84v32"/></g>' },
  akoma: { vb: '0 0 200 200', d: '<g fill="none" stroke="currentColor" stroke-width="12" stroke-linejoin="round"><path d="M100 184C22 124 8 56 54 36c27-11 42 7 46 26 4-19 19-37 46-26 46 20 32 88-46 148z"/><path d="M100 140C58 108 52 76 74 68c14-5 24 4 26 14 2-10 12-19 26-14 22 8 16 40-26 72z"/></g>' },
  nkyinkyim: { vb: '0 0 200 200', d: '<path d="M40 40C170 36 170 100 100 100S30 164 160 160" fill="none" stroke="currentColor" stroke-width="16" stroke-linecap="round"/>' },
  duafe: { vb: '0 0 200 200', d: '<g fill="none" stroke="currentColor" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"><rect x="30" y="30" width="140" height="50" rx="10"/><path d="M48 80v90M82 80v90M118 80v90M152 80v90"/></g>' },
  half: { vb: '0 0 100 200', d: '<path d="M0 0a100 100 0 0 1 0 200z"/>' },
}

export const Shape = (kind, { cls = '', color = 'var(--color-magenta)', opacity = 1, depth = 0, scroll = true, drift = false, move = '' } = {}) => {
  const { vb, d } = shapes[kind]
  return `<div ${scroll ? 'data-parallax' : ''} ${depth ? `data-depth="${depth}"` : ''} ${move ? `data-move="${move}"` : ''} class="fig will-change-transform pointer-events-none absolute select-none ${cls}">
    <svg ${drift ? 'data-drift' : ''} aria-hidden="true" viewBox="${vb}" fill="${color}" fill-opacity="${opacity}" style="color:${color}" class="block size-full">${d}</svg></div>`
}

