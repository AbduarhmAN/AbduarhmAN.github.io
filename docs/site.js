// Apply the saved preference before paint on every route.
const root = document.documentElement
function setTheme(theme) {
  root.dataset.theme = theme
  const toggle = document.getElementById('themeToggle')
  if (!toggle) return
  toggle.classList.toggle('day', theme === 'light')
  toggle.setAttribute('aria-label', theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode')
}
let theme = 'light'
try {
  if (localStorage.getItem('theme') === 'dark') theme = 'dark'
} catch { /* Local preferences are optional. */ }
setTheme(theme)

document.addEventListener('DOMContentLoaded', () => {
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

  const preview = document.querySelector('.preview')
  if (preview) {
    const mockup = preview.querySelector('.flagship-hero')
    const fit = () => {
      if (preview.open) mockup.style.zoom = Math.min(1, preview.clientWidth / 1218)
    }
    preview.addEventListener('toggle', fit)
    window.addEventListener('resize', fit, { passive: true })
    fit()
  }
})
