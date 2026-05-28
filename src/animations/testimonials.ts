import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

let currentIndex = 0
let autoplayInterval: ReturnType<typeof setInterval> | null = null

export function initTestimonials(): void {
  const cards = document.querySelectorAll('.testimonial-card')
  const dots = document.querySelectorAll('.testimonial-dot')
  const prevBtn = document.querySelector('.testimonial-btn--prev')
  const nextBtn = document.querySelector('.testimonial-btn--next')

  if (cards.length === 0) return

  const showSlide = (index: number) => {
    currentIndex = ((index % cards.length) + cards.length) % cards.length

    cards.forEach((card, i) => {
      const isActive = i === currentIndex
      card.classList.toggle('testimonial-card--active', isActive)

      if (isActive) {
        gsap.fromTo(card,
          { opacity: 0, x: 40 },
          { opacity: 1, x: 0, duration: 0.6, ease: 'power3.out' }
        )
      }
    })

    dots.forEach((dot, i) => {
      dot.classList.toggle('testimonial-dot--active', i === currentIndex)
    })
  }

  const next = () => showSlide(currentIndex + 1)
  const prev = () => showSlide(currentIndex - 1)

  nextBtn?.addEventListener('click', () => {
    next()
    resetAutoplay()
  })

  prevBtn?.addEventListener('click', () => {
    prev()
    resetAutoplay()
  })

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const index = parseInt(dot.getAttribute('data-index') || '0', 10)
      showSlide(index)
      resetAutoplay()
    })
  })

  const resetAutoplay = () => {
    if (autoplayInterval) clearInterval(autoplayInterval)
    autoplayInterval = setInterval(next, 5000)
  }

  resetAutoplay()

  const header = document.querySelector('.testimonials-header')
  if (header) {
    gsap.from(header.children, {
      y: 60,
      opacity: 0,
      stagger: 0.12,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.testimonials',
        start: 'top 80%',
      },
    })
  }
}
