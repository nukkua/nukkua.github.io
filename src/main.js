import './style.css'

const root = document.documentElement
const toggle = document.querySelector('#theme')

function setLabel(light) {
  toggle.textContent = light ? 'dark' : 'light'
  toggle.setAttribute('aria-label', light ? 'Switch to dark theme' : 'Switch to light theme')
}

setLabel(root.classList.contains('light'))
toggle.addEventListener('click', () => {
  const light = root.classList.toggle('light')
  localStorage.setItem('theme', light ? 'light' : 'dark')
  setLabel(light)
})

const clock = document.querySelector('#clock')
const fmt = new Intl.DateTimeFormat('en', {
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
  timeZone: 'America/La_Paz',
})
const tick = () => {
  const now = new Date()
  clock.textContent = fmt.format(now)
  clock.dateTime = now.toISOString()
}
tick()
setInterval(tick, 30_000)
