import { defineStore } from "pinia";
import axios from "axios";

const API_URL = "http://localhost:3000/api";

export const usePortfolioStore = defineStore("portfolio", {
  state: () => ({
    projects: [],
    isLoading: false,
    error: null,
  }),
  actions: {
    async fetchProjects() {
      this.isLoading = true;
      try {
        const response = await axios.get(`${API_URL}/projects`);
        this.projects = response.data;
      } catch (error) {
        this.error = "Impossible de charger les projets";
        console.error(error);
      } finally {
        this.isLoading = false;
      }
    },
    async submitContactForm(formData) {
      try {
        const response = await axios.post(`${API_URL}/contact`, formData);
        return response.data;
      } catch (error) {
        throw new Error("Erreur lors de l'envoi du formulaire");
      }
    },
  },
});
