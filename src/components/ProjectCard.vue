<template>
  <li class="card" :class="{ featured: p.featured }" :data-type="p.type">
    <!-- Cover -->
    <div class="cover" @click="$emit('open', p)" :aria-label="title">
      <img
        v-if="p.cover"
        :src="assetUrl(p.cover!)"
        :alt="`${title} cover`"
        loading="lazy"
        decoding="async"
        sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"
        @load="onImageLoad"
        class="media"
        :class="{ loaded: imgLoaded }"
      />
      <span v-if="p.featured" class="badge">{{ t('ui.featured') }}</span>
    </div>

    <!-- Meta -->
    <div class="body">
      <div class="sub">{{ subtitle }}</div>
      <p class="title">{{ title }}</p>

      <div class="tech">
        <span
          v-for="s in shownStack"
          :key="s"
          class="chip"
          @click="$emit('chip', s)"
          @keydown.enter="$emit('chip', s)"
          role="button"
          tabindex="0"
          :aria-label="`Filter by technology: ${s}`"
        >{{ s }}</span>
        <span v-if="hiddenCount" class="chip more">+{{ hiddenCount }}</span>
      </div>

      <div class="actions">
        <button class="view" @click="$emit('open', p)" aria-label="View Project Details">
          {{ t('ui.view') ?? 'View' }}
          <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.2 5.3 19.9 12l-6.7 6.7-1.4-1.4 4.3-4.3H4v-2h12.1l-4.3-4.3 1.4-1.4Z"/></svg>
        </button>
        <a v-if="p.links?.appstore" class="store" :href="p.links.appstore" target="_blank" rel="noopener" :aria-label="t('ui.appstore')" :title="t('ui.appstore')" @click.stop>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.4 12.6c0-2.4 2-3.6 2.1-3.6-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.2-.8-1.6 0-3.1 1-4 2.4-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.2-.8s1.9.8 3.2.8c1.3 0 2.2-1.2 3-2.4.9-1.4 1.3-2.7 1.3-2.8 0 0-2.6-1-2.6-4ZM14 5.4c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1.1.1 2.1-.6 2.8-1.4Z"/></svg>
        </a>
        <a v-if="p.links?.playstore" class="store" :href="p.links.playstore" target="_blank" rel="noopener" :aria-label="t('ui.playstore')" :title="t('ui.playstore')" @click.stop>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3.6 2.3 13.5 12l-9.9 9.7c-.4-.2-.6-.6-.6-1.1V3.4c0-.5.2-.9.6-1.1Zm11 8.6 2.4-2.4-11.2-6.4 8.8 8.8Zm0 2.2-8.8 8.8L17 15.5l-2.4-2.4Zm5.6-3.3-2.5-1.4-2.6 2.6 2.6 2.6 2.5-1.4c.8-.5.8-1.9 0-2.4Z"/></svg>
        </a>
        <a v-if="p.links?.chrome" class="store" :href="p.links.chrome" target="_blank" rel="noopener" :aria-label="t('ui.chrome')" :title="t('ui.chrome')" @click.stop>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.5 11H19V7a2 2 0 0 0-2-2h-4V3.5a2.5 2.5 0 0 0-5 0V5H4a2 2 0 0 0-2 2v3.8h1.5a2.7 2.7 0 0 1 0 5.4H2V20a2 2 0 0 0 2 2h3.8v-1.5a2.7 2.7 0 0 1 5.4 0V22H17a2 2 0 0 0 2-2v-4h1.5a2.5 2.5 0 0 0 0-5Z"/></svg>
        </a>
        <a v-if="p.links?.edge" class="store" :href="p.links.edge" target="_blank" rel="noopener" :aria-label="t('ui.edge')" :title="t('ui.edge')" @click.stop>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.5 11H19V7a2 2 0 0 0-2-2h-4V3.5a2.5 2.5 0 0 0-5 0V5H4a2 2 0 0 0-2 2v3.8h1.5a2.7 2.7 0 0 1 0 5.4H2V20a2 2 0 0 0 2 2h3.8v-1.5a2.7 2.7 0 0 1 5.4 0V22H17a2 2 0 0 0 2-2v-4h1.5a2.5 2.5 0 0 0 0-5Z"/></svg>
        </a>
        <a v-if="p.links?.firefox" class="store" :href="p.links.firefox" target="_blank" rel="noopener" :aria-label="t('ui.firefox')" :title="t('ui.firefox')" @click.stop>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.5 11H19V7a2 2 0 0 0-2-2h-4V3.5a2.5 2.5 0 0 0-5 0V5H4a2 2 0 0 0-2 2v3.8h1.5a2.7 2.7 0 0 1 0 5.4H2V20a2 2 0 0 0 2 2h3.8v-1.5a2.7 2.7 0 0 1 5.4 0V22H17a2 2 0 0 0 2-2v-4h1.5a2.5 2.5 0 0 0 0-5Z"/></svg>
        </a>
      </div>
    </div>
  </li>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { assetUrl } from '@/utils/asset'
