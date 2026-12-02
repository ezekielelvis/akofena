// Shared Tailwind recipes: the class lists used in more than one place. One-off styling lives on the element itself.
// Display type is Anton, the game's face. It ships in one weight (no synthetic bold) and needs open tracking.
//
// Two rules keep these predictable:
//  - Two utilities for the same property don't resolve by their order in the class list, so a recipe leaves out anything
//    its callers change (e.g. `headingBase` has no uppercase).
//  - [:where(&_x)] styles a descendant with zero specificity, so a utility on that descendant still wins.

export const anton = 'font-display font-normal tracking-[0.005em] [font-synthesis:none]'

// Serif-italic connective inside display caps: the system's signature. Each size sets its own --em.
const em = '[:where(&_em)]:font-editorialnew [:where(&_em)]:italic [:where(&_em)]:font-normal [:where(&_em)]:normal-case [:where(&_em)]:tracking-[-0.02em] [:where(&_em)]:text-[length:var(--em,1em)] [:where(&_em)]:leading-none [:where(&_em)]:px-[0.2em]'

const headingBase = `${anton} ${em} text-[length:clamp(2rem,4.2vw,var(--text-heading))] leading-(--leading-heading) [--em:0.75em]`

// Type scale (sizes clamp down on small screens; desktop = exact tokens)
export const type = {
  'display-xl': `${anton} ${em} uppercase text-[length:clamp(3.25rem,11.5vw,var(--text-display-xl))] leading-[1.02] [--em:clamp(20px,3vw,42px)]`,
  hero: `${anton} uppercase text-center text-balance text-[length:clamp(1.75rem,4.7vw,4.25rem)] leading-[0.98]`,
  mega: `${anton} uppercase text-[length:clamp(4.25rem,21vw,24rem)] leading-[0.8]`,
  display: `${anton} ${em} uppercase text-[length:clamp(2.75rem,8vw,var(--text-display))] leading-[1.02] [--em:clamp(20px,3vw,32px)]`,
  'heading-lg': `${anton} ${em} uppercase text-[length:clamp(2.5rem,6.4vw,var(--text-heading-lg))] leading-[1.02] [--em:clamp(20px,2.4vw,32px)]`,
  headingBase,
  heading: `${headingBase} uppercase`,
  subheading: 'font-bold text-(length:--text-subheading) leading-(--leading-subheading) tracking-[-0.038em]',
  body: 'font-normal text-(length:--text-body) leading-(--leading-body) tracking-(--tracking-body)',
  bodyLight: 'font-light text-(length:--text-body) leading-(--leading-body) tracking-(--tracking-body)',
  lead: 'font-editorialnew italic font-normal text-[20px] leading-[1.5] tracking-[-0.02em]',
  caption: 'text-(length:--text-caption) leading-(--leading-caption) tracking-[0.2em] uppercase font-normal',
  label: 'text-[12px] leading-[1.5] tracking-[0.071em] uppercase font-normal',
}

// Full-bleed layout: no max-width container, generous side padding
export const padX = 'px-[clamp(24px,5vw,64px)]'
export const section = 'py-80 lg:py-112'

// Links and buttons. Hover shifts position; press scales (buttons must feel pressed).
const arrowMove = '[:where(&_.arrow)]:[transition:transform_250ms_var(--ease-out)] fine:[&:hover_.arrow]:[transform:translate(4px,-4px)]'
const textMove = '[&>span:first-child]:[transition:transform_250ms_var(--ease-out)] fine:[&:hover>span:first-child]:[transform:translateX(4px)]'

// Ghost CTA: no fill, no border. Display is left to the caller.
export const cta = `${arrowMove} ${textMove} items-center gap-8 py-32 px-8 [transition:transform_160ms_var(--ease-out)] active:[transform:scale(0.97)]`
export const btnOutline = `${arrowMove} inline-flex items-center justify-between gap-8 min-w-[200px] border border-ink rounded-sm py-[14px] pr-16 pl-[14px] [transition:transform_160ms_var(--ease-out),border-color_200ms_ease] fine:hover:border-(--page) active:[transform:scale(0.97)]`
// Hairline link
export const link = `${arrowMove} ${textMove} inline-flex items-center gap-[6px] rounded-sm underline decoration-line-strong underline-offset-[6px] [transition:text-decoration-color_200ms_ease] fine:hover:decoration-(--page) touch:min-h-[44px]`
export const btnGhost = 'pt-[14px] px-24 pb-[13px] border border-[rgba(243,239,239,0.55)] rounded-[6px] bg-[rgba(8,8,8,0.4)] text-[15px] font-semibold tracking-[0.06em] uppercase leading-[1.4] cursor-pointer [transition:border-color_160ms_ease,transform_160ms_var(--ease-out)] [&:hover]:border-ink active:[transform:scale(0.97)]'

// Cell: no box, no fill. An ink hairline on top, a big italic index, and an accent bar that draws across on hover.
export const cell = `relative pt-24 border-t border-ink before:content-[''] before:absolute before:inset-x-0 before:-top-[2px] before:h-[3px] before:bg-(--page) before:origin-left before:[transform:scaleX(0)] before:[transition:transform_300ms_var(--ease-out)] fine:hover:before:[transform:scaleX(1)]`
// The single featured cell per section: solid accent
export const cellFeature = 'p-24 rounded-lg bg-(--page) text-(--on-page) [:where(&_p)]:opacity-[0.88] [:where(&_li)]:opacity-[0.88]'
const cellIndexBase = 'font-editorialnew italic text-[56px] leading-none tracking-[-0.04em]'
export const cellIndex = `${cellIndexBase} text-line-strong`
export const cellIndexFeature = `${cellIndexBase} text-inherit opacity-55`

// The accent dot (display is left to the caller)
export const dot = 'rounded-full bg-(--page)'

// Long reads (/game and the legend pages): one centred column, heavy headings, large evenly spaced text.
const prose = 'text-[length:clamp(19px,1.6vw,23px)] text-[rgba(243,239,239,0.72)] text-pretty'
export const story = {
  wrap: 'pt-[clamp(24px,4vw,56px)] pb-[clamp(64px,9vw,128px)]',
  section: 'max-w-[1240px] mx-auto pt-[clamp(56px,8vw,112px)]',
  heading: `${anton} mb-32 text-[length:clamp(40px,6vw,76px)] leading-[1.08] uppercase text-ink text-balance`,
  body: '[:where(&_b)]:font-semibold [:where(&_b)]:text-ink',
  text: `${prose} leading-[1.75] [hanging-punctuation:first]`,
  para: `${prose} leading-[1.75] [hanging-punctuation:first] [&+p]:mt-[1.4em]`,
  fineprint: 'mt-[2em] text-[14px] leading-[1.55] text-muted text-pretty [hanging-punctuation:first]',
  list: 'list-none grid',
  item: `py-[10px] ${prose} leading-[1.7]`,
  span: `${prose} leading-[1.7]`,
}
