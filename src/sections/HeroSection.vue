<template>
  <section id="hero" class="section hero">
    <div class="wrap">
      <div class="text">
        <span class="badge"><span class="dot" aria-hidden="true"></span>{{ $t('hero.badge') }}</span>

        <p class="intro">{{ $t('hero.hi') }}</p>
        <h1 class="name">{{ profile.name }}</h1>
        <p class="headline">{{ title }}</p>
        <p class="current">{{ $t('hero.current') }}</p>

        <div class="actions">
          <a :href="cvHref" class="btn primary" target="_blank" rel="noopener">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 16 7 11l1.4-1.45 2.6 2.6V4h2v8.15l2.6-2.6L17 11l-5 5Zm-6 4q-.82 0-1.41-.59T4 18v-3h2v3h12v-3h2v3q0 .82-.59 1.41T18 20H6Z"/></svg>
            {{ $t('hero.download') }}
          </a>
          <a href="#contact" class="btn secondary">{{ $t('hero.contact') }}</a>
        </div>

        <ul class="stats" :aria-label="$t('hero.statsLabel')">
          <li v-for="s in stats" :key="s.key">
            <strong>{{ s.value }}</strong>
            <span>{{ $t('hero.stats.' + s.key) }}</span>
          </li>
        </ul>
      </div>

      <div class="visual">
        <div class="glow" aria-hidden="true"></div>
        <img class="avatar" :src="portraitUrl" :alt="`Portrait of ${profile.name}`" width="320" height="320" />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { profile } from '@/data/profile'
import { assetUrl } from '@/utils/asset'

const { locale } = useI18n()

const title = computed(() => (locale.value === 'fr' ? profile.titles.fr : profile.titles.en)[0])
const portraitUrl = assetUrl('img/portrait.jpg')
const cvHref = computed(() => assetUrl(locale.value === 'fr' ? profile.cv.fr : profile.cv.en))

const stats = [
  { key: 'years', value: '5+' },
  { key: 'clients', value: '50+' },
  { key: 'releases', value: '40+' },
  { key: 'incidents', value: '200+' },
]
</script>

<style scoped lang="scss">
.hero {
  padding: clamp(32px, 8vh, 96px) 0 clamp(40px, 8vh, 88px);
}

.wrap {
  display: grid;
  grid-template-columns: 1.25fr 1fr;
  align-items: center;
  gap: 48px;
}

.badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  border-radius: 999px;
  border: 1px solid color-mix(in oklab, var(--success) 40%, var(--border));
  background: color-mix(in oklab, var(--success) 10%, transparent);
  color: var(--text);
  font-size: 0.85rem;
  font-weight: 500;
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--success);
  box-shadow: 0 0 0 0 color-mix(in oklab, var(--success) 60%, transparent);
  animation: pulse 2s infinite;
}

@keyframes pulse {
  70% { box-shadow: 0 0 0 8px transparent; }
  100% { box-shadow: 0 0 0 0 transparent; }
}

.intro {
  margin: 24px 0 4px;
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 0.95rem;
}

.name {
  font-size: clamp(2.6rem, 6vw, 4.2rem);
  line-height: 1.05;
  font-weight: 800;
  letter-spacing: -0.03em;
  margin: 0 0 12px;
}

.headline {
  font-size: clamp(1.15rem, 2.4vw, 1.6rem);
  font-weight: 600;
  margin: 0 0 8px;
  background: var(--gradient);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.current {
  color: var(--muted);
  margin: 0 0 28px;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 22px;
  border-radius: 999px;
  font-weight: 600;
  transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;

  svg { width: 18px; height: 18px; }
}

.primary {
  background: var(--gradient);
  color: #fff;
  border: 0;
  box-shadow: 0 8px 24px -8px color-mix(in oklab, var(--brand) 70%, transparent);
}

.primary:hover { transform: translateY(-2px); }

.secondary {
  background: transparent;
  color: var(--text);
  border: 1px solid var(--border-strong);
}

.secondary:hover {
  transform: translateY(-2px);
  border-color: var(--brand);
}

.stats {
  list-style: none;
  padding: 0;
  margin: 40px 0 0;
  display: grid;
  grid-template-columns: repeat(4, auto);
  justify-content: start;
  gap: 32px;

  li { display: flex; flex-direction: column; }

  strong {
    font-size: 1.9rem;
    font-weight: 800;
    letter-spacing: -0.02em;
  }

  span {
    color: var(--muted);
    font-size: 0.85rem;
  }
}

.visual {
  position: relative;
  display: grid;
  place-items: center;
}

.glow {
  position: absolute;
  width: 85%;
  aspect-ratio: 1;
  border-radius: 50%;
  background: var(--gradient);
  filter: blur(70px);
  opacity: 0.45;
}

.avatar {
  position: relative;
  width: min(320px, 70vw);
  height: auto;
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: 32px;
  border: 1px solid var(--border-strong);
  box-shadow: 0 30px 60px -20px rgba(0, 0, 0, 0.5);
}

@media (max-width: 900px) {
  .wrap { grid-template-columns: 1fr; gap: 32px; }
  .visual { order: -1; justify-items: start; }
  .avatar { width: 180px; border-radius: 24px; }
  .glow { width: 200px; left: 0; }
  .stats { grid-template-columns: repeat(2, auto); gap: 20px 40px; }
}

@media (prefers-reduced-motion: reduce) {
  .dot { animation: none; }
  .btn { transition: none; }
}
</style>
