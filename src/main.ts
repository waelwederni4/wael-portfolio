import { createApp } from 'vue'
import App from './App.vue'
import { i18n } from './i18n/index'
import '@/styles/theme.css'
import '@/styles/style.css'
import { applyMobileVhVar } from '@/utils/mobileVh'

applyMobileVhVar();
function setAppVH(){
  const set = () => {
    document.documentElement.style.setProperty('--app-vh', `${window.innerHeight / 100}px`)
  }
  set()
  window.addEventListener('resize', set)
  window.addEventListener('orientationchange', set)
}
setAppVH()
// Fades sections in as they scroll into view (skipped when reduced motion is requested)
const revealObserver = typeof IntersectionObserver !== 'undefined'
  ? new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in')
          revealObserver?.unobserve(entry.target)
        }
      }
    }, { threshold: 0.08 })
  : null

createApp(App)
  .use(i18n)
  .directive('reveal', {
    mounted(el: HTMLElement) {
      if (!revealObserver || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      el.classList.add('reveal')
      revealObserver.observe(el)
    },
  })
  .mount('#app')

