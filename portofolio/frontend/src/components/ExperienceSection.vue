<template>
  <section id="experience" class="section exp-section">
    <div class="glow-blob exp-blob"></div>
    <div class="container">
      <p class="section-label">parcours</p>
      <h2 class="section-title">
        Expériences &<br />
        <span class="gradient-text">Formation</span>
      </h2>

      <div class="timeline-wrap">
        <!-- Toggle -->
        <div class="toggle-row">
          <button
            class="toggle-btn"
            :class="{ active: tab === 'experience' }"
            @click="tab = 'experience'"
          >Expériences professionnelles</button>
          <button
            class="toggle-btn"
            :class="{ active: tab === 'formation' }"
            @click="tab = 'formation'"
          >Formation</button>
        </div>

        <!-- Experience timeline -->
        <div v-if="tab === 'experience'" class="timeline">
          <div class="timeline-item" v-for="(item, i) in experiences" :key="i">
            <div class="tl-left">
              <span class="tl-date">{{ item.period }}</span>
            </div>
            <div class="tl-dot-wrap">
              <div class="tl-dot"></div>
              <div class="tl-line" v-if="i < experiences.length - 1"></div>
            </div>
            <div class="tl-right card">
              <div class="tl-header">
                <h3 class="tl-title">{{ item.role }}</h3>
                <span class="tl-company">{{ item.company }}</span>
                <span class="tag">{{ item.location }}</span>
              </div>
              <ul class="tl-list">
                <li v-for="point in item.points" :key="point">{{ point }}</li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Formation timeline -->
        <div v-if="tab === 'formation'" class="timeline">
          <div class="timeline-item" v-for="(item, i) in formations" :key="i">
            <div class="tl-left">
              <span class="tl-date">{{ item.period }}</span>
            </div>
            <div class="tl-dot-wrap">
              <div class="tl-dot" :class="{ current: item.current }"></div>
              <div class="tl-line" v-if="i < formations.length - 1"></div>
            </div>
            <div class="tl-right card">
              <div class="tl-header">
                <h3 class="tl-title">{{ item.diploma }}</h3>
                <span class="tl-company">{{ item.school }}</span>
                <span class="tag" v-if="item.current" style="color: var(--accent-green); border-color: var(--accent-green)">En cours</span>
              </div>
              <p class="tl-desc" v-if="item.desc">{{ item.desc }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const tab = ref('experience')

const experiences = [
  {
    role: 'Agent Communautaire – Clean Cooking',
    company: 'AVSI Côte d\'Ivoire',
    location: 'Boundiali, Côte d\'Ivoire',
    period: 'Mai 2024 – Sept. 2025',
    points: [
      'Sensibilisation et distribution de foyers améliorés réduisant de 15% les émissions de GES.',
      'Collecte et suivi des données environnementales terrain.',
      'Suivi ménages : évaluation de l\'adoption des technologies de cuisson propre.',
      'Formation bénéficiaires sur crédits carbone et cuisines propres.',
    ]
  },
  {
    role: 'Développeur Junior',
    company: 'EISIEM',
    location: 'Abidjan, Côte d\'Ivoire',
    period: 'Oct. 2023 – Mars 2024',
    points: [
      'Conception de systèmes d\'information selon la méthodologie MERISE.',
      'Conception d\'interfaces logicielles (UI Design).',
      'Modélisation et conception de bases de données relationnelles.',
    ]
  },
]

const formations = [
  {
    diploma: 'Licence – Développeur d\'Application SI',
    school: 'ESATIC – Abidjan, Côte d\'Ivoire',
    period: 'Oct. 2025 – En cours',
    current: true,
    desc: 'Spécialisation en développement d\'applications et systèmes d\'information.',
  },
  {
    diploma: 'BTS – Développeur d\'Application',
    school: 'ESIAS – Abidjan, Côte d\'Ivoire',
    period: 'Sept. 2022 – Août 2023',
    current: false,
    desc: 'Formation en développement logiciel, bases de données, et gestion de projets informatiques.',
  },
  {
    diploma: 'Baccalauréat Scientifique – Série D',
    school: 'Lycée Municipal d\'Abobo – Abidjan',
    period: 'Sept. 2018 – Août 2019',
    current: false,
    desc: null,
  },
]
</script>

<style scoped>
.exp-section { overflow: hidden; }
.exp-blob {
  width: 500px; height: 500px;
  background: radial-gradient(circle, rgba(0,180,255,0.06) 0%, transparent 70%);
  bottom: -150px; left: -150px;
}

.timeline-wrap { margin-top: 50px; }

/* Toggle */
.toggle-row {
  display: flex;
  gap: 6px;
  margin-bottom: 44px;
  background: var(--bg-surface);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
  padding: 5px;
  width: fit-content;
}

.toggle-btn {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  padding: 8px 18px;
  background: transparent;
  border: none;
  color: var(--text-muted);
  cursor: pointer;
  border-radius: 4px;
  transition: var(--transition);
  letter-spacing: 0.03em;
}

.toggle-btn.active {
  background: var(--accent-green);
  color: #070710;
  font-weight: 600;
}

/* Timeline */
.timeline { display: flex; flex-direction: column; gap: 0; }

.timeline-item {
  display: grid;
  grid-template-columns: 130px 32px 1fr;
  gap: 0 20px;
  align-items: start;
}

/* Left date */
.tl-left { padding-top: 20px; text-align: right; }
.tl-date {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  color: var(--text-muted);
  line-height: 1.5;
  white-space: pre-line;
}

/* Dot + line */
.tl-dot-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 24px;
}

.tl-dot {
  width: 11px; height: 11px;
  background: var(--bg-primary);
  border: 2px solid var(--accent-green);
  border-radius: 50%;
  flex-shrink: 0;
  transition: var(--transition);
}

.tl-dot.current {
  background: var(--accent-green);
  animation: pulse-glow 2s infinite;
}

.tl-line {
  width: 2px;
  flex: 1;
  min-height: 40px;
  background: linear-gradient(to bottom, rgba(0,255,136,0.3), rgba(0,255,136,0.05));
  margin-top: 6px;
}

/* Right card */
.tl-right {
  margin-bottom: 24px;
}

.tl-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-bottom: 14px;
}

.tl-title {
  font-family: var(--font-display);
  font-size: 1rem;
  font-weight: 700;
  color: var(--text-primary);
  width: 100%;
}

.tl-company {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: var(--accent-blue);
}

.tl-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.tl-list li {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  color: var(--text-secondary);
  padding-left: 16px;
  position: relative;
  line-height: 1.6;
}

.tl-list li::before {
  content: '▸';
  position: absolute;
  left: 0;
  color: var(--accent-green);
  font-size: 0.65rem;
  top: 3px;
}

.tl-desc {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  color: var(--text-secondary);
  line-height: 1.7;
}

@media (max-width: 640px) {
  .timeline-item { grid-template-columns: 80px 28px 1fr; }
  .tl-date { font-size: 0.62rem; }
}
</style>
