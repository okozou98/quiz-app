<template>
  <section id="hero" class="hero-section">
    <!-- Background blobs -->
    <div class="glow-blob blob-1"></div>
    <div class="glow-blob blob-2"></div>

    <!-- Scan line effect -->
    <div class="scan-line"></div>

    <!-- Grid overlay -->
    <div class="grid-overlay"></div>

    <div class="container hero-content">
      <!-- Terminal header -->
      <div class="terminal-header" data-aos>
        <div class="terminal-dots">
          <span class="dot red"></span>
          <span class="dot yellow"></span>
          <span class="dot green"></span>
        </div>
        <span class="terminal-path">~/portfolio/ivan-coulibaly</span>
      </div>

      <!-- Main content -->
      <div class="hero-body">
        <p class="hero-greeting">
          <span class="prompt">$</span>
          <span class="cmd">whoami</span>
        </p>

        <h1 class="hero-name">
          Yesserkougnouba<br />
          <span class="gradient-text">Ivan Coulibaly</span>
        </h1>

        <div class="hero-role">
          <span class="role-prefix">// </span>
          <span class="typed-text">{{ displayText }}</span>
          <span class="cursor" :class="{ blink: showCursor }">|</span>
        </div>

        <p class="hero-description">
          Développeur junior passionné basé à <span class="highlight">Abidjan, Côte d'Ivoire</span>.<br />
          Je transforme des idées en applications web et mobiles — propre, efficace, et livré dans les délais.
        </p>

        <div class="hero-actions">
          <a href="#projects" class="btn btn-primary" @click.prevent="scrollTo('projects')">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
            </svg>
            Voir mes projets
          </a>
          <a href="#contact" class="btn btn-outline" @click.prevent="scrollTo('contact')">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
              <polyline points="22,6 12,13 2,6"/>
            </svg>
            Me contacter
          </a>
        </div>

        <!-- Stats -->
        <div class="hero-stats">
          <div class="stat" v-for="s in stats" :key="s.label">
            <span class="stat-value gradient-text">{{ s.value }}</span>
            <span class="stat-label">{{ s.label }}</span>
          </div>
        </div>
      </div>

      <!-- Scroll indicator -->
      <div class="scroll-indicator">
        <span>scroll</span>
        <div class="scroll-line"></div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const roles = [
  'Junior Developer',
  'IT Support & Helpdesk',
  'UI/UX Designer',
  'Étudiant en Licence SI',
]

const displayText = ref('')
const showCursor  = ref(true)
let roleIndex = 0
let charIndex  = 0
let deleting   = false

const stats = [
  { value: '2+',    label: 'ans d\'expérience' },
  { value: '5+',    label: 'langages maîtrisés' },
  { value: '100%',  label: 'passionné de code' },
]

function type() {
  const current = roles[roleIndex]
  if (!deleting) {
    displayText.value = current.slice(0, ++charIndex)
    if (charIndex === current.length) {
      deleting = true
      setTimeout(type, 1800)
      return
    }
  } else {
    displayText.value = current.slice(0, --charIndex)
    if (charIndex === 0) {
      deleting = false
      roleIndex = (roleIndex + 1) % roles.length
    }
  }
  setTimeout(type, deleting ? 50 : 90)
}

const scrollTo = (id) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

onMounted(() => {
  type()
  setInterval(() => { showCursor.value = !showCursor.value }, 530)
})
</script>

<style scoped>
.hero-section {
  min-height: 100vh;
  display: flex;
  align-items: center;
  position: relative;
  overflow: hidden;
  padding-top: 90px;
}

/* Blobs */
.blob-1 {
  width: 500px; height: 500px;
  background: radial-gradient(circle, rgba(0,255,136,0.12) 0%, transparent 70%);
  top: -100px; left: -150px;
}
.blob-2 {
  width: 400px; height: 400px;
  background: radial-gradient(circle, rgba(0,180,255,0.08) 0%, transparent 70%);
  bottom: 0; right: -100px;
}

/* Scan line */
.scan-line {
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 2px;
  background: linear-gradient(90deg, transparent, rgba(0,255,136,0.4), transparent);
  animation: scanLine 6s linear infinite;
  z-index: 1;
}

