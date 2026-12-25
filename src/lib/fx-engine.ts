import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(ScrollTrigger, SplitText)

/**
 * Quiet scroll motion, driven by attributes so that server components can use it:
 *   h2.display / h3.display   lines rise into place once, as they come near
 *   data-land                 children rise in one after another, once
 *   data-ribbon               a band of words drifts sideways with the scroll
 * Short, small and once only. Nothing here hides content, it only moves it a little.
 * Other data- attributes in the markup (data-tilt, data-grow, ...) are left from louder versions and do nothing.
 */
export function choreograph(main: HTMLElement, covered: boolean) {
  const all = (q: string) => [...main.querySelectorAll<HTMLElement>(q)].filter((el) => !el.closest('[role="img"]'))
  // what is already on screen stays put
  const fresh = (el: Element) => covered || el.getBoundingClientRect().top > innerHeight * 0.92
  const near = (trigger: Element, start = 'top 86%') => ({ trigger, start, once: true })
  const ctx = gsap.context(() => {})

  // headings are split only when they come near, which keeps the start light
  const soon = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return
    soon.unobserve(e.target)
    ctx.add(() => {
      const h = e.target as HTMLElement
      if (h.dataset.title === 'none') return
      const split = SplitText.create(h, { type: 'lines', mask: 'lines', linesClass: 'fx-line' })
      gsap.from(split.lines, { yPercent: 100, duration: 0.7, ease: 'power3.out', stagger: 0.06, scrollTrigger: near(h), onComplete: () => split.revert() })
    })
  }), { rootMargin: '60% 0px' })
  all('h2.display, h3.display').filter(fresh).forEach((h) => soon.observe(h))

  ctx.add(() => {
    all('[data-land]').forEach((box) => {
      const kids = [...box.children].filter(fresh)
      if (!kids.length) return
      kids.forEach((k) => { (k as HTMLElement).style.transition = 'none' }) // hover transitions would blur the landing
      gsap.from(kids, { y: 28, duration: 0.6, ease: 'power2.out', stagger: 0.06, clearProps: 'transform,translate,transition', scrollTrigger: near(box, 'top 90%') })
    })
    all('[data-ribbon]').forEach((el) => {
      const back = el.dataset.ribbon === 'back'
      gsap.fromTo(el, { xPercent: back ? -20 : 0 }, { xPercent: back ? 0 : -20, ease: 'none', scrollTrigger: { trigger: el.parentElement!, start: 'top bottom', end: 'bottom top', scrub: true } })
    })
  })

  // accordions, demos and fonts change the page height, so positions are measured again when it settles
  let t = 0, h = document.body.offsetHeight
  const sized = new ResizeObserver(() => { clearTimeout(t); t = window.setTimeout(() => { if (Math.abs(document.body.offsetHeight - h) > 2) { h = document.body.offsetHeight; ScrollTrigger.refresh() } }, 250) })
  sized.observe(document.body)
  return () => { clearTimeout(t); sized.disconnect(); soon.disconnect(); ctx.revert() }
}
