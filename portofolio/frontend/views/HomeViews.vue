<template>
  <main>
    <NavBar />
    <HeroSection />
    <AboutSection />
    <!-- Supposé existant ou créé similairement -->
    <SkillsSection />
    <!-- Supposé existant -->
    <ExperienceSection />
    <ProjectsSection />
    <ContactForm />
    <footer
      style="
        background: #1a252f;
        color: #bdc3c7;
        text-align: center;
        padding: 20px;
      "
    >
      &copy; 2024 Ivan Coulibaly
    </footer>
  </main>
</template>

<script setup>
import NavBar from "../components/NavBar.vue";
import HeroSection from "../components/HeroSection.vue";
import ExperienceSection from "../components/ExperienceSection.vue";
import ProjectsSection from "../components/ProjectsSection.vue";
import ContactForm from "../components/ContactForm.vue";
// Importer SkillsSection et AboutSection de la même manière si créés
</script>
