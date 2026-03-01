const express = require('express');
const path    = require('path');
const app     = express();
const PORT    = process.env.PORT || 3000;

// ── View Engine ──────────────────────────────────────────
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// ── Static Files ─────────────────────────────────────────
app.use(express.static(path.join(__dirname, 'public')));

// ── Body Parser ───────────────────────────────────────────
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// ── Home Route (single page) ──────────────────────────────
app.get('/', (req, res) => {
  res.render('index', {
    title: 'Sreela K | Data Analyst & Web Developer',
    message: null
  });
});

// ── Contact Form POST ─────────────────────────────────────
app.post('/contact', (req, res) => {
  const { name, email, message } = req.body;
  console.log('📩 New contact from:', name, '|', email);
  res.render('index', {
    title: 'Sreela K | Data Analyst & Web Developer',
    message: `Thanks ${name}! Your message has been received. I'll get back to you soon.`
  });
});

// ── Start ─────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n✅  Portfolio running at → http://localhost:${PORT}\n`);
});
