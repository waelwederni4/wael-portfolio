<template>
  <section id="projects" class="section">
    <p class="eyebrow">{{ $t('projects.eyebrow') }}</p>
    <h2 class="section-title">{{ $t('projects.title') }}</h2>

    <div class="toolbar">
      <input v-model="q" type="search" class="search" :placeholder="$t('projects.search') as string" aria-label="Search" />
      <div class="actionsToolbar">
        <ul class="filters" role="tablist" aria-label="Filter by type">
          <li><button class="filter" :aria-pressed="type==='all'" @click="type='all'">{{ $t('projects.filters.all') }}</button></li>
          <li><button class="filter" :aria-pressed="type==='mobile'" @click="type='mobile'">{{ $t('projects.filters.mobile') }}</button></li>
          <li><button class="filter" :aria-pressed="type==='web'" @click="type='web'">{{ $t('projects.filters.web') }}</button></li>
          <li><button class="filter" :aria-pressed="type==='desktop'" @click="type='desktop'">{{ $t('projects.filters.desktop') }}</button></li>
        </ul>
        <div class="sortWrap">
          <select id="sort" v-model="sort" class="select">
            <option value="newest">{{ $t('projects.newest') }}</option>
            <option value="oldest">{{ $t('projects.oldest') }}</option>
            <option value="az">{{ $t('projects.az') }}</option>
            <option value="za">{{ $t('projects.za') }}</option>
          </select>
        </div>
      </div>
    </div>

    <div v-if="!loading && filtered.length === 0" class="empty">{{ $t('projects.empty') }}</div>

    <ul v-else class="grid" aria-label="Projects">
      <ProjectCard v-for="p in visible" :key="p.slug + p.type" :p="p" @open="open(p)" @chip="applyChip" />
    </ul>

    <div v-if="canCollapse" class="more-wrap">
      <button class="more" type="button" :aria-expanded="showAll" @click="showAll = !showAll">
        {{ showAll ? $t('projects.showLess') : $t('projects.showAll', { n: filtered.length }) }}
        <svg :class="{ up: showAll }" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="m12 15.4-6-6L7.4 8l4.6 4.6L16.6 8 18 9.4l-6 6Z"/></svg>
      </button>
    </div>

    <ProjectViewer v-if="show" :show="show" :p="current" @close="close" @next="next" @prev="prev" @chip="applyChip" />
  </section>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useProjects } from '@/composables/useProjects'
import ProjectCard from '@/components/ProjectCard.vue'
import ProjectViewer from '@/components/ProjectViewer.vue'
import type { Project } from '@/types'

const { state, loadAll } = useProjects()
const loading = computed(() => state.value.loading)
const items = computed(() => state.value.items)

const q = ref('')
const type = ref<'all' | 'mobile' | 'web' | 'desktop'>('all')
const sort = ref<'newest' | 'oldest' | 'az' | 'za'>('newest')

const show = ref(false)
const current = ref<Project | null>(null)
const currentIndex = ref(-1)

const filtered = computed<Project[]>(() => {
  let list = items.value.slice() || []
  
  const byYearDesc = (a: Project, b: Project) =>
    Number(!!b.featured) - Number(!!a.featured) || (b.year || 0) - (a.year || 0)
  const byYearAsc = (a: Project, b: Project) => (a.year || 0) - (b.year || 0)
  
  const titleStr = (t: Project['title']) => {
    if (typeof t === 'string') return t
    if (t && typeof t === 'object' && 'en' in t && typeof (t as any).en === 'string') {
      return (t as any).en
    }
    return Object.values(t as Record<string, string>)[0] || ''
  }
  
  const byAZ = (a: Project, b: Project) => titleStr(a.title).localeCompare(titleStr(b.title))
  const byZA = (a: Project, b: Project) => titleStr(b.title).localeCompare(titleStr(a.title))
  
  const sortFn = { newest: byYearDesc, oldest: byYearAsc, az: byAZ, za: byZA }[sort.value] || byYearDesc
  list.sort(sortFn)
  
  if (type.value !== 'all') {
    list = list.filter(p => p.type === type.value)
  }
  
  const searchTerm = (q.value || '').trim().toLowerCase()
  if (searchTerm) {
    list = list.filter(p => {
      const title = titleStr(p.title)
      const description = typeof p.desc === 'string' 
        ? p.desc 
        : (p.desc && typeof p.desc === 'object' && 'en' in p.desc) 
          ? (p.desc as { en?: string }).en || '' 
          : ''
      const stack = (p.stack || []).join(',')
      
      return `${title} ${description} ${stack}`.toLowerCase().includes(searchTerm)
    })
  }
  
  return list
})

