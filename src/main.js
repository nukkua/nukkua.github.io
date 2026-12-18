import './style.css'

const root = document.documentElement
const toggle = document.querySelector('#theme')

function setLabel(dark) {
  toggle.textContent = dark ? 'light' : 'dark'
  toggle.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme')
}

setLabel(root.classList.contains('dark'))
toggle.addEventListener('click', () => {
  const dark = root.classList.toggle('dark')
  localStorage.setItem('theme', dark ? 'dark' : 'light')
  setLabel(dark)
})

const clock = document.querySelector('#clock')
const fmt = new Intl.DateTimeFormat('en', {
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
  timeZone: 'America/La_Paz',
})
const tick = () => {
  clock.textContent = fmt.format(new Date())
}
tick()
setInterval(tick, 30_000)
