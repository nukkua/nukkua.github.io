import './style.css'

const root = document.documentElement
const toggle = document.querySelector('#theme')

toggle.setAttribute('aria-pressed', String(root.classList.contains('dark')))
toggle.addEventListener('click', () => {
  const dark = root.classList.toggle('dark')
  localStorage.setItem('theme', dark ? 'dark' : 'light')
  toggle.setAttribute('aria-pressed', String(dark))
})

// visitor's local time; add timeZone: '...' to show yours instead
const clock = document.querySelector('#clock')
const fmt = new Intl.DateTimeFormat('en', { hour: '2-digit', minute: '2-digit' })
const tick = () => {
  clock.textContent = fmt.format(new Date())
}
tick()
setInterval(tick, 30_000)
