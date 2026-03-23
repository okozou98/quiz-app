<template>
  <nav class="navbar" :class="{ scrolled: isScrolled, 'menu-open': menuOpen }">
    <div class="nav-inner">
      <!-- Logo -->
      <a href="#hero" class="nav-logo" @click.prevent="scrollTo('hero')">
        <span class="logo-bracket">&lt;</span>
        <span class="logo-name">Ivan</span>
        <span class="logo-dot">.</span>
        <span class="logo-dev">dev</span>
        <span class="logo-bracket">/&gt;</span>
      </a>

      <!-- Desktop links -->
      <ul class="nav-links">
        <li v-for="link in navLinks" :key="link.id">
          <a
            :href="`#${link.id}`"
            class="nav-link"
            :class="{ active: activeSection === link.id }"
            @click.prevent="scrollTo(link.id)"
          >
            <span class="link-index">{{ link.index }}</span>
            {{ link.label }}
          </a>
        </li>
      </ul>

      <!-- CTA -->
      <a href="mailto:Ivan.coulibaly98@gmail.com" class="btn btn-primary nav-cta">
        <span>_contact</span>
      </a>

      <!-- Burger -->
      <button class="burger" @click="menuOpen = !menuOpen" aria-label="Menu">
        <span></span><span></span><span></span>
      </button>
    </div>

    <!-- Mobile menu -->
    <div class="mobile-menu" :class="{ open: menuOpen }">
      <ul>
        <li v-for="link in navLinks" :key="link.id">
          <a
            :href="`#${link.id}`"
            @click.prevent="scrollTo(link.id); menuOpen = false"
            :class="{ active: activeSection === link.id }"
          >
            <span class="link-index">{{ link.index }}</span>{{ link.label }}
          </a>
        </li>
      </ul>
    </div>
  </nav>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const props = defineProps({ activeSection: String })

const isScrolled = ref(false)
const menuOpen = ref(false)

const navLinks = [
  { id: 'about',      label: 'about',      index: '01.' },
  { id: 'skills',     label: 'skills',     index: '02.' },
  { id: 'experience', label: 'experience', index: '03.' },
  { id: 'projects',   label: 'projects',   index: '04.' },
  { id: 'contact',    label: 'contact',    index: '05.' },
]

const scrollTo = (id) => {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

const onScroll = () => { isScrolled.value = window.scrollY > 40 }
onMounted(() => window.addEventListener('scroll', onScroll))
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<style scoped>
.navbar {
  position: fixed;
  top: 0; left: 0; right: 0;
  z-index: 100;
  transition: all 0.3s ease;
  padding: 20px 0;
}

.navbar.scrolled {
  background: rgba(7, 7, 16, 0.85);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid var(--border-color);
  padding: 14px 0;
}

.nav-inner {
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 24px;
  display: flex;
  align-items: center;
  gap: 40px;
}

/* Logo */
.nav-logo {
  font-family: var(--font-mono);
  font-size: 1.1rem;
  font-weight: 700;
  text-decoration: none;
  white-space: nowrap;
}

.logo-bracket { color: var(--text-muted); }
.logo-name    { color: var(--text-primary); }
.logo-dot     { color: var(--accent-green); }
.logo-dev     { color: var(--accent-green); }

/* Nav links */
.nav-links {
  display: flex;
  gap: 6px;
  list-style: none;
  margin-left: auto;
}

.nav-link {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: var(--text-secondary);
  text-decoration: none;
  padding: 6px 12px;
  border-radius: 4px;
  transition: var(--transition);
  display: flex;
  align-items: center;
  gap: 4px;
}

.nav-link:hover {
  color: var(--text-primary);
  background: rgba(255,255,255,0.05);
}

.nav-link.active {
  color: var(--accent-green);
}

.link-index {
  color: var(--accent-green);
  font-size: 0.7rem;
  opacity: 0.7;
}

/* CTA */
.nav-cta {
  font-size: 0.78rem;
  padding: 8px 18px;
  white-space: nowrap;
}

/* Burger */
.burger {
  display: none;
  flex-direction: column;
  gap: 5px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  margin-left: auto;
}

.burger span {
  display: block;
  width: 22px;
  height: 2px;
  background: var(--text-primary);
  transition: var(--transition);
}

.menu-open .burger span:nth-child(1) { transform: rotate(45deg) translate(5px, 5px); }
.menu-open .burger span:nth-child(2) { opacity: 0; }
.menu-open .burger span:nth-child(3) { transform: rotate(-45deg) translate(5px, -5px); }

/* Mobile menu */
.mobile-menu {
  display: none;
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.4s ease;
  background: rgba(7, 7, 16, 0.97);
  border-top: 1px solid var(--border-color);
}

.mobile-menu.open { max-height: 400px; }

.mobile-menu ul { list-style: none; padding: 16px 24px 24px; }

.mobile-menu a {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 0;
  font-family: var(--font-mono);
  font-size: 0.9rem;
  color: var(--text-secondary);
  text-decoration: none;
  border-bottom: 1px solid var(--border-color);
  transition: var(--transition);
}

.mobile-menu a:hover,
.mobile-menu a.active { color: var(--accent-green); }

@media (max-width: 768px) {
  .nav-links, .nav-cta { display: none; }
  .burger { display: flex; }
  .mobile-menu { display: block; }
}
</style>
