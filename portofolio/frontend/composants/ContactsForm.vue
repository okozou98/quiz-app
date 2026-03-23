<template>
  <section id="contact" class="contact-section">
    <div class="container">
      <h2 class="section-title" style="color: #fff">Démarrons un projet</h2>
      <div class="contact-container">
        <div class="contact-info">
          <!-- ... Info contact statique ... -->
          <h3>Informations</h3>
          <p>Abidjan, Côte d'Ivoire</p>
          <p>Ivan.coulibaly98@gmail.com</p>
        </div>
        <div class="contact-form">
          <form @submit.prevent="handleSubmit">
            <input
              v-model="form.name"
              type="text"
              placeholder="Nom"
              required
              class="form-control"
            />
            <input
              v-model="form.email"
              type="email"
              placeholder="Email"
              required
              class="form-control"
            />
            <select v-model="form.type" class="form-control">
              <option value="site-web">Site Web</option>
              <option value="app-web">App Web</option>
              <option value="design">Design</option>
            </select>
            <textarea
              v-model="form.message"
              placeholder="Détails..."
              required
              class="form-control"
            ></textarea>
            <button type="submit" class="btn" :disabled="isSending">
              {{ isSending ? "Envoi..." : "Envoyer" }}
            </button>
          </form>
          <p v-if="message" :class="messageType">{{ message }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { reactive, ref } from "vue";
import { usePortfolioStore } from "../store";

const portfolioStore = usePortfolioStore();
const form = reactive({ name: "", email: "", type: "site-web", message: "" });
const isSending = ref(false);
const message = ref("");
const messageType = ref("");

const handleSubmit = async () => {
  isSending.value = true;
  try {
    await portfolioStore.submitContactForm(form);
    message.value = "Message envoyé avec succès !";
    messageType.value = "success";
    // Reset form
    form.name = "";
    form.email = "";
    form.message = "";
  } catch (error) {
    message.value = "Erreur lors de l'envoi.";
    messageType.value = "error";
  } finally {
    isSending.value = false;
  }
};
</script>

<style scoped>
.contact-section {
  background: #2c3e50;
  color: #fff;
  padding: 80px 0;
}
.contact-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 50px;
}
.form-control {
  width: 100%;
  padding: 12px;
  margin-bottom: 15px;
  border: none;
  border-radius: 5px;
}
.btn {
  width: 100%;
  background: #27ae60;
  border: none;
  cursor: pointer;
}
.success {
  color: #2ecc71;
  margin-top: 10px;
}
.error {
  color: #e74c3c;
  margin-top: 10px;
}
</style>
