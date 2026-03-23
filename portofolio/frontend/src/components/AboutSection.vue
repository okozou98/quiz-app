<template>
  <section id="about" class="section about-section">
    <div class="glow-blob about-blob"></div>
    <div class="container">
      <p class="section-label">about me</p>
      <div class="about-grid">
        <!-- Left: Text -->
        <div class="about-text">
          <h2 class="section-title">
            Passionné par le<br />
            <span class="gradient-text">code & les solutions</span>
          </h2>

          <div class="about-paragraphs">
            <p>
              Je suis <strong>Yesserkougnouba Ivan Coulibaly</strong>, développeur junior et
              étudiant en <strong>Licence Développement d'Application et Systèmes d'Information</strong>
              à l'ESATIC d'Abidjan. Mon parcours allie formation technique rigoureuse et
              expériences terrain concrètes.
            </p>
            <p>
              Autodidacte et curieux, j'explore constamment de nouveaux langages et frameworks.
              Ma méthode de travail repose sur une approche analytique, le respect des délais et
              une collaboration efficace en environnement Agile.
            </p>
            <p>
              En dehors du code, j'ai participé au projet <strong class="accent">CLEAN COOKING</strong>
              d'AVSI Côte d'Ivoire — une expérience qui a renforcé ma capacité à collecter des
              données terrain et à communiquer avec des communautés.
            </p>
          </div>

          <div class="about-tags">
            <span class="tag" v-for="t in tags" :key="t">{{ t }}</span>
          </div>

          <div class="about-contact-row">
            <a href="mailto:Ivan.coulibaly98@gmail.com" class="contact-item">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
              Ivan.coulibaly98@gmail.com
            </a>
            <a href="tel:+2250702554754" class="contact-item">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
              07 02 55 47 54
            </a>
          </div>
        </div>

        <!-- Right: Info card -->
        <div class="about-aside">
          <!-- Status badge -->
          <div class="status-card card">
            <div class="status-dot"></div>
            <div>
              <p class="status-title">Disponible pour freelance</p>
              <p class="status-sub">Ouvert aux missions et opportunités</p>
            </div>
          </div>

          <!-- Info list -->
          <div class="info-list card">
            <div class="info-item" v-for="info in infos" :key="info.key">
              <span class="info-key">{{ info.key }}</span>
              <span class="info-sep">::</span>
              <span class="info-val">{{ info.val }}</span>
            </div>
          </div>

          <!-- Languages -->
          <div class="lang-card card">
            <p class="card-title">// langues</p>
            <div class="lang-row" v-for="l in langs" :key="l.name">
              <span class="lang-name">{{ l.name }}</span>
              <div class="lang-bar">
                <div class="lang-fill" :style="{ width: l.pct + '%', background: l.color }"></div>
              </div>
              <span class="lang-level">{{ l.level }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const tags = [
  'Auto-formation', 'Agile / Scrum', 'Analytique',
  'Respect des délais', 'Full-Stack', 'Impact environnemental'
]

const infos = [
  { key: 'localisation', val: 'Abidjan, Côte d\'Ivoire' },
  { key: 'statut',       val: 'Étudiant + Freelance' },
  { key: 'formation',    val: 'Licence SI – ESATIC' },
  { key: 'spécialité',   val: 'Dev Application / UI-UX' },
]

const langs = [
  { name: 'Français',  pct: 98, level: 'Courant',   color: 'var(--accent-green)' },
  { name: 'Anglais',   pct: 55, level: 'Académique', color: 'var(--accent-blue)'  },
]
</script>

<style scoped>
.about-section { overflow: hidden; }

.about-blob {
  width: 600px; height: 600px;
  background: radial-gradient(circle, rgba(168,85,247,0.06) 0%, transparent 70%);
  top: -200px; right: -200px;
}

.about-grid {
  display: grid;
  grid-template-columns: 1fr 360px;
  gap: 60px;
  align-items: start;
  margin-top: 40px;
}

/* Text */
.about-paragraphs {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 28px;
}

.about-paragraphs p {
  font-family: var(--font-mono);
  font-size: 0.86rem;
  color: var(--text-secondary);
  line-height: 1.85;
}

.about-paragraphs strong { color: var(--text-primary); }
.accent { color: var(--accent-green); }

.about-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 28px;
}

.about-contact-row {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.contact-item {
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: var(--font-mono);
  font-size: 0.8rem;
  color: var(--text-secondary);
  text-decoration: none;
  transition: var(--transition);
}

.contact-item:hover { color: var(--accent-green); }
.contact-item svg   { color: var(--accent-green); flex-shrink: 0; }

/* Aside */
.about-aside {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.status-card {
  display: flex;
  align-items: center;
  gap: 14px;
}

.status-dot {
  width: 10px; height: 10px;
  background: var(--accent-green);
  border-radius: 50%;
  flex-shrink: 0;
  animation: pulse-glow 2s ease infinite;
}

.status-title {
  font-family: var(--font-display);
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 2px;
}

.status-sub {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--text-muted);
}

/* Info list */
.info-item {
  display: grid;
  grid-template-columns: 110px auto 1fr;
  gap: 8px;
  align-items: center;
  padding: 8px 0;
  border-bottom: 1px solid var(--border-color);
  font-family: var(--font-mono);
  font-size: 0.75rem;
}

.info-item:last-child { border-bottom: none; }
.info-key { color: var(--text-muted); }
.info-sep { color: var(--accent-green); font-weight: 700; }
.info-val { color: var(--text-primary); }

/* Lang card */
.card-title {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--text-muted);
  margin-bottom: 16px;
}

.lang-row {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 12px;
}

.lang-name  { font-family: var(--font-mono); font-size: 0.78rem; color: var(--text-secondary); width: 70px; }
.lang-level { font-family: var(--font-mono); font-size: 0.7rem; color: var(--text-muted); width: 80px; text-align: right; }

.lang-bar {
  flex: 1;
  height: 4px;
  background: rgba(255,255,255,0.06);
  border-radius: 4px;
  overflow: hidden;
}

.lang-fill {
  height: 100%;
  border-radius: 4px;
  transition: width 1.5s cubic-bezier(0.4, 0, 0.2, 1);
}

@media (max-width: 900px) {
  .about-grid { grid-template-columns: 1fr; gap: 40px; }
}
</style>
