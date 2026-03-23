<template>
  <section id="projets" style="background-color: #fff">
    <div class="container">
      <h2 class="section-title">Projets Notables</h2>
      <div v-if="portfolioStore.isLoading">Chargement...</div>
      <div v-else class="projects-grid">
        <div
          class="project-card"
          v-for="project in portfolioStore.projects"
          :key="project.id"
        >
          <div class="project-img">
            <img :src="project.image_url" :alt="project.title" />
          </div>
          <div class="project-info">
            <h3>{{ project.title }}</h3>
            <p>{{ project.description }}</p>
            <div class="tech-stack">
              <span v-for="tech in project.tech_stack" :key="tech">
                <i class="fas fa-code"></i> {{ tech }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { usePortfolioStore } from "../store";
import { onMounted } from "vue";

const portfolioStore = usePortfolioStore();

onMounted(() => {
  portfolioStore.fetchProjects();
});
</script>

<style scoped>
.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
}
.project-card {
  background: #fff;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  border: 1px solid #eee;
}
.project-img {
  height: 200px;
  overflow: hidden;
}
.project-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.project-info {
  padding: 20px;
}
.tech-stack {
  margin-top: 15px;
  display: flex;
  gap: 10px;
  font-size: 0.8rem;
  color: #666;
  flex-wrap: wrap;
}
</style>
