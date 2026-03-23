<template>
  <header id="accueil" class="hero">
    <div class="container hero-content">
      <h1>Yesserkougnouba Ivan COULIBALY</h1>
      <h2>Développeur Fullstack & Passionné de Marketing Digital</h2>
      <p>
        Je conçois des expériences web performantes qui allient technique
        pointue et stratégie utilisateur. De la base de données PostgreSQL à
        l'interface Vue.js, je transforme vos données en levier de croissance.
      </p>
      <a href="#projets" class="btn">Voir mes projets</a>
      <a href="#contact" class="btn btn-outline">Me contacter</a>
    </div>
  </header>
</template>

<style scoped>
.hero {
  height: 100vh;
  background:
    linear-gradient(135deg, rgba(44, 62, 80, 0.9), rgba(39, 174, 96, 0.8)),
    url("https://picsum.photos/seed/tech/1920/1080");
  background-size: cover;
  display: flex;
  align-items: center;
  text-align: center;
  color: #fff;
  padding-top: 70px;
}
.hero-content h1 {
  color: #fff;
  font-size: 3rem;
  margin-bottom: 10px;
}
.hero-content h2 {
  color: #ecf0f1;
  font-size: 1.5rem;
  font-weight: 400;
  margin-bottom: 20px;
}
.btn {
  display: inline-block;
  padding: 12px 30px;
  background: #27ae60;
  color: #fff;
  border-radius: 50px;
  font-weight: 600;
  text-decoration: none;
  border: 2px solid #27ae60;
  margin: 5px;
}
.btn-outline {
  background: transparent;
  border: 2px solid #fff;
}
</style>
