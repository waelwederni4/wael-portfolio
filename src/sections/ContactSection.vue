<template>
  <section id="contact" class="section">
    <div class="cta">
      <p class="eyebrow">{{ $t('contact.eyebrow') }}</p>
      <h2 class="cta-title">{{ $t('contact.ctaTitle') }}</h2>
      <p class="cta-text">{{ $t('contact.ctaText') }}</p>
      <a class="cta-btn" :href="'mailto:' + email">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4.2-8 5-8-5V6l8 5 8-5v2.2Z"/></svg>
        {{ $t('contact.ctaButton') }}
      </a>
    </div>
    <div class="grid">
      <!-- Email -->
      <a class="card" :href="'mailto:' + email">
        <div class="card-header">
          <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4.2-8 5-8-5V6l8 5 8-5v2.2Z"/></svg>
          <strong>{{ $t('contact.email') }}</strong>
        </div>
        <span>{{ email }}</span>
      </a>
      
      <!-- Primary Phone -->
      <a class="card" :href="'tel:' + phone">
        <div class="card-header">
          <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1l-2.2 2.2Z"/></svg>
          <strong>{{ $t('contact.phone') }}</strong>
        </div>
        <span>{{ phone }}</span>
      </a>
      
      <!-- LinkedIn -->
      <a class="card" :href="links.linkedin" target="_blank" rel="noopener">
        <div class="card-header">
          <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.45 2H3.55A1.55 1.55 0 0 0 2 3.55v16.9A1.55 1.55 0 0 0 3.55 22h16.9A1.55 1.55 0 0 0 22 20.45V3.55A1.55 1.55 0 0 0 20.45 2ZM8.06 19H5.08V9.5h2.98V19ZM6.57 8.2a1.73 1.73 0 1 1 0-3.46 1.73 1.73 0 0 1 0 3.46ZM19 19h-2.96v-4.62c0-1.1-.02-2.52-1.54-2.52-1.54 0-1.77 1.2-1.77 2.44V19H9.77V9.5h2.84v1.3h.04a3.12 3.12 0 0 1 2.8-1.54c3 0 3.55 1.97 3.55 4.54V19Z"/></svg>
          <strong>{{ $t('contact.linkedin') }}</strong>
        </div>
        <span>{{ links.linkedin }}</span>
      </a>
      
      <!-- GitHub -->
      <a class="card" :href="links.github" target="_blank" rel="noopener">
        <div class="card-header">
          <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.58 9.58 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"/></svg>
          <strong>{{ $t('contact.github') }}</strong>
        </div>
        <span>{{ links.github }}</span>
      </a>
    </div>
  </section>
</template>

<script setup lang="ts">
import { profile } from '@/data/profile'
const { email, phone, links } = profile
</script>

<style scoped lang="scss">
/* Contact Section */
#contact {
  padding: 40px 0;
}

.cta {
  position: relative;
  overflow: hidden;
  text-align: center;
  padding: clamp(32px, 6vw, 64px) 24px;
  border-radius: 28px;
  border: 1px solid var(--border);
  background:
    radial-gradient(600px 240px at 20% 0%, color-mix(in oklab, var(--brand) 22%, transparent), transparent),
    radial-gradient(600px 240px at 80% 100%, color-mix(in oklab, var(--accent) 22%, transparent), transparent),
    var(--panel);
}

.cta-title {
  font-size: clamp(1.8rem, 4vw, 2.6rem);
  font-weight: 800;
  letter-spacing: -0.02em;
  margin: 0 0 12px;
}

.cta-text {
  color: var(--muted);
  max-width: 560px;
  margin: 0 auto 24px;
  line-height: 1.6;
}

.cta-btn {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 14px 28px;
  border-radius: 999px;
  background: var(--gradient);
  color: #fff;
  font-weight: 700;
  box-shadow: 0 12px 32px -10px color-mix(in oklab, var(--brand) 70%, transparent);
  transition: transform 0.2s ease;

  svg { width: 20px; height: 20px; }
  &:hover { transform: translateY(-2px); }
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
  margin-top: 20px;
}

/* Card Styling */
.card {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 18px;
  border: 1px solid var(--border);
  border-radius: 16px;
  color: var(--text);
  text-decoration: none;
  background: var(--panel);
  transition: transform 0.3s, background 0.3s, box-shadow 0.3s;
}

.card:hover {
  transform: translateY(-4px); /* Slight hover effect */
  background-color: var(--surface); /* Slight background color change on hover */
  border-color: color-mix(in oklab, var(--brand) 45%, var(--border));
}

/* Card Header (Icon + Title) */
.card-header {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 600;
  color: var(--brand-Sec); /* Brand color for headings */
}

.card-header .icon {
  width: 18px;
  height: 18px;
  flex: none;
  color: var(--brand-Sec); /* Brand color for icons */
}

.card span {
  color: var(--muted); /* Muted text for links */
  word-break: break-word;
  font-size: 14px;
}

/* Responsive Layout for Small Screens */
@media (max-width: 640px) {
  .grid {
    grid-template-columns: 1fr; /* Stack cards vertically on small screens */
  }
}
</style>