<template>
  <section id="about" class="section">
    <p class="eyebrow">{{ $t('about.eyebrow') }}</p>
    <h2 class="section-title">{{ $t('about.title') }}</h2>
    <p class="lead">{{ about }}</p>

    <h3 class="sub-title">{{ $t('about.whatIDo') }}</h3>
    <div class="services">
      <article v-for="s in services" :key="s.key" class="service">
        <div class="service-icon" aria-hidden="true" v-html="s.icon"></div>
        <h4>{{ $t('about.services.' + s.key + '.title') }}</h4>
        <p>{{ $t('about.services.' + s.key + '.text') }}</p>
        <div class="tags">
          <span v-for="t in s.tags" :key="t" class="tag">{{ t }}</span>
        </div>
      </article>
    </div>

    <h3 class="sub-title">{{ $t('about.stack') }}</h3>
    <ul class="logos">
      <li v-for="t in tech" :key="t.name" class="logo-tile" :title="t.name">
        <span class="logo-bg"><img :src="assetUrl('img/tech/' + t.file + '.svg')" :alt="t.name" loading="lazy" width="32" height="32" /></span>
        <span class="logo-name">{{ t.name }}</span>
      </li>
    </ul>

    <div class="chips">
      <span class="chip" v-for="s in allSkills" :key="s">{{ s }}</span>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { profile } from '@/data/profile'
import { skills } from '@/data/skills'
import { assetUrl } from '@/utils/asset'

const { locale } = useI18n()
const about = computed(() => locale.value === 'fr' ? profile.aboutFr : profile.aboutEn)

const withLogo = new Set(['Capacitor', 'Vue.js', 'TypeScript', 'JavaScript', 'Java', 'Swift', 'C#', 'Dart', 'Android', 'iOS', 'Flutter', 'Xamarin', '.NET', 'Node.js', 'Git', 'GitLab', 'Azure DevOps', 'Xcode', 'Vite', 'Claude Code'])
const allSkills = computed(() => [...skills.languages, ...skills.technologies, ...skills.tools].filter(s => !withLogo.has(s)))

const tech = [
  { name: 'Capacitor', file: 'capacitor' },
  { name: 'Vue.js', file: 'vuejs' },
  { name: 'TypeScript', file: 'typescript' },
  { name: 'Swift', file: 'swift' },
  { name: 'Java', file: 'java' },
  { name: 'Android', file: 'android' },
  { name: 'iOS', file: 'apple' },
  { name: 'C#', file: 'csharp' },
  { name: '.NET', file: 'dotnetcore' },
  { name: 'Xamarin', file: 'xamarin' },
  { name: 'Flutter', file: 'flutter' },
  { name: 'Dart', file: 'dart' },
  { name: 'JavaScript', file: 'javascript' },
  { name: 'Node.js', file: 'nodejs' },
  { name: 'Azure DevOps', file: 'azuredevops' },
  { name: 'Xcode', file: 'xcode' },
  { name: 'Git', file: 'git' },
  { name: 'GitLab', file: 'gitlab' },
  { name: 'Vite', file: 'vitejs' },
  { name: 'Claude Code', file: 'claude' },
]

const services = [
  {
    key: 'mobile',
    tags: ['Capacitor', 'Vue.js', 'Swift', 'Java', 'Xamarin'],
    icon: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M7 1h10a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2Zm0 4v14h10V5H7Zm5 15.5a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"/></svg>',
  },
  {
    key: 'signature',
    tags: ['iText', 'Pdfium', 'UWP / WPF', 'ANCE'],
    icon: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6Zm-1 7V3.5L18.5 9H13ZM7 17.5c1.2-1.6 2.3-2.5 3.1-2.5 1.2 0 .6 2 1.6 2s1.6-1.5 2.4-1.5c.5 0 .9.6 1.9 1.6l-.8.7c-.5-.5-.9-.9-1.1-.9-.4 0-1 1.5-2.4 1.5-1.7 0-1.2-2-1.6-2-.4 0-1.2.8-2.3 2.1L7 17.5Z"/></svg>',
  },
  {
    key: 'backend',
    tags: ['C#', 'ASP.NET', 'REST', 'OpenID Connect', 'Entra ID'],
    icon: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M4 3h16a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm0 11h16a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1Zm3-8.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2Zm0 11a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z"/></svg>',
  },
]
</script>

<style scoped lang="scss">
.lead {
  color: var(--muted);
  font-size: 1.05rem;
  line-height: 1.75;
  max-width: 820px;
}

.sub-title {
  margin: 48px 0 18px;
  font-size: 1.1rem;
  font-weight: 700;
  font-family: var(--font-mono);
  color: var(--muted);
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.services {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
}

.service {
  padding: 24px;
  border-radius: 20px;
  border: 1px solid var(--border);
  background: var(--panel);
  transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;

  &:hover {
    transform: translateY(-4px);
    border-color: color-mix(in oklab, var(--brand) 50%, var(--border));
    box-shadow: 0 20px 40px -24px color-mix(in oklab, var(--brand) 60%, transparent);
  }

  h4 { margin: 16px 0 8px; font-size: 1.15rem; }
  p { color: var(--muted); font-size: 0.95rem; line-height: 1.6; }
}

.service-icon {
  width: 44px;
  height: 44px;
  display: grid;
  place-items: center;
  border-radius: 12px;
  background: var(--gradient);
  color: #fff;

  :deep(svg) { width: 24px; height: 24px; }
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 14px;
}

.tag {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  padding: 3px 10px;
  border-radius: 999px;
  border: 1px solid var(--border);
  color: var(--muted);
}

.logos {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(104px, 1fr));
  gap: 12px;
}

.logo-tile {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 16px 8px;
  border-radius: 16px;
  border: 1px solid var(--border);
  background: var(--panel);
  transition: transform 0.2s ease, border-color 0.2s ease;

  &:hover {
    transform: translateY(-3px);
    border-color: color-mix(in oklab, var(--brand) 50%, var(--border));
  }
}

.logo-bg {
  width: 48px;
  height: 48px;
  display: grid;
  place-items: center;
  border-radius: 12px;
  background: #fff;

  img { width: 30px; height: 30px; }
}

.logo-name {
  font-size: 0.8rem;
  color: var(--muted);
  text-align: center;
}

.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 18px;
}

.chip {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  padding: 5px 12px;
  border-radius: 999px;
  background: var(--surface);
  border: 1px solid var(--border);
  color: var(--muted);
}

@media (max-width: 900px) {
  .services { grid-template-columns: 1fr; }
}
</style>
