// Page change. The browser snapshots the old page, `update` swaps the DOM, and CSS (motion layer in styles/main.css) animates
// between the two. Nothing transforms #page itself, so pinned sections and fixed elements inside it are never disturbed.
// `onShow` runs as the new page starts to appear.
export async function transition(update, onShow, { back = false, animate = true } = {}) {
  if (!animate || !document.startViewTransition) {
    update(); onShow()
    if (animate) document.getElementById('page').animate({ opacity: [0, 1] }, { duration: 300, easing: 'ease-out' })
    return
  }
  document.documentElement.dataset.nav = back ? 'back' : 'forward'
  const vt = document.startViewTransition(update)
  await vt.updateCallbackDone
  await vt.ready.catch(() => {}) // rejects when the browser skips the animation (hidden tab); the page is swapped anyway
  onShow()
  await vt.finished
}
