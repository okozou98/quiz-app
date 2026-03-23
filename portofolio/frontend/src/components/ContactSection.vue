<template>
  <section id="contact" class="section contact-section">
    <div class="glow-blob contact-blob"></div>
    <div class="container">
      <p class="section-label">contact</p>
      <h2 class="section-title">
        Travaillons<br />
        <span class="gradient-text">ensemble</span>
      </h2>

      <div class="contact-grid">
        <!-- Left: info -->
        <div class="contact-info">
          <p class="contact-intro">
            Je suis disponible pour des missions freelance, des stages ou toute opportunité
            de collaboration. N'hésitez pas à me contacter !
          </p>

          <div class="contact-links">
            <a v-for="link in contactLinks" :key="link.label"
              :href="link.href" :target="link.external ? '_blank' : undefined"
              class="contact-link-card"
            >
              <div class="link-icon" v-html="link.icon"></div>
              <div>
                <p class="link-label">{{ link.label }}</p>
                <p class="link-value">{{ link.value }}</p>
              </div>
              <svg class="arrow-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
              </svg>
            </a>
          </div>
        </div>

        <!-- Right: form -->
        <div class="contact-form-wrap card">
          <p class="form-title">// Envoyer un message</p>

          <form @submit.prevent="handleSubmit" class="contact-form">
            <div class="form-row">
              <div class="form-group">
                <label for="name">Nom complet</label>
                <input id="name" v-model="form.name" type="text" placeholder="Jean Dupont" required />
              </div>
              <div class="form-group">
                <label for="email">Email</label>
                <input id="email" v-model="form.email" type="email" placeholder="jean@example.com" required />
              </div>
            </div>

            <div class="form-group">
              <label for="subject">Sujet</label>
              <input id="subject" v-model="form.subject" type="text" placeholder="Mission freelance, collaboration..." required />
            </div>

            <div class="form-group">
              <label for="message">Message</label>
              <textarea id="message" v-model="form.message" rows="5" placeholder="Décrivez votre projet ou votre demande..." required></textarea>
            </div>

            <button type="submit" class="btn btn-primary submit-btn" :disabled="sending">
              <span v-if="!sending">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
                </svg>
                Envoyer le message
              </span>
              <span v-else>Envoi en cours...</span>
            </button>

            <!-- Feedback -->
            <div v-if="feedback" class="form-feedback" :class="feedbackType">
              {{ feedback }}
            </div>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, reactive } from 'vue'

const form = reactive({ name: '', email: '', subject: '', message: '' })
const sending = ref(false)
const feedback = ref('')
const feedbackType = ref('success')

const contactLinks = [
  {
    label: 'Email',
    value: 'Ivan.coulibaly98@gmail.com',
    href: 'mailto:Ivan.coulibaly98@gmail.com',
    icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`,
    external: false,
  },
  {
    label: 'Téléphone',
    value: '+225 07 02 55 47 54',
    href: 'tel:+2250702554754',
    icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.13 12.1 19.79 19.79 0 0 1 1.08 3.5 2 2 0 0 1 3.06 1.3h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21 16.92z"/></svg>`,
    external: false,
  },
  {
    label: 'LinkedIn',
    value: 'Ivan Coulibaly',
    href: 'https://linkedin.com/in/ivan-coulibaly',
    icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>`,
    external: true,
  },
  {
    label: 'Localisation',
    value: 'Abidjan, Côte d\'Ivoire',
    href: 'https://maps.google.com/?q=Abidjan,Cote+d\'Ivoire',
    icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
    external: true,
  },
]

const handleSubmit = async () => {
  sending.value = true
  feedback.value = ''
  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })
    if (res.ok) {
      feedback.value = '✓ Message envoyé ! Je vous répondrai dans les plus brefs délais.'
      feedbackType.value = 'success'
      Object.assign(form, { name: '', email: '', subject: '', message: '' })
    } else {
      throw new Error()
    }
  } catch {
    feedback.value = '✗ Erreur d\'envoi. Contactez-moi directement par email.'
    feedbackType.value = 'error'
  } finally {
    sending.value = false
  }
}
</script>

<style scoped>
.contact-section { overflow: hidden; }
.contact-blob {
  width: 500px; height: 500px;
  background: radial-gradient(circle, rgba(0,255,136,0.07) 0%, transparent 70%);
  top: 0; right: -200px;
}

.contact-grid {
  display: grid;
  grid-template-columns: 380px 1fr;
  gap: 50px;
  margin-top: 50px;
  align-items: start;
}

/* Info */
.contact-intro {
  font-family: var(--font-mono);
  font-size: 0.85rem;
  color: var(--text-secondary);
  line-height: 1.8;
  margin-bottom: 32px;
}

.contact-links {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.contact-link-card {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 16px 18px;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
  text-decoration: none;
  transition: var(--transition);
  position: relative;
}

.contact-link-card:hover {
  border-color: rgba(0,255,136,0.2);
  transform: translateX(4px);
}

.link-icon {
  color: var(--accent-green);
  flex-shrink: 0;
  width: 36px; height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0,255,136,0.08);
  border-radius: 8px;
}

.link-label {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  color: var(--text-muted);
  margin-bottom: 3px;
}

.link-value {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  color: var(--text-primary);
}

.arrow-icon {
  margin-left: auto;
  color: var(--text-muted);
  transition: var(--transition);
}

.contact-link-card:hover .arrow-icon { color: var(--accent-green); }

/* Form */
.form-title {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--text-muted);
  margin-bottom: 24px;
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

label {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--text-muted);
  letter-spacing: 0.05em;
}

input, textarea {
  font-family: var(--font-mono);
  font-size: 0.83rem;
  color: var(--text-primary);
  background: var(--bg-primary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
  padding: 11px 14px;
  outline: none;
  transition: var(--transition);
  resize: none;
}

input::placeholder,
textarea::placeholder { color: var(--text-muted); }

input:focus, textarea:focus {
  border-color: rgba(0,255,136,0.4);
  box-shadow: 0 0 0 3px rgba(0,255,136,0.06);
}

.submit-btn {
  align-self: flex-start;
  margin-top: 4px;
}

.submit-btn:disabled { opacity: 0.6; cursor: not-allowed; }

.form-feedback {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  padding: 12px 16px;
  border-radius: var(--radius-sm);
}

.form-feedback.success {
  background: rgba(0,255,136,0.08);
  border: 1px solid rgba(0,255,136,0.2);
  color: var(--accent-green);
}

.form-feedback.error {
  background: rgba(255,80,80,0.08);
  border: 1px solid rgba(255,80,80,0.2);
  color: #ff8080;
}

@media (max-width: 900px) {
  .contact-grid { grid-template-columns: 1fr; }
}

@media (max-width: 540px) {
  .form-row { grid-template-columns: 1fr; }
}
</style>
