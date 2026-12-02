// Atom: the AKOFENA mark: the game's icon beside the real gold AKOFENA wordmark (from the game). With `collapse`, the
// header clips it down to just the icon on scroll.
export const Logo = ({ cls = 'h-7', collapse = false } = {}) => {
  const inner = `<span class="inline-flex items-center gap-3 whitespace-nowrap"><img src="${import.meta.env.BASE_URL}akofena/icons/icon-192.png" alt="" width="192" height="192" class="${cls} w-auto rounded-[22%]" /><img src="${import.meta.env.BASE_URL}akofena/media/akofena-logo.png" alt="AKOFENA" width="760" height="189" class="${cls} w-auto" /></span>`
  return collapse ? `<span data-logo class="inline-block will-change-[clip-path]" style="clip-path:inset(0 0 0 0)">${inner}</span>` : inner
}
