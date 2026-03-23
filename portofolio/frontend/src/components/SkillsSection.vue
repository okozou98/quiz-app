<template>
  <section id="skills" class="section skills-section">
    <div class="container">
      <p class="section-label">compétences</p>
      <h2 class="section-title">Ma <span class="gradient-text">boîte à outils</span></h2>
      <p class="section-sub">Technologies et compétences que j'utilise au quotidien.</p>

      <div class="skills-grid">
        <!-- Skill categories -->
        <div class="skill-category card" v-for="cat in skillCategories" :key="cat.name">
          <div class="cat-header">
            <span class="cat-icon">{{ cat.icon }}</span>
            <h3 class="cat-title">{{ cat.name }}</h3>
          </div>
          <div class="skill-bars">
            <div class="skill-bar-item" v-for="skill in cat.skills" :key="skill.name">
              <div class="skill-meta">
                <span class="skill-name">{{ skill.name }}</span>
                <span class="skill-pct">{{ skill.level }}%</span>
              </div>
              <div class="bar-track">
                <div
                  class="bar-fill"
                  :style="{ width: animated ? skill.level + '%' : '0%', background: cat.color }"
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Soft skills -->
      <div class="soft-skills">
        <p class="section-label" style="margin-top: 0">soft skills</p>
        <div class="soft-grid">
          <div class="soft-card" v-for="s in softSkills" :key="s.label">
            <span class="soft-icon">{{ s.icon }}</span>
            <span class="soft-label">{{ s.label }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const animated = ref(false)

const skillCategories = [
  {
    name: 'Langages',
    icon: '⌨️',
    color: 'linear-gradient(90deg, var(--accent-green), #00e0a0)',
    skills: [
      { name: 'JavaScript', level: 78 },
      { name: 'PHP',        level: 65 },
      { name: 'Python',     level: 60 },
      { name: 'HTML / CSS', level: 85 },
      { name: 'Dart',       level: 50 },
    ]
  },
  {
    name: 'Bases de données',
    icon: '🗄️',
    color: 'linear-gradient(90deg, var(--accent-blue), #0070cc)',
    skills: [
      { name: 'SQL',        level: 72 },
      { name: 'PostgreSQL', level: 65 },
      { name: 'SQLite',     level: 70 },
    ]
  },
  {
    name: 'Méthodes & Outils',
    icon: '🛠️',
    color: 'linear-gradient(90deg, var(--accent-purple), #7c3aed)',
    skills: [
      { name: 'MERISE',     level: 75 },
      { name: 'Agile/Scrum',level: 68 },
      { name: 'UI/UX Design',level: 62 },
      { name: 'Git',        level: 65 },
    ]
  },
]

const softSkills = [
  { icon: '🔍', label: 'Approche analytique' },
  { icon: '⏰', label: 'Respect des délais' },
  { icon: '🤝', label: 'Collaboration Agile' },
  { icon: '📚', label: 'Auto-formation' },
  { icon: '💡', label: 'Curiosité technique' },
  { icon: '🌱', label: 'Impact environnemental' },
]

onMounted(() => {
  const observer = new IntersectionObserver(
    ([entry]) => { if (entry.isIntersecting) animated.value = true },
    { threshold: 0.2 }
  )
  const el = document.getElementById('skills')
  if (el) observer.observe(el)
})
</script>

<style scoped>
.section-sub {
  font-family: var(--font-mono);
  font-size: 0.85rem;
  color: var(--text-muted);
  margin-bottom: 50px;
  margin-top: 8px;
}

.skills-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
  gap: 20px;
  margin-bottom: 50px;
}

.cat-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 24px;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--border-color);
}

.cat-icon  { font-size: 1.2rem; }
.cat-title {
  font-family: var(--font-display);
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--text-primary);
}

.skill-bars { display: flex; flex-direction: column; gap: 16px; }

.skill-meta {
  display: flex;
  justify-content: space-between;
  margin-bottom: 6px;
}

.skill-name {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: var(--text-secondary);
}

.skill-pct {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  color: var(--text-muted);
}

.bar-track {
  height: 5px;
  background: rgba(255,255,255,0.06);
  border-radius: 4px;
  overflow: hidden;
}

.bar-fill {
  height: 100%;
  border-radius: 4px;
  transition: width 1.4s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Soft skills */
.soft-skills { margin-top: 10px; }

.soft-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 12px;
  margin-top: 20px;
}

.soft-card {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 18px;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: var(--text-secondary);
  transition: var(--transition);
}

.soft-card:hover {
  border-color: rgba(0,255,136,0.2);
  color: var(--text-primary);
  transform: translateY(-2px);
}

.soft-icon { font-size: 1rem; }
</style>
