<template>
  <div class="page-glow" aria-hidden="true"></div>
  <NavBar />
  <main class="container">
    <HeroSection />
    <AboutSection v-reveal />
    <ExperienceSection v-reveal />
    <ProjectsSection v-reveal />
    <ContactSection v-reveal />
  </main>

  <footer class="footer">
    <div class="container footer-inner">
      <p>© {{ year }} {{ profile.name }} · {{ $t('footer.built') }}</p>
      <nav class="footer-links" aria-label="Social">
        <a :href="profile.links.linkedin" target="_blank" rel="noopener">LinkedIn</a>
        <a :href="profile.links.github" target="_blank" rel="noopener">GitHub</a>
        <a :href="'mailto:' + profile.email">Email</a>
      </nav>
    </div>
  </footer>

  <button
    class="to-top"
    :class="{ show: showTop }"
    type="button"
    :aria-label="$t('footer.top')"
    :title="$t('footer.top')"
    @click="toTop"
  >
    <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M11 20V7.8l-5.6 5.6L4 12l8-8 8 8-1.4 1.4L13 7.8V20h-2Z"/></svg>
  </button>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import NavBar from './components/NavBar.vue'
import HeroSection from './sections/HeroSection.vue'
import AboutSection from './sections/AboutSection.vue'
import ExperienceSection from './sections/ExperienceSection.vue'
import ProjectsSection from './sections/ProjectsSection.vue'
import ContactSection from './sections/ContactSection.vue'
import { profile } from '@/data/profile'

const year = new Date().getFullYear()
const showTop = ref(false)

function onScroll() {
  showTop.value = window.scrollY > 600
}

function toTop() {
  window.scrollTo({ top: 0 })
}

onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<style>
.container { max-width: 1120px; margin: 0 auto; padding: 0 16px; }

.page-glow {
  position: fixed;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background:
    radial-gradient(900px 500px at 85% -10%, color-mix(in oklab, var(--brand) 14%, transparent), transparent),
    radial-gradient(700px 420px at -10% 30%, color-mix(in oklab, var(--accent) 9%, transparent), transparent);
}

.footer {
  margin-top: 40px;
  border-top: 1px solid var(--border);
  padding: 28px 0;
  color: var(--muted);
  font-size: 0.9rem;
}

.footer-inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.footer-inner p { margin: 0; }

.footer-links { display: flex; gap: 20px; }
.footer-links a:hover { color: var(--text); }

.to-top {
  position: fixed;
  right: 20px;
  bottom: 20px;
  width: 46px;
  height: 46px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  border: 0;
  background: var(--gradient);
  color: #fff;
  cursor: pointer;
  box-shadow: 0 10px 24px -8px rgba(0, 0, 0, 0.5);
  opacity: 0;
  transform: translateY(12px);
  pointer-events: none;
  transition: opacity 0.25s ease, transform 0.25s ease;
  z-index: 40;
}

.to-top svg { width: 22px; height: 22px; }

.to-top.show {
  opacity: 1;
  transform: none;
  pointer-events: auto;
}

@media (prefers-reduced-motion: reduce) {
  .to-top { transition: none; }
}
</style>
