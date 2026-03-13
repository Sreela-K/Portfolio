const express = require('express');
const path    = require('path');
const mongoose = require('mongoose');
const app     = express();
const PORT    = process.env.PORT || 3000;


// ── MongoDB Connection ────────────────────────────────────
const MONGO_URI = 'mongodb://localhost:27017/sreela_portfolio';

mongoose.connect(MONGO_URI)
  .then(() => console.log('✅  MongoDB connected'))
  .catch(err => console.error('❌  MongoDB error:', err));

// ── Contact Schema & Model ────────────────────────────────
const contactSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    trim: true
  },
  message: {
    type: String,
    required: true,
    trim: true
  },
  submittedAt: {
    type: Date,
    default: Date.now
  }
});
const Contact = mongoose.model('Contact', contactSchema);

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

app.post('/contact', async (req, res) => {
  try {
    const {
      name,
      email,
      message
    } = req.body;

    const newContact = new Contact({
      name,
      email,
      message
    });
    await newContact.save();

    console.log('📩 Saved:', name, '|', email);

    res.render('index', {
      title: 'Sreela K | Data Analyst & Web Developer',
      message: `Thanks ${name}! Your message has been received.`
    });

  } catch (err) {
    console.error('Save error:', err);
    res.render('index', {
      title: 'Sreela K | Data Analyst & Web Developer',
      message: 'Something went wrong. Please try again.'
    });
  }
});

// ── GET /contacts → returns all submissions as JSON ───────
app.get('/contacts', async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ submittedAt: -1 });
    res.json(contacts);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch contacts' });
  }
});

// ── Start ─────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n✅  Portfolio running at → http://localhost:${PORT}\n`);
  console.log(`📋  Contacts  → http://localhost:${PORT}/contacts\n`);
});
