import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function initServicesAnimations(): void {
  const header = document.querySelector('.services-header')
  const cards = document.querySelectorAll('.service-card')

  if (header) {
    gsap.from(header.children, {
      y: 60,
      opacity: 0,
      stagger: 0.12,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.services',
        start: 'top 80%',
      },
    })
  }

  cards.forEach((card, i) => {
    gsap.from(card, {
      y: 80,
      opacity: 0,
      rotationX: 15,
      transformPerspective: 800,
      duration: 0.9,
      delay: i * 0.1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: card,
        start: 'top 90%',
      },
    })

    const icon = card.querySelector('.service-icon')
    if (icon) {
      card.addEventListener('mouseenter', () => {
        gsap.to(icon, {
          rotate: 360,
          scale: 1.2,
          duration: 0.6,
          ease: 'back.out(1.7)',
        })
      })
      card.addEventListener('mouseleave', () => {
        gsap.to(icon, {
          rotate: 0,
          scale: 1,
          duration: 0.4,
          ease: 'power2.out',
        })
      })
    }
  })
}
