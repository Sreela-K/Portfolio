# Sreela K — Portfolio (GridzFolio Style)
Single-page scroll · Node.js + Express + EJS

---

## 🚀 Setup in 3 steps

```bash
# Step 1: Initialize project
npm init -y

# Step 2: Install dependencies
npm install express ejs

# Step 3: Run server
node server.js
```

Open browser → **http://localhost:3000**

For auto-restart on file save:
```bash
npm install --save-dev nodemon
npx nodemon server.js
```

---

## 📁 Folder Structure

```
portfolio/
├── server.js               ← Express server
├── package.json            ← Project config
├── public/
│   ├── css/
│   │   └── style.css       ← All styles
│   ├── js/
│   │   └── main.js         ← Scroll + nav + form
│   └── images/             ← Put profile.jpg here
└── views/
    ├── index.ejs           ← Single page template
    └── partials/
        ├── header.ejs      ← <head> + fonts + CSS
        ├── navbar.ejs      ← Sticky navigation
        └── footer.ejs      ← Footer + JS
```

---

## 🖼️ Add Your Profile Photo

1. Copy your photo to `public/images/profile.jpg`
2. Open `views/index.ejs`
3. Find the `.hero-photo` div and replace:
   ```html
   <i class="fas fa-user"></i>
   ```
   with:
   ```html
   <img src="/images/profile.jpg" alt="Sreela K" />
   ```

---

## 🎯 Section Anchors

| Link       | Section          |
|------------|------------------|
| `#home`    | Hero             |
| `#journey` | My Journey (bio) |
| `#skills`  | Skill Set        |
| `#projects`| Work History     |
| `#contact` | Contact Form     |

---

## ⚙️ How It Works

**EJS + Express:**
```js
app.set('view engine', 'ejs');      // tells Express to use EJS
app.get('/', (req, res) => {
  res.render('index', { ... });     // renders views/index.ejs
});
```

**Static files:**
```js
app.use(express.static('public')); // serves CSS/JS/images from /public
```

**EJS partials:**
```ejs
<%- include('partials/header') %>  <!-- inserts header.ejs -->
<%- include('partials/navbar') %>  <!-- inserts navbar.ejs -->
<%- include('partials/footer') %>  <!-- inserts footer.ejs -->
```
