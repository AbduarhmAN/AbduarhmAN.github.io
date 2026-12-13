// Illustrative conversations only. This demo never connects to a social network.
{
  const examples = [
    ['WhatsApp', 'message', 'Can you automate my reports?', 'Yes. What tools do you use today?'],
    ['Instagram', 'message', 'Do you build mobile apps?', 'Yes. What should your app do?'],
    ['Facebook', 'comment', 'Does Nexill work offline?', 'Yes, you can sell and print receipts offline.'],
    ['Messenger', 'message', 'Can I see a demo?', 'Sure. Which product interests you?'],
    ['TikTok', 'comment', 'Can it spot partial payments?', 'Yes. Zain Checker shows what’s still due.'],
  ]

  customElements.define('atmata-replies', class extends HTMLElement {
    connectedCallback() {
      // The homepage preview is part of a link. Only the case study has controls.
      const preview = this.hasAttribute('preview')
      const channelTag = preview ? 'span' : 'button'
      const motion = matchMedia('(prefers-reduced-motion: reduce)')
      let current = 2
      let playing = !motion.matches
      let visible = !('IntersectionObserver' in window)
      let timer
      let started = false

      this.innerHTML = `
        <div class="reply-stage">
          <div class="reply-channels">
            ${examples.map(([name, type]) => `
              <${channelTag} class="reply-channel" ${preview ? '' : `type="button" aria-label="Show ${name} ${type} example" title="${name}"`}>
                <svg viewBox="0 0 64 64" aria-hidden="true"><use href="support.svg?v=2#${name.toLowerCase()}"></use></svg>
              </${channelTag}>`).join('')}
          </div>
          <div class="reply-chat" aria-atomic="true"></div>
          ${preview ? '' : `<button type="button" class="reply-control">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path class="pause" d="M5 4h5v16H5zm9 0h5v16h-5z"/>
              <path class="play" d="M6 3v18l15-9Z"/>
            </svg>
          </button>`}
        </div>`

      const channels = this.querySelectorAll('.reply-channel')
      const chat = this.querySelector('.reply-chat')
      const control = this.querySelector('.reply-control')

      const show = (index, animate) => {
        current = index
        const [name, type, question, reply] = examples[index]
        channels.forEach((channel, i) => {
          if (!preview) channel.setAttribute('aria-pressed', String(i === index))
          channel.classList.toggle('chosen', i === index)
        })
        chat.classList.toggle('exchanging', animate && !motion.matches)
        chat.innerHTML = `
          <div class="incoming">
            <span class="sender">${name} ${type}</span>${question}
          </div>
          <div class="typing" aria-hidden="true"><i></i><i></i><i></i></div>
          <div class="outgoing">
            <span class="sender">
              <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M9 0Q10 8 18 10Q10 11 9 20Q8 11 0 10Q8 8 9 0M16 0Q16 3 20 4Q16 5 16 8Q15 5 12 4Q15 3 16 0"/></svg>
              ATMATA
              <svg viewBox="0 0 23 16" class="sent" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2" aria-hidden="true"><path d="m1 8 5 5 9-10M9 10l3 3 9-10"/></svg>
            </span>${reply}
          </div>`
      }

      const sync = () => {
        clearTimeout(timer)
        const active = visible && !document.hidden && playing && !motion.matches
        if (control) {
          control.hidden = motion.matches
          control.setAttribute('aria-label', playing ? 'Pause example conversations' : 'Play example conversations')
          control.classList.toggle('paused', !playing)
          chat.setAttribute('aria-live', playing ? 'off' : 'polite')
        }
        if (!active) {
          chat.classList.remove('exchanging')
          return
        }
        if (!started) {
          started = true
          this.classList.add('presenting')
          show(current, true)
        }
        // The linked thumbnail plays one short sequence, then stays still.
        if (preview && current === 0) return
        timer = setTimeout(() => {
          show(preview ? 0 : (current + 1) % examples.length, true)
          sync()
        }, preview ? 2450 : 5600)
      }

      if (control) {
        channels.forEach((channel, index) => {
          channel.onclick = () => {
            playing = false
            sync()
            show(index, true)
          }
        })
        control.onclick = () => {
          playing = !playing
          sync()
          if (playing) show((current + 1) % examples.length, true)
        }
      }

      show(current, false)
      const observer = visible ? null : new IntersectionObserver(([entry]) => {
        visible = entry.intersectionRatio >= .35
        sync()
      }, { threshold: .35 })
      observer?.observe(this)
      const updateMotion = () => {
        if (motion.matches) playing = false
        sync()
      }
      motion.addEventListener('change', updateMotion)
      document.addEventListener('visibilitychange', sync)
      sync()

      this.cleanup = () => {
        clearTimeout(timer)
        observer?.disconnect()
        motion.removeEventListener('change', updateMotion)
        document.removeEventListener('visibilitychange', sync)
      }
    }

    disconnectedCallback() {
      this.cleanup?.()
    }
  })
}