/** Only the first projects are shown until the visitor asks for all of them or starts filtering. */
const INITIAL_COUNT = 6
const showAll = ref(false)
const browsing = computed(() => !!(q.value || '').trim() || type.value !== 'all' || sort.value !== 'newest')
const canCollapse = computed(() => !browsing.value && filtered.value.length > INITIAL_COUNT)
const visible = computed(() => (showAll.value || !canCollapse.value) ? filtered.value : filtered.value.slice(0, INITIAL_COUNT))

const open = (p: Project) => {
  const idx = filtered.value.findIndex((x: Project) => x.slug === p.slug && x.type === p.type)
  console.log('Opening project:', p.slug, 'at index:', idx)
  if (idx === -1) return
  currentIndex.value = idx
  current.value = filtered.value[idx]
  show.value = true
}

function close() { show.value = false }
function next() {
  const i = Math.min(filtered.value.length - 1, currentIndex.value + 1)
  currentIndex.value = i
  current.value = filtered.value[i]
}
function prev() {
  const i = Math.max(0, currentIndex.value - 1)
  currentIndex.value = i
  current.value = filtered.value[i]
}
function applyChip(t: string) {
  q.value = t
  close()
}

onMounted(loadAll)
</script>


<style scoped lang="scss">
/* Toolbar for Filtering and Sorting */
.toolbar {
  display: grid;
  grid-template-columns: 1fr auto auto;
  gap: 10px;
  align-items: center;
  margin: 10px 0 24px;
}
.actionsToolbar {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.more-wrap {
  display: flex;
  justify-content: center;
  margin-top: 32px;
}

.more {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 24px;
  border-radius: 999px;
  border: 1px solid var(--border-strong);
  background: var(--panel);
  color: var(--text);
  font: inherit;
  font-weight: 600;
  cursor: pointer;
  transition: border-color 0.2s ease, transform 0.2s ease;

  svg { width: 20px; height: 20px; transition: transform 0.2s ease; }
  svg.up { transform: rotate(180deg); }

  &:hover { border-color: var(--brand); transform: translateY(-2px); }
}
@media (max-width: 860px) {
  .toolbar {
    grid-template-columns: 1fr;
  }
  .actionsToolbar {
    flex-direction: row;
    gap: 4px;
  }
}

.search {
  width: 100%;
  padding: 12px 16px;
  border-radius: 999px;
  font: inherit;
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text);
  outline: none;
}

.search::placeholder {
  color: color-mix(in oklab, var(--muted) 75%, transparent);
}

.search:focus {
  border-color: var(--brand);
  box-shadow: 0 0 0 3px var(--ring);
}

/* Filter Buttons Styling */
.filters,
.filters li {
  list-style: none;
  margin: 0;
  padding: 0;
}

.filters {
  display: flex;
  gap: 2px;
  align-items: center;
  flex-wrap: wrap;
  padding: 4px;
  border: 1px solid var(--border);
  border-radius: 999px;
  background: var(--surface);
}

.filter {
  border: 0;
  background: transparent;
  color: var(--muted);
  border-radius: 999px;
  padding: 8px 14px;
  font: inherit;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease;
}

.filter:hover { color: var(--text); }

.filter[aria-pressed='true'] {
  background: var(--panel);
  color: var(--text);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25), inset 0 0 0 1px var(--border);
}

/* Sorting Dropdown */
.sortLbl {
  color: var(--muted);
}

.select {
  appearance: none;
  padding: 12px 36px 12px 16px;
  border-radius: 999px;
  font: inherit;
  font-size: 0.9rem;
  border: 1px solid var(--border);
  background: linear-gradient(to bottom, transparent, transparent) padding-box,
    url('data:image/svg+xml,%3Csvg width="16" height="16" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"%3E%3Cpath fill="%23aab2bf" d="M7 10l5 5 5-5z"/%3E%3C/svg%3E') no-repeat right 10px center / 16px 16px, var(--surface);
  color: var(--text);
  outline: none;
  min-width: 128px;
}

.select:focus {
  border-color: var(--brand);
  box-shadow: 0 0 0 3px var(--ring);
}

/* Grid Layout for Projects */
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
  padding: 0px !important;
}

.empty {
  color: var(--muted);
  padding: 10px 0;
}
</style>
