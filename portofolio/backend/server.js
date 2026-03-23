// ============================================
//  Server Express – Portfolio Ivan Coulibaly
// ============================================
require('dotenv').config()

const express    = require('express')
const cors       = require('cors')
const path       = require('path')
const contactRoute = require('./routes/contact')

const app  = express()
const PORT = process.env.PORT || 3000

// ── Middlewares ──
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type'],
}))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// ── Logging simple ──
app.use((req, _res, next) => {
  const ts = new Date().toISOString()
  console.log(`[${ts}] ${req.method} ${req.url}`)
  next()
})

// ── Routes API ──
app.use('/api/contact', contactRoute)

// ── Healthcheck ──
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'OK',
    message: 'Portfolio Ivan API – opérationnel',
    timestamp: new Date().toISOString(),
  })
})

// ── Serve frontend en production ──
if (process.env.NODE_ENV === 'production') {
  const distPath = path.join(__dirname, '../frontend/dist')
  app.use(express.static(distPath))
  app.get('*', (_req, res) => {
    res.sendFile(path.join(distPath, 'index.html'))
  })
}

// ── 404 handler ──
app.use((_req, res) => {
  res.status(404).json({ error: 'Route non trouvée' })
})

// ── Error handler ──
app.use((err, _req, res, _next) => {
  console.error('[ERROR]', err.message)
  res.status(500).json({ error: 'Erreur interne du serveur' })
})

// ── Start ──
app.listen(PORT, () => {
  console.log(`\n🚀 Serveur démarré sur http://localhost:${PORT}`)
  console.log(`📧 Email configuré : ${process.env.EMAIL_USER || '(non configuré)'}`)
  console.log(`🌐 CORS autorisé   : ${process.env.FRONTEND_URL || 'http://localhost:5173'}\n`)
})
