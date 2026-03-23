<template>
  <section id="experience">
    <div class="container">
      <h2 class="section-title">Parcours Professionnel</h2>
      <div class="timeline">
        <div
          class="timeline-item"
          v-for="(job, index) in experiences"
          :key="index"
        >
          <div class="timeline-content">
            <span class="date">{{ job.date }}</span>
            <h3>{{ job.title }}</h3>
            <h4>{{ job.company }}</h4>
            <ul>
              <li v-for="task in job.tasks">{{ task }}</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const experiences = [
  {
    date: "Mai. 2024 – Sept. 2025",
    title: "Agent communautaire – projet CLEAN COOKING",
    company: "AVSI-COTE D’IVOIRE",
    tasks: [
      "Sensibilisation réduisant de 15 % les émissions.",
      "Collecte et suivi des données environnementales.",
      "Formation des bénéficiaires.",
    ],
  },
  {
    date: "Oct. 2023 - Mars. 2024",
    title: "Développeur Junior",
    company: "EISIEM – Abidjan",
    tasks: [
      "Conception SI (Méthodologie MERISE).",
      "Conception interface logiciel et BDD.",
      "Développement frontend.",
    ],
  },
];
</script>

<style scoped>
.section-title {
  text-align: center;
  font-size: 2.2rem;
  margin-bottom: 50px;
  color: #2c3e50;
  position: relative;
}
.section-title::after {
  content: "";
  display: block;
  width: 60px;
  height: 4px;
  background: #27ae60;
  margin: 10px auto 0;
  border-radius: 2px;
}
/* Timeline CSS simplifié */
.timeline {
  position: relative;
  max-width: 800px;
  margin: 0 auto;
  padding: 20px 0;
}
.timeline::after {
  content: "";
  position: absolute;
  width: 4px;
  background-color: #ddd;
  top: 0;
  bottom: 0;
  left: 20px;
}
.timeline-item {
  padding: 10px 40px;
  position: relative;
}
.timeline-content {
  padding: 20px;
  background-color: white;
  border-radius: 6px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  margin-left: 10px;
}
.date {
  color: #27ae60;
  font-weight: bold;
  font-size: 0.9rem;
}
</style>
