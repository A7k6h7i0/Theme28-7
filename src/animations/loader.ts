import gsap from 'gsap'

export function runPageLoader(onComplete: () => void): void {
  const loader = document.querySelector('.page-loader')
  const progress = document.querySelector('.loader-progress')
  const loaderText = document.querySelector('.loader-text')

  if (!loader || !progress) {
    onComplete()
    return
  }

  const tl = gsap.timeline({
    onComplete: () => {
      loader.remove()
      onComplete()
    },
  })

  tl.to(progress, {
    width: '100%',
    duration: 1.8,
    ease: 'power2.inOut',
  })

  if (loaderText) {
    tl.from(loaderText, {
      opacity: 0,
      y: 30,
      duration: 0.8,
      ease: 'power3.out',
    }, 0)
  }

  tl.to(loader, {
    yPercent: -100,
    duration: 1,
    ease: 'power4.inOut',
    delay: 0.2,
  })
}

export function initPageTransitions(): void {
  const overlay = document.querySelector('.page-transition')
  if (!overlay) return

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = (link as HTMLAnchorElement).getAttribute('href')
      if (!href || href === '#') return

      e.preventDefault()
      const target = document.querySelector(href)
      if (!target) return

      gsap.timeline()
        .to(overlay, {
          scaleY: 1,
          transformOrigin: 'top',
          duration: 0.5,
          ease: 'power4.inOut',
        })
        .call(() => {
          target.scrollIntoView({ behavior: 'instant' })
        })
        .to(overlay, {
          scaleY: 0,
          transformOrigin: 'bottom',
          duration: 0.5,
          ease: 'power4.inOut',
        })
    })
  })
}