import type { Project, Localized } from '@/types'

const props = defineProps<{ p: Project }>()
defineEmits(['open', 'chip'])

const MAX_CHIPS = 5

const { locale, t } = ((): any => {
  try { return useI18n() } catch { return { locale: { value: 'en' }, t: (k:string) => k } }
})()

function l10n(val?: Localized, fallback = ''): string {
  if (!val) return fallback
  if (typeof val === 'string') return val
  const lang = String(locale.value || 'en').slice(0, 2)
  return val[lang] ?? val.en ?? val.fr ?? fallback
}

const title = computed(() => l10n(props.p.title, ''))
const typeLabel = computed(() => t?.(`types.${props.p.type}`) ?? props.p.type)
const subtitle = computed(() => props.p.year ? `${typeLabel.value} · ${props.p.year}` : typeLabel.value)
const shownStack = computed(() => (props.p.stack || []).slice(0, MAX_CHIPS))
const hiddenCount = computed(() => Math.max(0, (props.p.stack || []).length - MAX_CHIPS))

const imgLoaded = ref(false)

function onImageLoad() {
  imgLoaded.value = true
}
</script>

<style scoped>
.card {
  list-style: none;
  display: flex;
  flex-direction: column;
  border: 1px solid var(--border);
  border-radius: 20px;
  background: var(--panel);
  overflow: hidden;
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}

.card:hover {
  transform: translateY(-6px);
  border-color: color-mix(in oklab, var(--brand) 45%, var(--border));
  box-shadow: 0 24px 48px -24px color-mix(in oklab, var(--brand) 55%, transparent);
}

.card.featured {
  border-color: color-mix(in oklab, var(--accent) 35%, var(--border));
}

.cover {
  position: relative;
  aspect-ratio: 16/10;
  overflow: hidden;
  cursor: pointer;
  background: var(--surface);
}

.cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  opacity: 0;
  transition: opacity 0.3s ease, transform 0.5s ease;
}

.cover img.loaded { opacity: 1; }
.card:hover .cover img { transform: scale(1.04); }

.badge {
  position: absolute;
  top: 12px;
  left: 12px;
  padding: 4px 10px;
  border-radius: 999px;
  background: var(--gradient);
  color: #fff;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  box-shadow: 0 6px 16px -6px rgba(0, 0, 0, 0.5);
}

.body {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 18px 20px 20px;
  flex: 1;
}

.sub {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--muted);
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.title {
  margin: 0;
  font-weight: 700;
  font-size: 1.15rem;
  line-height: 1.35;
  color: var(--text);
}

.tech {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.chip {
  border: 1px solid var(--border);
  border-radius: 999px;
  padding: 3px 10px;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  background: var(--surface);
  color: var(--muted);
  cursor: pointer;
  outline: none;
  transition: border-color 0.2s ease, color 0.2s ease;
}

.chip:hover,
.chip:focus-visible {
  border-color: var(--brand);
  color: var(--text);
}

.chip.more { cursor: default; }

.actions {
  margin-top: auto;
  padding-top: 8px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.view {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-right: auto;
  padding: 8px 16px;
  border-radius: 999px;
  border: 1px solid var(--border-strong);
  background: transparent;
  color: var(--text);
  font: inherit;
  font-weight: 600;
  font-size: 0.9rem;
  cursor: pointer;
  transition: background 0.2s ease, border-color 0.2s ease, color 0.2s ease;
}

.view svg { width: 16px; height: 16px; transition: transform 0.2s ease; }

.view:hover {
  background: var(--gradient);
  border-color: transparent;
  color: #fff;
}

.view:hover svg { transform: translateX(3px); }

.store {
  width: 36px;
  height: 36px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  border: 1px solid var(--border);
  color: var(--muted);
  transition: color 0.2s ease, border-color 0.2s ease;
}

.store svg { width: 18px; height: 18px; }

.store:hover {
  color: var(--text);
  border-color: var(--brand);
}

@media (prefers-reduced-motion: reduce) {
  .card, .cover img, .view svg { transition: none; }
  .card:hover, .card:hover .cover img { transform: none; }
}
</style>
