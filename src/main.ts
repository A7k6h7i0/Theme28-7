import './style.css'
import { initSmoothScroll } from './utils/smoothScroll'
import { initCursor, initMouseParallax } from './utils/cursor'
import { initDistortion } from './utils/distortion'
import { runPageLoader, initPageTransitions } from './animations/loader'
import { initHeroAnimations } from './animations/hero'
import { initHorizontalScroll } from './animations/horizontal'
import { initPortfolioAnimations } from './animations/portfolio'
import { initServicesAnimations } from './animations/services'
import { initStoryAnimations } from './animations/story'
import { initFloatingAnimations } from './animations/floating'
import { initTestimonials } from './animations/testimonials'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import gsap from 'gsap'

gsap.registerPlugin(ScrollTrigger)

function initNav(): void {
  const menuBtn = document.querySelector('.nav-menu-btn')
  const nav = document.querySelector('.nav')

  menuBtn?.addEventListener('click', () => {
    nav?.classList.toggle('nav-menu-open')
  })

  document.querySelectorAll('.nav-links a').forEach((link) => {
    link.addEventListener('click', () => {
      nav?.classList.remove('nav-menu-open')
    })
  })

  gsap.from('.nav-logo', {
    opacity: 0,
    y: -20,
    duration: 0.8,
    delay: 2.5,
    ease: 'power3.out',
  })

  gsap.from('.nav-links a', {
    opacity: 0,
    y: -15,
    stagger: 0.08,
    duration: 0.6,
    delay: 2.7,
    ease: 'power3.out',
  })
}

function initContactAnimations(): void {
  gsap.from('.contact-title span', {
    y: 80,
    opacity: 0,
    stagger: 0.12,
    duration: 1,
    ease: 'power4.out',
    scrollTrigger: {
      trigger: '.contact',
      start: 'top 70%',
    },
  })

  gsap.from('.contact-cta', {
    y: 40,
    opacity: 0,
    duration: 0.8,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.contact',
      start: 'top 60%',
    },
  })
}

function initAllAnimations(): void {
  initSmoothScroll()
  initCursor()
  initMouseParallax()
  initDistortion()
  initPageTransitions()
  initNav()
  initHeroAnimations()
  initHorizontalScroll()
  initPortfolioAnimations()
  initServicesAnimations()
  initStoryAnimations()
  initFloatingAnimations()
  initTestimonials()
  initContactAnimations()

  ScrollTrigger.refresh()
}

runPageLoader(() => {
  initAllAnimations()
})

window.addEventListener('resize', () => {
  ScrollTrigger.refresh()
})
