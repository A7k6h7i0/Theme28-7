import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function initHeroAnimations(): void {
  const words = document.querySelectorAll('.hero-word')
  const tag = document.querySelector('.hero-tag')
  const scrollLine = document.querySelector('.hero-scroll-line')
  const floats = document.querySelectorAll('.hero-float')

  const tl = gsap.timeline({ delay: 0.3 })

  tl.to(words, {
    y: 0,
    duration: 1.2,
    stagger: 0.12,
    ease: 'power4.out',
  })

  if (tag) {
    tl.from(tag, {
      opacity: 0,
      y: 20,
      duration: 0.8,
      ease: 'power3.out',
    }, '-=0.8')
  }

  if (scrollLine) {
    tl.to(scrollLine, {
      scaleY: 1,
      duration: 1,
      ease: 'power2.out',
    }, '-=0.4')

    gsap.to(scrollLine, {
      scaleY: 0.3,
      duration: 1.5,
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut',
    })
  }

  tl.to(floats, {
    opacity: 1,
    duration: 1,
    stagger: 0.2,
    ease: 'power2.out',
  }, '-=0.6')

  floats.forEach((float, i) => {
    gsap.to(float, {
      y: i % 2 === 0 ? -20 : 20,
      duration: 3 + i,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    })
  })

  gsap.to('.hero-video', {
    scale: 1.1,
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true,
    },
  })
}
