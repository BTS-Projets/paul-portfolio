import type { Attachment } from 'svelte/attachments'
import { on } from 'svelte/events'
import { prefersReducedMotion } from 'svelte/motion'

function finishReveal(event: AnimationEvent): void {
  if (event.animationName === 'scroll-reveal' && event.target instanceof Element) {
    event.target.classList.remove('scroll-revealing')
  }
}

export const observeScrollReveal: Attachment<HTMLElement> = (content) => {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue
        observer.unobserve(target)
        target.classList.remove('scroll-reveal-pending')
        if (prefersReducedMotion.current || target.closest('section')?.matches(':focus-visible')) continue
        if (!target.matches(':focus-within')) target.classList.add('scroll-revealing')
      }
    },
    { rootMargin: '0px 0px -40px' },
  )

  const offEnd = on(content, 'animationend', finishReveal)
  const offCancel = on(content, 'animationcancel', finishReveal)

  for (const block of content.querySelectorAll('[data-scroll-reveal]')) {
    const { top, bottom } = block.getBoundingClientRect()
    if (top >= window.innerHeight || bottom <= 0) {
      block.classList.add('scroll-reveal-pending')
      observer.observe(block)
    }
  }

  return () => {
    observer.disconnect()
    offEnd()
    offCancel()
  }
}
