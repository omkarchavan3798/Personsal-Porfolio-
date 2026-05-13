# ⚡ Quick Start Guide

## 🎯 Get Started in 5 Minutes

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

Open http://localhost:3000 in your browser 🎉

### 3. Edit & Customize

#### Update Your Info (Top Priority):
- **Hero** → `src/components/Hero.jsx` - Change name, title, links
- **About** → `src/components/About.jsx` - Update description
- **Skills** → `src/components/Skills.jsx` - Add your skills
- **Projects** → `src/components/Projects.jsx` - Add your projects
- **Contact** → `src/components/Contact.jsx` - Update email/phone
- **Colors** → `src/index.css` - Change color scheme

### 4. Build & Deploy

```bash
npm run build
```

Then choose one:

#### 🐙 GitHub Pages
```bash
npm install --save-dev gh-pages
npm run deploy
```

#### 🚀 Vercel
Push to GitHub → Go to vercel.com → Connect repo

#### 🌐 Netlify
Push to GitHub → Go to netlify.com → Connect repo

---

## 📝 Key Files

| File | Purpose |
|------|---------|
| `src/App.jsx` | Main app component |
| `src/components/` | All page sections |
| `src/index.css` | Global styles & colors |
| `vite.config.js` | Vite configuration |
| `package.json` | Dependencies |

---

## 🎨 Rename Your Project

Update in `package.json`:
```json
{
  "name": "my-portfolio",
  ...
}
```

---

## 🔗 Link to GitHub

```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git branch -M main
git add .
git commit -m "Initial commit"
git push -u origin main
```

---

## 🚨 Common Issues

❌ "Cannot find module" → Run `npm install`
❌ Port already in use → Run `npm run dev -- --port 3001`
❌ Blank page → Check browser console for errors

---

## 📚 Next Steps

1. Customize content
2. Add your projects
3. Test dark/light mode
4. Deploy to GitHub/Vercel/Netlify

---

**For detailed setup, see SETUP_GUIDE.md**
