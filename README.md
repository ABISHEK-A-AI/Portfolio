# Abishek A — Portfolio Website

> Data Analyst | AI & Data Science Graduate  
> Built with React 18, Tailwind CSS, and EmailJS

---

## 🚀 Live Demo

- **GitHub Pages:** https://ABISHEK-A-AI.github.io/portfolio
- **Vercel:** https://abishek-portfolio.vercel.app *(after deployment)*

---

## 📦 Project Structure

```
portfolio/
├── public/
│   ├── index.html               # HTML template (SEO meta tags)
│   └── Abishek_A_Resume.pdf     # ← Place your resume PDF here
├── src/
│   ├── App.jsx                  # Main app — ALL sections + EmailJS contact form
│   ├── index.js                 # Entry point
│   └── index.css                # Tailwind + custom animations
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

---

## ⚡ Local Development

```bash
# 1. Install dependencies
npm install

# 2. Configure EmailJS (see EMAILJS SETUP section below)

# 3. Start dev server
npm start
# Opens at http://localhost:3000
```

---

## 📧 EMAILJS SETUP — Step by Step

EmailJS lets your contact form send real emails from the browser, no backend needed.
Free plan: 200 emails/month — perfect for a portfolio.

### Step 1 — Create Account
Go to https://www.emailjs.com → Click "Sign Up Free"  
Use your Gmail: michaelstalin84@gmail.com

### Step 2 — Add Email Service (Gmail)
1. Dashboard → "Email Services" → "Add New Service"
2. Choose Gmail → Click "Connect Account"
3. Sign in with your Gmail account
4. Click "Create Service"
5. Copy your **Service ID** (e.g. `service_abc123`)

### Step 3 — Create Email Template
1. Dashboard → "Email Templates" → "Create New Template"
2. Set the template like this:

   **To email:** michaelstalin84@gmail.com  
   **From name:** {{from_name}}  
   **Reply to:** {{from_email}}  
   **Subject:** {{subject}}  
   **Body:**
   ```
   You have a new message from your portfolio!

   Name: {{from_name}}
   Email: {{from_email}}
   Subject: {{subject}}

   Message:
   {{message}}
   ```

3. Click "Save" → Copy your **Template ID** (e.g. `template_xyz789`)

### Step 4 — Get Public Key
1. Dashboard → top-right → "Account"
2. Go to the "General" tab
3. Copy your **Public Key** (e.g. `AbCdEfGhIjKlMnOp`)

### Step 5 — Add Keys to Your Project
Open `src/App.jsx` — find these 3 lines at the top and replace:

```js
const EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID';   // ← paste Service ID here
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';  // ← paste Template ID here
const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY';   // ← paste Public Key here
```

Example after replacing:
```js
const EMAILJS_SERVICE_ID  = 'service_abc123';
const EMAILJS_TEMPLATE_ID = 'template_xyz789';
const EMAILJS_PUBLIC_KEY  = 'AbCdEfGhIjKlMnOp';
```

### Step 6 — Test the Form
```bash
npm start
```
Fill in all 4 fields on the contact form → Click "Send Message"  
Check michaelstalin84@gmail.com inbox (also check Spam folder first time)

---

## 📄 Add Your Resume PDF

Place your resume PDF file in the `/public` folder and name it:
```
Abishek_A_Resume.pdf
```
The "Download CV" button in the hero section will automatically work.

---

## 🌐 Deployment

### Option 1: Vercel (Recommended — 60 seconds)

1. Push code to GitHub:
```bash
git init
git add .
git commit -m "Portfolio with EmailJS contact form"
git branch -M main
git remote add origin https://github.com/ABISHEK-A-AI/portfolio.git
git push -u origin main
```

2. Go to https://vercel.com → Sign in with GitHub  
3. "Add New Project" → Import `portfolio` repo  
4. Leave all settings as default → Click **Deploy**  
5. ✅ Live in ~60 seconds!

### Option 2: GitHub Pages (Free)

```bash
npm install
npm run deploy
```

Go to your repo → Settings → Pages → Source: `gh-pages` branch  
✅ Live at: `https://ABISHEK-A-AI.github.io/portfolio`

---

## 📱 Features

- ✅ Fully functional contact form (EmailJS)
- ✅ Real-time field validation (Name, Email, Subject, Message)
- ✅ Loading spinner while sending
- ✅ Success banner after email sent
- ✅ Error banner with helpful message if send fails
- ✅ Dark / Light mode toggle
- ✅ Typewriter effect on hero
- ✅ Scroll-reveal animations on all sections
- ✅ Fully responsive (mobile, tablet, desktop)
- ✅ Download Resume button
- ✅ Back-to-top button
- ✅ Loading screen animation
- ✅ SEO meta tags

---

## 🔧 Customization

All personal data is at the top of `src/App.jsx`:

```jsx
const STATS        = [...]   // Hero stat cards
const SKILLS       = {...}   // Skill categories
const EXP          = [...]   // Work experience
const PROJECTS     = [...]   // Project cards
const CERTS        = [...]   // Certifications
```

Change color theme: Replace `blue-600` → any Tailwind color in `src/App.jsx`

---

## 📄 License

MIT — Free to use and customize.