/* Grid */
.grid-overlay {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(0,255,136,0.025) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0,255,136,0.025) 1px, transparent 1px);
  background-size: 50px 50px;
  pointer-events: none;
}

/* Content */
.hero-content {
  position: relative;
  z-index: 2;
  padding-top: 20px;
  padding-bottom: 60px;
}

/* Terminal header */
.terminal-header {
  display: flex;
  align-items: center;
  gap: 12px;
  background: var(--bg-surface);
  border: 1px solid var(--border-color);
  border-radius: 8px 8px 0 0;
  padding: 10px 16px;
  width: fit-content;
  margin-bottom: 0;
  animation: fadeUp 0.6s ease both;
}

.terminal-dots { display: flex; gap: 6px; }
.dot { width: 11px; height: 11px; border-radius: 50%; }
.dot.red    { background: #ff5f57; }
.dot.yellow { background: #febc2e; }
.dot.green  { background: #28c840; }

.terminal-path {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--text-muted);
}

/* Body */
.hero-body {
  background: var(--bg-surface);
  border: 1px solid var(--border-color);
  border-top: none;
  border-radius: 0 8px 8px 8px;
  padding: 40px 44px 48px;
  position: relative;
}

.hero-greeting {
  font-family: var(--font-mono);
  font-size: 0.85rem;
  color: var(--text-secondary);
  margin-bottom: 20px;
  animation: fadeUp 0.6s 0.1s ease both;
  display: flex;
  gap: 8px;
}

.prompt { color: var(--accent-green); }
.cmd    { color: var(--text-primary); }

.hero-name {
  font-family: var(--font-display);
  font-size: clamp(2.4rem, 6vw, 4.2rem);
  font-weight: 800;
  line-height: 1.05;
  margin-bottom: 22px;
  animation: fadeUp 0.6s 0.2s ease both;
}

.hero-role {
  font-family: var(--font-mono);
  font-size: clamp(1rem, 2.5vw, 1.3rem);
  color: var(--text-secondary);
  margin-bottom: 24px;
  animation: fadeUp 0.6s 0.3s ease both;
  min-height: 2em;
}

.role-prefix { color: var(--text-muted); }
.cursor { color: var(--accent-green); transition: opacity 0.1s; }
.cursor.blink { opacity: 0; }

.hero-description {
  font-family: var(--font-mono);
  font-size: 0.88rem;
  color: var(--text-secondary);
  line-height: 1.8;
  max-width: 560px;
  margin-bottom: 36px;
  animation: fadeUp 0.6s 0.4s ease both;
}

.highlight {
  color: var(--accent-green);
  font-weight: 500;
}

.hero-actions {
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
  margin-bottom: 48px;
  animation: fadeUp 0.6s 0.5s ease both;
}

/* Stats */
.hero-stats {
  display: flex;
  gap: 40px;
  padding-top: 36px;
  border-top: 1px solid var(--border-color);
  animation: fadeUp 0.6s 0.6s ease both;
}

.stat {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.stat-value {
  font-family: var(--font-display);
  font-size: 1.8rem;
  font-weight: 800;
}

.stat-label {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--text-muted);
  letter-spacing: 0.05em;
}

/* Scroll indicator */
.scroll-indicator {
  position: absolute;
  bottom: -50px;
  left: 24px;
  display: flex;
  align-items: center;
  gap: 12px;
  font-family: var(--font-mono);
  font-size: 0.7rem;
  color: var(--text-muted);
  letter-spacing: 0.15em;
  animation: fadeUp 0.6s 0.8s ease both;
}

.scroll-line {
  width: 40px;
  height: 1px;
  background: var(--text-muted);
  position: relative;
  overflow: hidden;
}

.scroll-line::after {
  content: '';
  position: absolute;
  top: 0; left: -100%;
  width: 50%;
  height: 100%;
  background: var(--accent-green);
  animation: slideRight 2s linear infinite;
}

@keyframes slideRight {
  0%   { left: -50%; }
  100% { left: 150%; }
}

@media (max-width: 768px) {
  .hero-body { padding: 28px 22px 36px; }
  .hero-stats { gap: 24px; }
  .stat-value { font-size: 1.4rem; }
}
</style>
