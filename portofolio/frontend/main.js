import { createApp } from "vue";
import { createPinia } from "pinia";
import App from "./App.vue";
import router from "./router";
import "./style.css"; // Assurez-vous de créer ce fichier pour le CSS global

const app = createApp(App);

app.use(createPinia());
app.use(router);

app.mount("#app");
