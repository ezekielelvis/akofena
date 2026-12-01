import { motionOn } from './motion.js'

// The two full-body legends beside "WE aRE". They are the game's own rigged models (public/akofena/models), shown
// in their idle animation on a transparent canvas. three.js loads only when the section is near the screen, and each
// figure renders only while it is on screen. Reduced motion gets a single still frame.
export function mountLegends(root) {
  const els = [...root.querySelectorAll('[data-legend3d]')]
  if (!els.length) return () => {}
  let dead = false
  const cleanups = []

  async function boot(el) {
    const [THREE, { GLTFLoader }, { MeshoptDecoder }] = await Promise.all([
      import('three'),
      import('three/examples/jsm/loaders/GLTFLoader.js'),
      import('three/examples/jsm/libs/meshopt_decoder.module.js'),
    ])
    if (dead) return
    const canvas = el.querySelector('canvas')
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true })
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
    const scene = new THREE.Scene()
    scene.add(new THREE.HemisphereLight(0xfff4e6, 0x6a4a36, 2.1))
    const key = new THREE.DirectionalLight(0xffe6c0, 3.4); key.position.set(-1.5, 2.5, 5); scene.add(key)
    const rim = new THREE.DirectionalLight(0xff6a2a, 2.2); rim.position.set(3, 2, -3); scene.add(rim)
    const bust = el.dataset.frame === 'bust'
    const camera = new THREE.PerspectiveCamera(el.dataset.frame === 'bust' ? 14 : 15, 1, 0.1, 80)

    const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
    const gltf = await loader.loadAsync(el.dataset.model)
    if (dead) { renderer.dispose(); return }
    const model = gltf.scene
    model.traverse((o) => { if (o.isSkinnedMesh || o.isMesh) o.frustumCulled = false })
    const box = new THREE.Box3().setFromObject(model)
    const h = box.max.y - box.min.y, c = box.getCenter(new THREE.Vector3())
    const pivot = new THREE.Group()
    model.scale.setScalar(1.8 / h)
    model.position.set(-c.x / h * 1.8, -box.min.y / h * 1.8, -c.z / h * 1.8)
    pivot.add(model)
    pivot.rotation.y = (el.dataset.face === 'left' ? -1 : 1) * (bust ? 0.35 : 0.3) // turn in a little toward the lettering
    scene.add(pivot)

    const mixer = new THREE.AnimationMixer(model)
    const idle = THREE.AnimationClip.findByName(gltf.animations, el.dataset.anim || 'idle') ?? THREE.AnimationClip.findByName(gltf.animations, 'idle') ?? gltf.animations[0]
    if (idle) mixer.clipAction(idle).play()

    const fit = () => {
      const w = el.clientWidth, hh = el.clientHeight
      if (!w || !hh) return
      renderer.setSize(w, hh, false)
      camera.aspect = w / hh
      // distance that fits the 1.8-tall figure (and its width) inside the frame
      const vFov = THREE.MathUtils.degToRad(camera.fov)
      const fh = bust ? 0.62 : 1.9, fw = bust ? 0.62 : 1.25, cy = bust ? 1.5 : 0.93
      const needH = fh / (2 * Math.tan(vFov / 2))
      const needW = fw / (2 * Math.tan(vFov / 2) * camera.aspect)
      camera.position.set(0, cy, Math.max(needH, needW))
      camera.lookAt(0, cy, 0)
      camera.updateProjectionMatrix()
    }
    const ro = new ResizeObserver(() => { fit(); if (!running) renderer.render(scene, camera) })
    ro.observe(el)
    fit()

    const clock = new THREE.Clock()
    let running = false, raf = 0
    const tick = () => { mixer.update(clock.getDelta()); renderer.render(scene, camera); raf = requestAnimationFrame(tick) }
    const still = !motionOn()
    if (still) { mixer.setTime(0.4); renderer.render(scene, camera) }
    el.classList.add('is-ready')
    const io = new IntersectionObserver(([e]) => {
      if (still) return
      if (e.isIntersecting && !running) { running = true; clock.getDelta(); tick() }
      else if (!e.isIntersecting && running) { running = false; cancelAnimationFrame(raf) }
    })
    io.observe(el)
    cleanups.push(() => { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); renderer.dispose() })
  }

  const near = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { near.unobserve(e.target); boot(e.target).catch((err) => console.warn('legend model failed', err)) }
  }, { rootMargin: '900px 0px' })
  els.forEach((el) => near.observe(el))
  cleanups.push(() => near.disconnect())
  return () => { dead = true; cleanups.forEach((f) => f()) }
}
