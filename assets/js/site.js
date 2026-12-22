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

  /* ---------- Nav: mobile sheet ---------- */
  const burger = $('#nav-burger')
  const sheet = $('#nav-sheet')
  if (burger && sheet) {
    const setOpen = (open) => {
      sheet.hidden = !open
      burger.setAttribute('aria-expanded', String(open))
      burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu')
      document.body.classList.toggle('menu-open', open)
    }
    burger.addEventListener('click', () => setOpen(sheet.hidden))
    sheet.addEventListener('click', (e) => {
      if (e.target.closest('a')) setOpen(false)
    })
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !sheet.hidden) {
        setOpen(false)
        burger.focus()
      }
    })
    window.addEventListener('resize', () => {
      if (window.innerWidth > 900 && !sheet.hidden) setOpen(false)
    })
  }

  /* ---------- Nav: scroll progress ---------- */
  const progress = $('#nav-progress')
  if (progress) {
    let ticking = false
    const sync = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      progress.style.transform = `scaleX(${ratio})`
      ticking = false
    }
    sync()
    window.addEventListener(
      'scroll',
      () => {
        if (ticking) return
        ticking = true
        requestAnimationFrame(sync)
      },
      { passive: true }
    )
    window.addEventListener('resize', sync)
  }

  /* ---------- Nav: scroll-spy ---------- */
  const navLinks = $$('#nav-links a')
  if (navLinks.length && 'IntersectionObserver' in window) {
    const targets = navLinks.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean)
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const id = `#${entry.target.id}`
          navLinks.forEach((a) => {
            const active = a.getAttribute('href') === id
            a.classList.toggle('is-current', active)
            if (active) a.setAttribute('aria-current', 'true')
            else a.removeAttribute('aria-current')
          })
        })
      },
      { rootMargin: '-45% 0px -50% 0px' }
    )
    targets.forEach((t) => spy.observe(t))
  }

  /* ---------- Release info from version.json ---------- */
  const metaEl = $('#apk-meta')
  const footVersion = $('#foot-version')
  const releaseNotes = $('#release-notes')
  if ((metaEl || footVersion) && window.fetch) {
    fetch('version.json', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((manifest) => {
        if (!manifest || !manifest.versionName) return
        if (metaEl) {
          const name = (manifest.apkUrl || '').split('/').pop() || 'calobit-latest.apk'
          const parts = [name]
          if (manifest.sizeBytes) parts.push('~' + (manifest.sizeBytes / 1024 / 1024).toFixed(1) + ' MB')
          parts.push('v' + manifest.versionName)
          parts.push('Android 8.0+')
          metaEl.innerHTML = parts.map((t) => '<span>' + t + '</span>').join('<i>·</i>')
        }
        if (footVersion) footVersion.textContent = 'v' + manifest.versionName
        if (releaseNotes && manifest.notes) releaseNotes.textContent = manifest.notes
      })
      .catch(() => {
        /* keep the static fallback */
      })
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
