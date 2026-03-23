<template>
  <section id="projects" class="section projects-section">
    <div class="container">
      <p class="section-label">projets</p>
      <h2 class="section-title">
        Ce que j'ai<br />
        <span class="gradient-text">construit</span>
      </h2>

      <div class="projects-grid">
        <article
          class="project-card"
          v-for="(p, i) in projects"
          :key="i"
          @mousemove="tilt($event, i)"
          @mouseleave="resetTilt(i)"
          :ref="el => cardRefs[i] = el"
        >
          <!-- Top bar -->
          <div class="project-top">
            <div class="project-dots">
              <span></span><span></span><span></span>
            </div>
            <span class="project-type">{{ p.type }}</span>
          </div>

          <!-- Icon -->
          <div class="project-icon" :style="{ background: p.iconBg }">
            {{ p.icon }}
          </div>

          <!-- Info -->
          <h3 class="project-title">{{ p.title }}</h3>
          <p class="project-desc">{{ p.description }}</p>

          <!-- Tags -->
          <div class="project-tags">
            <span class="tag" v-for="t in p.tags" :key="t">{{ t }}</span>
          </div>

          <!-- Footer -->
          <div class="project-footer">
            <span class="project-highlight">{{ p.highlight }}</span>
            <a v-if="p.link" :href="p.link" target="_blank" class="project-link">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                <polyline points="15 3 21 3 21 9"/>
                <line x1="10" y1="14" x2="21" y2="3"/>
              </svg>
              Voir
            </a>
          </div>

          <!-- Glow effect -->
          <div class="card-glow" :style="{ background: p.glowColor }"></div>
        </article>
      </div>

      <!-- CTA -->
      <div class="projects-cta">
        <p class="cta-text">// D'autres projets en cours de développement...</p>
        <a href="mailto:Ivan.coulibaly98@gmail.com" class="btn btn-outline">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
            <polyline points="22,6 12,13 2,6"/>
          </svg>
          Discutons d'un projet
        </a>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const cardRefs = ref([])

const projects = [
  {
    title: 'App de Gestion de Stocks',
    type: 'Projet académique',
    icon: '📦',
    iconBg: 'linear-gradient(135deg, rgba(0,255,136,0.15), rgba(0,255,136,0.05))',
    description: 'Solution complète pour le suivi des inventaires en temps réel. Réduction significative des erreurs de gestion grâce à une interface intuitive et des alertes automatiques.',
    tags: ['JavaScript', 'SQL', 'HTML/CSS', 'MERISE'],
    highlight: '↓ Erreurs de gestion',
    glowColor: 'radial-gradient(circle at 50% 0%, rgba(0,255,136,0.1), transparent 70%)',
    link: null,
  },
  {
    title: 'Système de Réservation en Ligne',
    type: 'Projet personnel',
    icon: '🎟️',
    iconBg: 'linear-gradient(135deg, rgba(0,180,255,0.15), rgba(0,180,255,0.05))',
    description: 'Interface utilisateur complète avec intégration base de données pour la gestion des réservations de tickets de car. Parcours utilisateur fluide et responsive.',
    tags: ['PHP', 'PostgreSQL', 'JavaScript', 'UI/UX'],
    highlight: 'Réservation temps réel',
    glowColor: 'radial-gradient(circle at 50% 0%, rgba(0,180,255,0.1), transparent 70%)',
    link: null,
  },
  {
    title: 'Portfolio Professionnel',
    type: 'Projet en cours',
    icon: '🚀',
    iconBg: 'linear-gradient(135deg, rgba(168,85,247,0.15), rgba(168,85,247,0.05))',
    description: 'Ce portfolio ! Développé avec Vue.js 3 et Node.js, design dark terminal, animations CSS avancées. Architecture propre et responsive sur tous les écrans.',
    tags: ['Vue.js 3', 'Node.js', 'CSS3', 'Vite'],
    highlight: 'Full-stack JS',
    glowColor: 'radial-gradient(circle at 50% 0%, rgba(168,85,247,0.1), transparent 70%)',
    link: '#',
  },
]

const tilt = (e, i) => {
  const card = cardRefs.value[i]
  if (!card) return
  const rect = card.getBoundingClientRect()
  const x = ((e.clientX - rect.left) / rect.width  - 0.5) * 12
  const y = ((e.clientY - rect.top)  / rect.height - 0.5) * -12
  card.style.transform = `perspective(800px) rotateX(${y}deg) rotateY(${x}deg) translateY(-6px)`
}

const resetTilt = (i) => {
  const card = cardRefs.value[i]
  if (card) card.style.transform = ''
}
</script>

<style scoped>
.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 22px;
  margin-top: 50px;
  margin-bottom: 50px;
}

.project-card {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: 26px;
  position: relative;
  overflow: hidden;
  transition: transform 0.15s ease, border-color 0.3s ease;
  cursor: default;
}

.project-card:hover {
  border-color: rgba(0,255,136,0.15);
}

/* Top bar */
.project-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.project-dots {
  display: flex;
  gap: 5px;
}

.project-dots span {
  width: 8px; height: 8px;
  background: rgba(255,255,255,0.1);
  border-radius: 50%;
}

.project-type {
  font-family: var(--font-mono);
  font-size: 0.65rem;
  color: var(--text-muted);
  background: rgba(255,255,255,0.04);
  padding: 3px 9px;
  border-radius: 3px;
}

/* Icon */
.project-icon {
  width: 50px; height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  border-radius: var(--radius-sm);
  margin-bottom: 16px;
  border: 1px solid var(--border-color);
}

/* Title & desc */
.project-title {
  font-family: var(--font-display);
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 10px;
}

.project-desc {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: var(--text-secondary);
  line-height: 1.7;
  margin-bottom: 18px;
}

/* Tags */
.project-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 20px;
}

/* Footer */
.project-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 16px;
  border-top: 1px solid var(--border-color);
}

.project-highlight {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--accent-green);
}

.project-link {
  display: flex;
  align-items: center;
  gap: 5px;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--text-secondary);
  text-decoration: none;
  transition: var(--transition);
  padding: 4px 10px;
  border: 1px solid var(--border-color);
  border-radius: 4px;
}

.project-link:hover {
  color: var(--accent-green);
  border-color: rgba(0,255,136,0.3);
}

/* Glow */
.card-glow {
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 120px;
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.project-card:hover .card-glow { opacity: 1; }

/* CTA */
.projects-cta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px;
  padding: 28px 32px;
  background: var(--bg-surface);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
}

.cta-text {
  font-family: var(--font-mono);
  font-size: 0.82rem;
  color: var(--text-muted);
}
</style>
