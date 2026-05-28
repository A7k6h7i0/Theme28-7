import gsap from 'gsap'

export function initDistortion(): void {
  const distortElements = document.querySelectorAll<HTMLElement>('.distort')

  distortElements.forEach((el) => {
    const img = el.querySelector('img')
    if (!img) return

    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width - 0.5
      const y = (e.clientY - rect.top) / rect.height - 0.5

      gsap.to(img, {
        x: x * 20,
        y: y * 20,
        scale: 1.08,
        rotateX: y * -8,
        rotateY: x * 8,
        duration: 0.4,
        ease: 'power2.out',
        transformPerspective: 800,
      })
    })

    el.addEventListener('mouseleave', () => {
      gsap.to(img, {
        x: 0,
        y: 0,
        scale: 1,
        rotateX: 0,
        rotateY: 0,
        duration: 0.8,
        ease: 'power3.out',
      })
    })
  })
}
