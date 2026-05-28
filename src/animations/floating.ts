import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function initFloatingAnimations(): void {
  const section = document.querySelector('.floating-section')
  const title = document.querySelector('.floating-title')
  const layers = document.querySelectorAll('.float-layer')

  if (!section) return

  if (title) {
    gsap.from(title.children, {
      y: 100,
      opacity: 0,
      stagger: 0.15,
      duration: 1,
      ease: 'power4.out',
      scrollTrigger: {
        trigger: section,
        start: 'top 70%',
      },
    })
  }

  layers.forEach((layer, i) => {
    gsap.from(layer, {
      y: 150 + i * 30,
      opacity: 0,
      rotation: i % 2 === 0 ? -8 : 8,
      duration: 1.2,
      delay: i * 0.15,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: section,
        start: 'top 75%',
      },
    })

    gsap.to(layer, {
      y: i % 2 === 0 ? -40 : 40,
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1 + i * 0.3,
      },
    })
  })
}
