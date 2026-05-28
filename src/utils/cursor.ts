import gsap from 'gsap'

export function initCursor(): void {
  const cursor = document.querySelector('.cursor')
  const dot = document.querySelector('.cursor-dot') as HTMLElement
  const ring = document.querySelector('.cursor-ring') as HTMLElement

  if (!cursor || !dot || !ring || window.matchMedia('(max-width: 768px)').matches) return

  let mouseX = 0
  let mouseY = 0
  let dotX = 0
  let dotY = 0
  let ringX = 0
  let ringY = 0

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX
    mouseY = e.clientY
  })

  const hoverTargets = document.querySelectorAll('[data-cursor="hover"], a, button')
  hoverTargets.forEach((el) => {
    el.addEventListener('mouseenter', () => cursor.classList.add('is-hovering'))
    el.addEventListener('mouseleave', () => cursor.classList.remove('is-hovering'))
  })

  gsap.ticker.add(() => {
    dotX += (mouseX - dotX) * 0.35
    dotY += (mouseY - dotY) * 0.35
    ringX += (mouseX - ringX) * 0.12
    ringY += (mouseY - ringY) * 0.12

    dot.style.transform = `translate(${dotX}px, ${dotY}px) translate(-50%, -50%)`
    ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`
  })
}

export function initMouseParallax(): void {
  const floats = document.querySelectorAll<HTMLElement>('[data-speed], [data-depth]')

  if (window.matchMedia('(max-width: 768px)').matches) return

  document.addEventListener('mousemove', (e) => {
    const centerX = window.innerWidth / 2
    const centerY = window.innerHeight / 2
    const offsetX = (e.clientX - centerX) / centerX
    const offsetY = (e.clientY - centerY) / centerY

    floats.forEach((el) => {
      const speed = parseFloat(el.dataset.speed || el.dataset.depth || '0.2')
      const x = offsetX * speed * 80
      const y = offsetY * speed * 80
      gsap.to(el, { x, y, duration: 1.2, ease: 'power2.out', overwrite: 'auto' })
    })
  })
}
