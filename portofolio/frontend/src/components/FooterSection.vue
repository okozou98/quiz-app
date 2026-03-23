<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-inner">
        <!-- Logo -->
        <a href="#hero" class="footer-logo" @click.prevent="scrollTop">
          <span class="logo-bracket">&lt;</span>
          <span>Ivan</span>
          <span class="logo-dot">.</span>
          <span style="color: var(--accent-green)">dev</span>
          <span class="logo-bracket">/&gt;</span>
        </a>

        <!-- Nav -->
        <nav class="footer-nav">
          <a v-for="link in footerLinks" :key="link.id"
            :href="`#${link.id}`"
            @click.prevent="scrollTo(link.id)"
          >{{ link.label }}</a>
        </nav>

        <!-- Socials -->
        <div class="footer-socials">
          <a href="https://linkedin.com/in/ivan-coulibaly" target="_blank" aria-label="LinkedIn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
              <rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>
            </svg>
          </a>
          <a href="mailto:Ivan.coulibaly98@gmail.com" aria-label="Email">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
              <polyline points="22,6 12,13 2,6"/>
            </svg>
          </a>
        </div>
      </div>

      <div class="footer-bottom">
        <p>
          <span style="color: var(--text-muted)">// </span>
          Conçu & développé par
          <span class="gradient-text" style="font-weight:600"> Ivan Coulibaly</span>
          &nbsp;·&nbsp; Vue.js 3 + Node.js
        </p>
        <p class="footer-copy">© {{ year }} – Tous droits réservés</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
const year = new Date().getFullYear()
const footerLinks = [
  { id: 'about',      label: 'about'      },
  { id: 'skills',     label: 'skills'     },
  { id: 'experience', label: 'experience' },
  { id: 'projects',   label: 'projects'   },
  { id: 'contact',    label: 'contact'    },
]
const scrollTo  = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
</script>

<style scoped>
.footer {
  border-top: 1px solid var(--border-color);
  padding: 48px 0 32px;
  background: var(--bg-surface);
}

.footer-inner {
  display: flex;
  align-items: center;
  gap: 32px;
  flex-wrap: wrap;
  margin-bottom: 36px;
}

.footer-logo {
  font-family: var(--font-mono);
  font-size: 1rem;
  font-weight: 700;
  text-decoration: none;
  color: var(--text-primary);
  white-space: nowrap;
}

.logo-bracket { color: var(--text-muted); }
.logo-dot     { color: var(--accent-green); }

.footer-nav {
  display: flex;
  gap: 4px;
  flex-wrap: wrap;
  margin-left: auto;
}

.footer-nav a {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--text-muted);
  text-decoration: none;
  padding: 4px 10px;
  border-radius: 4px;
  transition: var(--transition);
}

.footer-nav a:hover { color: var(--accent-green); background: rgba(0,255,136,0.06); }

.footer-socials {
  display: flex;
  gap: 10px;
}

.footer-socials a {
  width: 36px; height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--border-color);
  border-radius: 8px;
  color: var(--text-muted);
  text-decoration: none;
  transition: var(--transition);
}

.footer-socials a:hover {
  border-color: rgba(0,255,136,0.3);
  color: var(--accent-green);
}

.footer-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  padding-top: 24px;
  border-top: 1px solid var(--border-color);
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--text-secondary);
}

.footer-copy { color: var(--text-muted); }

@media (max-width: 600px) {
  .footer-inner { flex-direction: column; align-items: flex-start; }
  .footer-nav { margin-left: 0; }
}
</style>
