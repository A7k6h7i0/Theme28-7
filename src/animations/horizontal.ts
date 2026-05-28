import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function initHorizontalScroll(): void {
  const section = document.querySelector('.horizontal-section')
  const track = document.querySelector('.horizontal-track')
  const header = document.querySelector('.horizontal-header')

  if (!section || !track) return

  const getScrollAmount = () => -(track.scrollWidth - window.innerWidth + 48)

  gsap.to(track, {
    x: getScrollAmount,
    ease: 'none',
    scrollTrigger: {
      trigger: section,
      start: 'top top',
      end: () => `+=${Math.abs(getScrollAmount())}`,
      pin: true,
      scrub: 1,
      invalidateOnRefresh: true,
      anticipatePin: 1,
    },
  })

  if (header) {
    gsap.from(header.children, {
      y: 60,
      opacity: 0,
      stagger: 0.15,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: section,
        start: 'top 80%',
      },
    })
  }

  const cards = document.querySelectorAll('.h-card')
  cards.forEach((card, i) => {
    gsap.from(card, {
      y: 80,
      opacity: 0,
      duration: 0.8,
      delay: i * 0.05,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: section,
        start: 'top 70%',
      },
    })
  })
}
