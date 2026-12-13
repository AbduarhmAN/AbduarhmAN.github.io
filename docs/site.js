// Apply the saved preference before paint on every route.
const root = document.documentElement
root.classList.add('js')
function setTheme(theme) {
  root.dataset.theme = theme
  const toggle = document.getElementById('themeToggle')
  if (!toggle) return
  toggle.setAttribute('aria-label', theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode')
}
let theme = 'light'
try {
  if (localStorage.getItem('theme') === 'dark') theme = 'dark'
} catch { /* Local preferences are optional. */ }
setTheme(theme)

document.addEventListener('DOMContentLoaded', () => {
  const menu = document.querySelector('.menu-toggle')
  if (menu) {
    const nav = document.getElementById(menu.getAttribute('aria-controls'))
    const bar = menu.closest('.bar')
    const setOpen = (open) => {
      menu.setAttribute('aria-expanded', String(open))
      nav.classList.toggle('open', open)
    }
    menu.addEventListener('click', (event) => {
      const opening = !nav.classList.contains('open')
      setOpen(opening)
      if (opening && event.detail === 0) nav.querySelector('a').focus()
    })
    nav.addEventListener('click', () => setOpen(false))
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && nav.classList.contains('open')) {
        setOpen(false)
        menu.focus()
      }
    })
    const closeOutside = (event) => {
      if (!bar.contains(event.target)) setOpen(false)
    }
    document.addEventListener('click', closeOutside)
    document.addEventListener('focusin', closeOutside)
    matchMedia('(max-width: 760px)').addEventListener?.('change', () => setOpen(false))
  }

  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view')
          observer.unobserve(entry.target)
        }
      }
    })
    document.querySelectorAll('.work').forEach((item) => observer.observe(item))
  }

  const toggle = document.getElementById('themeToggle')
  toggle.innerHTML = window.themeToggleSVGString
  setTheme(theme)
  toggle.addEventListener('click', () => {
    theme = theme === 'light' ? 'dark' : 'light'
    setTheme(theme)
    try { localStorage.setItem('theme', theme) } catch { /* This page still changes. */ }
  })

  const copy = document.querySelector('[data-copy]')
  if (copy && navigator.clipboard?.writeText) {
    copy.hidden = false
    const address = document.querySelector('a.email')
    let timer
    copy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(address.textContent.trim())
        copy.textContent = 'Email copied'
      } catch {
        const range = document.createRange()
        range.selectNodeContents(address)
        const selection = window.getSelection()
        selection.removeAllRanges()
        selection.addRange(range)
        copy.textContent = 'Select and copy email'
      }
      clearTimeout(timer)
      timer = setTimeout(() => { copy.textContent = 'Copy email' }, 3000)
    })
  }
  document.querySelector('[data-print]')?.addEventListener('click', () => window.print())
})
