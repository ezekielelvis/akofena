import { type as text } from '../styles/ui.js'

// Molecule: tracked label + hairline input / select / textarea.
// 16px+ on touch stops iPhones zooming the page when a field is tapped.
const caption = text.caption
const field = 'w-full bg-panel border border-line-strong rounded-lg py-[12px] px-16 text-ink font-normal outline-none [transition:border-color_200ms_ease] focus:border-(--page) touch:text-[16px] [&_option]:bg-panel'

export const FormField = ({ id, label, type = 'text', required = false, options, rows, span = '' }) => {
  const control = options
    ? `<select id="${id}" name="${id}" ${required ? 'required' : ''} class="${field} touch:min-h-[46px]"><option value="">Choose one…</option>${options.map((o) => `<option>${o}</option>`).join('')}</select>`
    : rows
      ? `<textarea id="${id}" name="${id}" rows="${rows}" class="${field}"></textarea>`
      : `<input id="${id}" name="${id}" type="${type}" ${required ? 'required' : ''} class="${field}" />`
  return `<div class="${span}"><label for="${id}" class="${caption} mb-2 block text-muted">${label}${required ? ' *' : ''}</label>${control}</div>`
}
