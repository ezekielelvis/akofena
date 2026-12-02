// Lazy clips (load and play only while on screen) and the trailer dialog. Returns a cleanup function.
export function mountMedia(root) {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData
  const clips = [...root.querySelectorAll('video[data-src]')]
  let io
  if (still) clips.forEach((v) => { v.controls = true; v.src = v.dataset.src }) // preload="none": nothing downloads until played
  else {
    io = new IntersectionObserver((entries) => entries.forEach(({ target: v, isIntersecting }) => {
      if (!isIntersecting) return v.pause()
      if (!v.src) v.src = v.dataset.src
      v.play().catch(() => {})
    }), { rootMargin: '200px 0px', threshold: 0.15 })
    clips.forEach((v) => io.observe(v))
  }

  // Numbers count up each time they come into view. The markup already holds the final value.
  const counters = still ? [] : [...root.querySelectorAll('[data-count]')]
  const frames = new Map()
  const run = (el) => {
    const to = Number(el.dataset.count), start = performance.now()
    const step = (now) => {
      const p = Math.min(1, Math.max(0, (now - start) / 1800))
      el.textContent = Math.round(to * (1 - (1 - p) ** 3)) + el.dataset.suffix
      if (p < 1) frames.set(el, requestAnimationFrame(step))
    }
    cancelAnimationFrame(frames.get(el))
    frames.set(el, requestAnimationFrame(step))
  }
  const counting = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) run(e.target) }), { threshold: 0.8 })
  counters.forEach((el) => counting.observe(el))

  // Screens that animate their own text: armed only when motion is welcome, replayed once fully left behind.
  const screens = still ? [] : [...root.querySelectorAll('[data-inview]')]
  const seen = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.intersectionRatio >= 0.35) e.target.classList.add('is-in')
    else if (!e.isIntersecting) e.target.classList.remove('is-in')
  }), { threshold: [0, 0.35] })
  screens.forEach((el) => { el.classList.add('is-armed'); seen.observe(el) })

  // The Legend Art carousel: arrows step one slide (wrapping), the centred slide is the bright one.
  const track = root.querySelector('[data-car]')
  let centred
  if (track) {
    const slides = [...track.children], dots = [...root.querySelectorAll('.car-dots i')]
    let at = 0
    const mark = (i) => {
      at = i
      slides.forEach((s, k) => s.classList.toggle('on', k === i))
      dots.forEach((d, k) => d.classList.toggle('on', k === i))
    }
    centred = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.intersectionRatio >= 0.6) mark(slides.indexOf(e.target)) }), { root: track, threshold: 0.6 })
    slides.forEach((s) => centred.observe(s))
    mark(0)
    root.querySelectorAll('[data-car-step]').forEach((b) => b.addEventListener('click', () => {
      const next = slides[(at + Number(b.dataset.carStep) + slides.length) % slides.length]
      track.scrollTo({ left: next.offsetLeft - (track.clientWidth - next.offsetWidth) / 2, behavior: still ? 'auto' : 'smooth' })
    }))
  }

  // Home grounds: tabs pick the place; it advances by itself while on screen until someone chooses.
  const places = root.querySelector('#places')
  let timer, onScreen
  if (places) {
    const slides = [...places.querySelectorAll('.pl-slide')], tabs = [...places.querySelectorAll('.pl-tabs button')]
    let at = 0
    const show = (i) => {
      at = i
      slides.forEach((s, k) => s.classList.toggle('on', k === i))
      tabs.forEach((t, k) => { t.classList.toggle('on', k === i); t.setAttribute('aria-pressed', String(k === i)) })
    }
    const stop = () => { clearInterval(timer); places.classList.remove('is-auto') }
    let chosen = false
    tabs.forEach((t, i) => t.addEventListener('click', () => { chosen = true; stop(); show(i) }))
    onScreen = new IntersectionObserver(([e]) => {
      stop()
      if (!e.isIntersecting || chosen || still) return
      places.classList.add('is-auto')
      show(at)
      timer = setInterval(() => show((at + 1) % slides.length), 5000)
    }, { threshold: 0.5 })
    onScreen.observe(places)
  }

  const dialog = root.querySelector('#trailer'), player = dialog?.querySelector('video')
  const open = () => {
    const src = innerHeight > innerWidth ? player.dataset.tall : player.dataset.wide
    if (player.getAttribute('src') !== src) player.src = src
    dialog.showModal()
    // True full screen where the browser allows it; elsewhere (iPhone) the dialog already fills the window.
    dialog.querySelector('.trailer-stage').requestFullscreen?.().catch(() => {})
    player.currentTime = 0
    player.play().catch(() => {})
  }
  if (dialog) {
    root.querySelectorAll('[data-trailer]').forEach((b) => b.addEventListener('click', open))
    dialog.addEventListener('close', () => { player.pause(); if (document.fullscreenElement) document.exitFullscreen() })
    // Leaving full screen (Esc) closes the trailer too.
    dialog.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement) dialog.close() })
  }
  return () => { io?.disconnect(); counting.disconnect(); seen.disconnect(); centred?.disconnect(); onScreen?.disconnect(); clearInterval(timer); frames.forEach(cancelAnimationFrame); clips.forEach((v) => v.pause()); dialog?.close() }
}
