import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function initStoryAnimations(): void {
  const section = document.querySelector('.story')
  const slides = document.querySelectorAll('.story-slide')
  const progressBar = document.querySelector('.story-progress-bar')

  if (!section || slides.length === 0) return

  const totalSlides = slides.length

  ScrollTrigger.create({
    trigger: section,
    start: 'top top',
    end: `+=${totalSlides * 100}%`,
    pin: '.story-pin',
    scrub: 0.5,
    onUpdate: (self) => {
      const progress = self.progress
      const slideIndex = Math.min(
        Math.floor(progress * totalSlides),
        totalSlides - 1
      )

      slides.forEach((slide, i) => {
        slide.classList.toggle('story-slide--active', i === slideIndex)
      })

      if (progressBar) {
        gsap.set(progressBar, { width: `${progress * 100}%` })
      }

      const activeSlide = slides[slideIndex] as HTMLElement
      if (activeSlide) {
        const visual = activeSlide.querySelector('.story-visual img')
        const text = activeSlide.querySelector('.story-text')

        if (visual) {
          gsap.to(visual, {
            scale: 1 + progress * 0.05,
            duration: 0.3,
          })
        }

        if (text && !activeSlide.dataset.animated) {
          activeSlide.dataset.animated = 'true'
          gsap.from(text.children, {
            y: 40,
            opacity: 0,
            stagger: 0.1,
            duration: 0.6,
            ease: 'power3.out',
          })
        }
      }
    },
  })
}
