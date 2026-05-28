import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function initPortfolioAnimations(): void {
  const header = document.querySelector('.portfolio-header')
  const items = document.querySelectorAll('.portfolio-item')

  if (header) {
    gsap.from(header.children, {
      y: 80,
      opacity: 0,
      stagger: 0.15,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.portfolio',
        start: 'top 80%',
      },
    })
  }

  items.forEach((item, i) => {
    gsap.from(item, {
      y: 100,
      opacity: 0,
      duration: 1,
      delay: i * 0.1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: item,
        start: 'top 90%',
      },
    })

    const img = item.querySelector('img')
    if (img) {
      gsap.to(img, {
        yPercent: 15,
        ease: 'none',
        scrollTrigger: {
          trigger: item,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })
    }
  })
}
