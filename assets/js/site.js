/* =========================================================================
   CaloBit site script. Progressive enhancement only.
   ========================================================================= */
(() => {
  'use strict'

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const $ = (sel, root = document) => root.querySelector(sel)
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel))

  /* ---------- Year ---------- */
  const year = $('#year')
  if (year) year.textContent = String(new Date().getFullYear())

  /* ---------- Nav: scrolled state ---------- */
  const nav = $('#nav')
  if (nav) {
    const sync = () => nav.classList.toggle('is-scrolled', window.scrollY > 8)
    sync()
    window.addEventListener('scroll', sync, { passive: true })
  }

  /* ---------- Scroll reveal ---------- */
  const revealEls = $$('[data-reveal]')
  if (revealEls.length && 'IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('is-visible')
          io.unobserve(entry.target)
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    )
    revealEls.forEach((el) => io.observe(el))
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'))
  }
})()
