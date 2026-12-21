import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger, SplitText)

/**
 * Scroll choreography, driven by attributes so that server components can use it:
 *   data-title="lines|roll|drop|swing|weigh"  how a heading arrives (section headings default to "lines")
 *   data-land          children drop in one after another          data-land="side"  they slide in from the left
 *   data-speed="0.2"   parallax, as a share of the scroll          data-spin="90"    degrees turned while passing
 *   data-grow          opens from a small rounded window           data-rise         stands up like a phone being lifted
 *   data-weigh         type gains weight with the scroll           data-ribbon       travels sideways
 *   data-strip         sideways scroller that follows the page     data-stack        cards that pile up
 * Things land, they do not fade: nothing here hides content, it only moves it.
 */
export function startSmooth() {
  const lenis = new Lenis({ lerp: 0.115, allowNestedScroll: true })
  const raf = (t: number) => lenis.raf(t * 1000)
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add(raf)
  gsap.ticker.lagSmoothing(0)
  return { lenis, stop: () => { gsap.ticker.remove(raf); lenis.destroy() } }
}

export function choreograph(main: HTMLElement, covered: boolean) {
  const all = (q: string) => [...main.querySelectorAll<HTMLElement>(q)].filter((el) => !el.closest('[role="img"]'))
  // what is already on screen stays put, unless a curtain hides it
  const fresh = (el: Element) => covered || el.getBoundingClientRect().top > innerHeight * 0.92
  const mm = gsap.matchMedia()

  mm.add({ wide: '(min-width: 1024px)', all: 'all' }, (ctx) => {
    const wide = !!ctx.conditions?.wide
    const near = (trigger: Element, start = 'top 84%') => ({ trigger, start, once: true })

    // headings are taken apart only when they come near, which keeps the start light
    const soon = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { soon.unobserve(e.target); ctx.add(() => arrive(e.target as HTMLElement)) } }), { rootMargin: '70% 0px' })
    const arrive = (h: HTMLElement) => {
      const kind = h.dataset.title ?? 'lines'
      if (kind === 'none') return
      if (kind === 'weigh') return weigh(h, h, 'top 88%', 'top 30%')
      const byLine = kind === 'lines', byWord = kind === 'swing'
      const split = SplitText.create(h, byLine ? { type: 'lines', mask: 'lines', linesClass: 'fx-line' } : { type: byWord ? 'words' : 'words,chars' })
      const done = { scrollTrigger: near(h), onComplete: () => split.revert() }
      if (byLine) gsap.from(split.lines, { yPercent: 125, rotate: 4, transformOrigin: '0 100%', duration: 1.05, ease: 'power4.out', stagger: 0.09, ...done })
      if (byWord) gsap.from(split.words, { yPercent: 70, rotate: 16, transformOrigin: '0 100%', duration: 1, ease: 'back.out(2)', stagger: 0.06, ...done })
      if (kind === 'roll') gsap.from(split.chars, { rotateX: -100, yPercent: 45, transformPerspective: 700, transformOrigin: '50% 100% -20px', duration: 0.9, ease: 'back.out(1.7)', stagger: 0.018, ...done })
      if (kind === 'drop') gsap.from(split.chars, { y: () => -innerHeight * 0.55, rotate: () => gsap.utils.random(-50, 50), duration: 1.05, ease: 'bounce.out', stagger: { each: 0.018, from: 'random' }, ...done })
    }
    all('h2.display, h3.display').filter(fresh).forEach((h) => soon.observe(h))
    all('[data-weigh]').forEach((el) => weigh(el, el, 'top bottom', 'top 25%'))

    all('[data-land]').forEach((box) => {
      const kids = [...box.children].filter(fresh)
      if (!kids.length) return
      const side = box.dataset.land === 'side'
      kids.forEach((k) => { (k as HTMLElement).style.transition = 'none' }) // hover transitions would blur the landing
      gsap.from(kids, side
        ? { x: -70, rotate: -3, duration: 0.8, ease: 'back.out(2)', stagger: 0.07, clearProps: 'transform,rotate,translate,transition', scrollTrigger: near(box, 'top 88%') }
        : { y: 150, scale: 0.9, rotate: (i) => (i % 2 ? 5 : -5), duration: 1.1, ease: 'back.out(1.35)', stagger: 0.09, clearProps: 'transform,rotate,translate,scale,transition', scrollTrigger: near(box, 'top 90%') })
    })

    const pass = (trigger: Element) => ({ trigger, start: 'top bottom', end: 'bottom top', scrub: true })
    all('[data-speed]').forEach((el) => { const d = +el.dataset.speed! * (wide ? 1 : 0.5); gsap.fromTo(el, { y: () => innerHeight * d }, { y: () => -innerHeight * d, ease: 'none', scrollTrigger: { ...pass(el.parentElement!), invalidateOnRefresh: true } }) })
    all('[data-spin]').forEach((el) => gsap.fromTo(el, { rotate: -+el.dataset.spin! / 2 }, { rotate: +el.dataset.spin! / 2, ease: 'none', scrollTrigger: pass(el) }))
    all('[data-grow]').forEach((el) => gsap.from(el, { scale: wide ? 0.72 : 0.86, rotateX: wide ? 14 : 0, transformPerspective: 1400, transformOrigin: '50% 0%', ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 18%', scrub: true } }))
    all('[data-rise]').forEach((el) => gsap.from(el, { yPercent: 16, rotateX: 34, rotateZ: wide ? -7 : -3, scale: 0.86, transformPerspective: 1200, transformOrigin: '50% 100%', ease: 'none', scrollTrigger: { trigger: el.parentElement!, start: 'top bottom', end: 'top 22%', scrub: 0.4 } }))

    all('[data-exit]').forEach((el) => gsap.to(el, { y: () => innerHeight * 0.16, scale: 0.93, transformOrigin: '0% 0%', ease: 'none', scrollTrigger: { trigger: el.closest('section'), start: 'top top', end: 'bottom top', scrub: true } }))

    // ribbons travel with the scroll and lean into its speed
    all('[data-ribbon]').forEach((el) => {
      const back = el.dataset.ribbon === 'back'
      gsap.fromTo(el, { xPercent: back ? -33 : 0 }, { xPercent: back ? 0 : -33, ease: 'none', scrollTrigger: { ...pass(el.parentElement!), scrub: 0.5 } })
      gsap.to(el.querySelectorAll('[data-ribbon-mark]'), { rotate: back ? -540 : 540, ease: 'none', scrollTrigger: { ...pass(el.parentElement!), scrub: 0.5 } })
      const lean = gsap.quickTo(el, 'skewX', { duration: 0.5, ease: 'power3' })
      const calm = gsap.delayedCall(0.12, () => lean(0))
      ScrollTrigger.create({ ...pass(el.parentElement!), scrub: undefined, onUpdate: (s) => { lean(gsap.utils.clamp(-14, 14, s.getVelocity() / -180)); calm.restart(true) } })
    })

    // each colour block opens out to the full width as it arrives
    const blocks = [...main.children].filter((s): s is HTMLElement => s.tagName === 'SECTION').slice(1)
    if (wide) blocks.filter(fresh).forEach((s) => {
      const r = 72 // repainting whole sections is too much for phones
      gsap.fromTo(s, { clipPath: `inset(0px 5% 0px 5% round ${r}px ${r}px 0px 0px)` }, { clipPath: 'inset(0px 0% 0px 0% round 0px 0px 0px 0px)', ease: 'none', scrollTrigger: { trigger: s, start: 'top bottom', end: 'top 30%', scrub: true, onLeave: () => { s.style.clipPath = 'none' } } })
    })

    if (wide) {
      all('[data-strip]').forEach((el) => {
        if (el.offsetHeight < innerHeight * 1.5) return // short windows keep the plain scroller
        const strip = el.querySelector<HTMLElement>('[data-strip-track]')!
        strip.style.scrollSnapType = 'none'
        gsap.fromTo(strip, { scrollLeft: 0 }, { scrollLeft: () => strip.scrollWidth - strip.clientWidth, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom bottom', scrub: true, invalidateOnRefresh: true } })
      })
      all('[data-stack]').forEach((box) => {
        const cards = [...box.children] as HTMLElement[]
        cards.slice(0, -1).forEach((card, i) => gsap.to(card.firstElementChild, { scale: 0.92, rotate: -1.5, transformOrigin: '50% 0%', ease: 'none', scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: 'top 15%', scrub: true } }))
      })
    }

    // layers that follow the mouse, each to its own depth
    const undo = all('[data-depth-root]').map((root) => {
      const layers = [...root.querySelectorAll<HTMLElement>('[data-depth]')].map((el) => ({ k: +el.dataset.depth!, x: gsap.quickTo(el, 'x', { duration: 0.9, ease: 'power3' }), y: gsap.quickTo(el, 'y', { duration: 0.9, ease: 'power3' }) }))
      const move = (e: PointerEvent) => {
        if (e.pointerType !== 'mouse') return
        const nx = e.clientX / innerWidth - 0.5, ny = e.clientY / innerHeight - 0.5
        layers.forEach((l) => { l.x(nx * l.k); l.y(ny * l.k) })
      }
      root.addEventListener('pointermove', move)
      return () => root.removeEventListener('pointermove', move)
    })
    return () => { soon.disconnect(); undo.forEach((f) => f()) }
  })

  // accordions, demos and fonts change the page height, so positions are measured again when it settles
  let t = 0, h = document.body.offsetHeight
  const sized = new ResizeObserver(() => { clearTimeout(t); t = window.setTimeout(() => { if (Math.abs(document.body.offsetHeight - h) > 2) { h = document.body.offsetHeight; ScrollTrigger.refresh() } }, 250) })
  sized.observe(document.body)
  return () => { clearTimeout(t); sized.disconnect(); mm.revert() }
}

/** Letters go from thin to heavy. Each keeps the width of its heaviest form, so no line ever moves. */
function weigh(el: HTMLElement, trigger: Element, start: string, end: string) {
  const split = SplitText.create(el, { type: 'words,chars' })
  const size = parseFloat(getComputedStyle(el).fontSize)
  const widths = split.chars.map((c) => (c as HTMLElement).getBoundingClientRect().width)
  split.chars.forEach((c, i) => { const s = (c as HTMLElement).style; s.width = `${widths[i] / size}em`; s.textAlign = 'center'; s.whiteSpace = 'nowrap' })
  gsap.fromTo(split.chars, { fontWeight: 150 }, { fontWeight: 800, ease: 'none', stagger: 0.12, scrollTrigger: { trigger, start, end, scrub: true } })
}
