<template>
  <section id="exp" class="section">
    <p class="eyebrow">{{ $t('exp.eyebrow') }}</p>
    <h2 class="section-title">{{ $t('exp.title') }}</h2>

    <ol class="timeline">
      <li v-for="(e, i) in experiences" :key="i" class="item" :class="{ current: i === 0 }">
        <span class="node" aria-hidden="true"></span>

        <article class="card">
          <header class="head">
            <span class="logo" aria-hidden="true">{{ initials(l10n(e.company)) }}</span>
            <div class="titles">
              <h3 class="role">{{ l10n(e.role) }}</h3>
              <p class="meta">
                <span class="company">{{ l10n(e.company) }}</span>
                <span class="sep">·</span>{{ l10n(e.period) }}
              </p>
            </div>
          </header>

          <ul class="bullets">
            <li v-for="(b, j) in visibleBullets(e, i)" :key="j" v-html="emphasize(l10n(b))"></li>
          </ul>

          <button
            v-if="e.bullets.length > LIMIT"
            class="more"
            type="button"
            :aria-expanded="expanded.has(i)"
            @click="toggle(i)"
          >
            {{ expanded.has(i) ? $t('exp.less') : $t('exp.more', { n: e.bullets.length - LIMIT }) }}
          </button>

          <div class="stack">
            <span v-for="t in e.stack" :key="t" class="tag">{{ t }}</span>
          </div>
        </article>
      </li>
    </ol>
  </section>
</template>

<script setup lang="ts">
import { computed, reactive } from 'vue'
import { useI18n } from 'vue-i18n'
import { experiences } from '@/data/experience'
import type { Experience, Localized } from '@/types'

const LIMIT = 4

let localeRef: any
try { localeRef = useI18n().locale } catch { localeRef = { value: 'en' } }

const lang = computed(() => String(localeRef?.value ?? 'en').slice(0, 2))
const expanded = reactive(new Set<number>())

function l10n(val?: Localized, fallback = ''): string {
  if (!val) return fallback
  if (typeof val === 'string') return val
  return val[lang.value] ?? val.en ?? val.fr ?? fallback
}

function initials(name: string): string {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase()
}

function visibleBullets(e: Experience, i: number) {
  return expanded.has(i) ? e.bullets : e.bullets.slice(0, LIMIT)
}

function toggle(i: number) {
  if (expanded.has(i)) expanded.delete(i)
  else expanded.add(i)
}

/** Escapes the text, then puts key figures such as "50+" or "60 %" in bold. */
function emphasize(text: string): string {
  const escaped = text.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!))
  return escaped.replace(/(\d+\+|\d+\s?%)/g, '<strong>$1</strong>')
}
</script>

<style scoped lang="scss">
.timeline {
  list-style: none;
  margin: 0;
  padding: 0 0 0 28px;
  position: relative;
  display: grid;
  gap: 20px;

  &::before {
    content: '';
    position: absolute;
    left: 7px;
    top: 8px;
    bottom: 8px;
    width: 2px;
    background: linear-gradient(to bottom, var(--brand), var(--accent), transparent);
    opacity: 0.6;
  }
}

.item { position: relative; min-width: 0; }

.node {
  position: absolute;
  left: -28px;
  top: 30px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: var(--bg);
  border: 3px solid var(--border-strong);
}

.item.current .node {
  border-color: var(--accent);
  box-shadow: 0 0 0 6px color-mix(in oklab, var(--accent) 20%, transparent);
}

.card {
  padding: 24px;
  border-radius: 20px;
  border: 1px solid var(--border);
  background: var(--panel);
  transition: border-color 0.25s ease;

  &:hover { border-color: color-mix(in oklab, var(--brand) 40%, var(--border)); }
}

.head {
  display: flex;
  gap: 16px;
  align-items: center;
}

.logo {
  flex: none;
  width: 48px;
  height: 48px;
  display: grid;
  place-items: center;
  border-radius: 14px;
  background: var(--gradient);
  color: #fff;
  font-weight: 800;
  letter-spacing: 0.02em;
}

.titles { min-width: 0; }

.role {
  margin: 0;
  white-space: normal;
  overflow: visible;
  color: var(--text);
  font-size: 1.1rem;
  font-weight: 700;
  line-height: 1.35;
}

.meta {
  text-align: left;
  margin: 4px 0 0;
  color: var(--muted);
  font-size: 0.9rem;
}

.company { color: var(--brand-Sec); font-weight: 600; }
.sep { margin: 0 8px; opacity: 0.5; }

.bullets {
  margin: 18px 0 0;
  padding-left: 20px;
  display: grid;
  gap: 8px;

  li {
    color: var(--text);
    font-size: 0.95rem;
    line-height: 1.6;

    &::marker { color: var(--accent); }

    :deep(strong) { color: var(--accent); font-weight: 700; }
  }
}

.more {
  margin-top: 12px;
  padding: 6px 14px;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: transparent;
  color: var(--brand-Sec);
  font: inherit;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;

  &:hover { border-color: var(--brand); }
}

.stack {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 16px;
}

.tag {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  padding: 3px 10px;
  border-radius: 999px;
  background: var(--surface);
  border: 1px solid var(--border);
  color: var(--muted);
}

@media (max-width: 640px) {
  .timeline { padding-left: 20px; }
  .node { left: -20px; width: 14px; height: 14px; }
  .timeline::before { left: 6px; }
  .card { padding: 18px; }
  .logo { width: 40px; height: 40px; border-radius: 12px; }
}
</style>
