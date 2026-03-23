// ============================================
//  Route POST /api/contact
//  Envoi d'email avec Nodemailer
// ============================================
const express    = require('express')
const nodemailer = require('nodemailer')
const router     = express.Router()

// ── Validation simple ──
const validate = ({ name, email, subject, message }) => {
  const errors = []
  if (!name    || name.trim().length    < 2)   errors.push('Nom invalide (min. 2 caractères)')
  if (!email   || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push('Email invalide')
  if (!subject || subject.trim().length < 3)   errors.push('Sujet invalide (min. 3 caractères)')
  if (!message || message.trim().length < 10)  errors.push('Message trop court (min. 10 caractères)')
  return errors
}

// ── Créer le transporteur Nodemailer ──
const createTransporter = () => {
  // Gmail (recommandé – utiliser un App Password)
  if (process.env.EMAIL_SERVICE === 'gmail') {
    return nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS, // App Password Gmail
      },
    })
  }

  // SMTP générique (ex: Mailtrap pour les tests)
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST   || 'smtp.mailtrap.io',
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: false,
    auth: {
      user: process.env.SMTP_USER || process.env.EMAIL_USER,
      pass: process.env.SMTP_PASS || process.env.EMAIL_PASS,
    },
  })
}

// ── Template HTML de l'email reçu ──
const buildEmailHTML = ({ name, email, subject, message }) => `
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <style>
    body      { font-family: 'Courier New', monospace; background: #070710; color: #eeeef5; margin: 0; padding: 0; }
    .wrapper  { max-width: 600px; margin: 0 auto; padding: 32px 24px; }
    .header   { border-bottom: 2px solid #00ff88; padding-bottom: 20px; margin-bottom: 28px; }
    .logo     { font-size: 1.2rem; font-weight: 700; color: #00ff88; }
    .badge    { display: inline-block; background: rgba(0,255,136,0.12); color: #00ff88;
                border: 1px solid rgba(0,255,136,0.3); border-radius: 4px;
                padding: 2px 10px; font-size: 0.7rem; margin-left: 12px; }
    .field    { margin-bottom: 20px; }
    .label    { font-size: 0.68rem; color: #50506a; letter-spacing: 0.1em; text-transform: uppercase; margin-bottom: 6px; }
    .value    { background: #0e0e1a; border: 1px solid rgba(255,255,255,0.07);
                border-radius: 6px; padding: 12px 16px; font-size: 0.85rem; color: #eeeef5; }
    .message-box { white-space: pre-wrap; line-height: 1.7; }
    .footer   { margin-top: 36px; padding-top: 20px; border-top: 1px solid rgba(255,255,255,0.07);
                font-size: 0.7rem; color: #50506a; text-align: center; }
  </style>
</head>
<body>
  <div class="wrapper">
    <div class="header">
      <span class="logo">&lt;Ivan.dev/&gt;</span>
      <span class="badge">Nouveau message</span>
    </div>

    <div class="field">
      <div class="label">// expéditeur</div>
      <div class="value">${name} &lt;${email}&gt;</div>
    </div>

    <div class="field">
      <div class="label">// sujet</div>
      <div class="value">${subject}</div>
    </div>

    <div class="field">
      <div class="label">// message</div>
      <div class="value message-box">${message.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</div>
    </div>

    <div class="footer">
      Message reçu depuis portfolio-ivan &nbsp;·&nbsp; ${new Date().toLocaleString('fr-FR')}
    </div>
  </div>
</body>
</html>
`

// ── Template HTML de l'email de confirmation ──
const buildConfirmHTML = ({ name }) => `
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <style>
    body      { font-family: 'Courier New', monospace; background: #070710; color: #eeeef5; margin: 0; padding: 0; }
    .wrapper  { max-width: 600px; margin: 0 auto; padding: 40px 24px; }
    .logo     { font-size: 1.3rem; font-weight: 700; color: #00ff88; margin-bottom: 32px; }
    h1        { font-size: 1.4rem; font-weight: 800; margin-bottom: 16px; color: #eeeef5; }
    p         { font-size: 0.85rem; color: #9090b0; line-height: 1.8; margin-bottom: 12px; }
    .highlight{ color: #00ff88; }
    .cta      { display: inline-block; margin-top: 24px; padding: 12px 24px;
                background: #00ff88; color: #070710; border-radius: 6px;
                text-decoration: none; font-weight: 700; font-size: 0.82rem; }
    .footer   { margin-top: 48px; padding-top: 20px;
                border-top: 1px solid rgba(255,255,255,0.07);
                font-size: 0.68rem; color: #50506a; }
  </style>
</head>
<body>
  <div class="wrapper">
    <div class="logo">&lt;Ivan.dev/&gt;</div>
    <h1>Merci <span class="highlight">${name}</span> ! ✓</h1>
    <p>J'ai bien reçu votre message et je vous répondrai dans les <strong>24 à 48 heures</strong>.</p>
    <p>En attendant, n'hésitez pas à consulter mes projets ou me contacter directement.</p>
    <a href="mailto:Ivan.coulibaly98@gmail.com" class="cta">Ivan.coulibaly98@gmail.com</a>
    <div class="footer">
      Yesserkougnouba Ivan Coulibaly &nbsp;·&nbsp; Abidjan, Côte d'Ivoire<br />
      07 02 55 47 54
    </div>
  </div>
</body>
</html>
`

// ── POST /api/contact ──
router.post('/', async (req, res) => {
  const { name, email, subject, message } = req.body

  // Validation
  const errors = validate({ name, email, subject, message })
  if (errors.length) {
    return res.status(422).json({ success: false, errors })
  }

  // Si l'email n'est pas configuré → mode démo (log console)
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.log('\n📬 [MODE DÉMO – email non configuré]')
    console.log('  De     :', name, `<${email}>`)
    console.log('  Sujet  :', subject)
    console.log('  Message:', message)
    console.log('  → Configurez EMAIL_USER et EMAIL_PASS dans .env pour activer l\'envoi réel.\n')
    return res.json({
      success: true,
      message: 'Message reçu (mode démo – configurez .env pour l\'envoi réel)',
    })
  }

  try {
    const transporter = createTransporter()
    await transporter.verify()

    // Email vers Ivan
    await transporter.sendMail({
      from    : `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
      to      : process.env.EMAIL_TO || process.env.EMAIL_USER,
      replyTo : email,
      subject : `[Portfolio] ${subject}`,
      html    : buildEmailHTML({ name, email, subject, message }),
    })

    // Email de confirmation vers l'expéditeur
    await transporter.sendMail({
      from    : `"Ivan Coulibaly" <${process.env.EMAIL_USER}>`,
      to      : email,
      subject : `Message reçu – Ivan Coulibaly Portfolio`,
      html    : buildConfirmHTML({ name }),
    })

    console.log(`✓ Email envoyé de ${name} <${email}>`)
    res.json({ success: true, message: 'Message envoyé avec succès !' })

  } catch (err) {
    console.error('[contact] Erreur Nodemailer :', err.message)
    res.status(500).json({
      success: false,
      error: 'Impossible d\'envoyer l\'email. Réessayez plus tard.',
    })
  }
})

module.exports = router
