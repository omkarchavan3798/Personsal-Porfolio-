# 🚀 Setup & Deployment Guide

## Step 1: Initial Setup

### 1.1 Install Dependencies
```bash
npm install
```

### 1.2 Start Development Server
```bash
npm run dev
```

Visit `http://localhost:3000` in your browser.

---

## Step 2: Customize Your Portfolio

### 2.1 Update Personal Information

**Hero Section** - Edit `src/components/Hero.jsx`:
- Update your name, title, and description
- Update GitHub, LinkedIn links
- Update email address

**About Section** - Edit `src/components/About.jsx`:
- Update your professional background
- Modify your journey and experience
- Update statistics (years, projects, clients)

**Skills Section** - Edit `src/components/Skills.jsx`:
- Add/remove skill categories
- Update proficiency percentages
- Customize skill icons

**Projects Section** - Edit `src/components/Projects.jsx`:
- Add your real projects
- Update project descriptions
- Link to actual GitHub repos and live demos

**Contact Section** - Edit `src/components/Contact.jsx`:
- Update email and phone number
- Update LinkedIn and GitHub URLs

### 2.2 Customize Colors & Theme

Edit `src/index.css` - CSS Variables section:

```css
:root {
  --primary-color: #6366f1;      /* Change your primary color */
  --secondary-color: #ec4899;    /* Change your secondary color */
  --text-color-light: #1a1a1a;
  --text-color-dark: #f5f5f5;
  --bg-light: #fff;
  --bg-dark: #0a0a0a;
  /* Update other colors as needed */
}
```

### 2.3 Add Your Avatar Image

Replace the avatar placeholder in `Hero.jsx` with an actual image:

```jsx
// Instead of the avatar-circle div, you can use:
<img src="/path/to/your-photo.jpg" alt="Omkar Chavan" className="avatar-image" />
```

Add to `Hero.css`:
```css
.avatar-image {
  width: 350px;
  height: 350px;
  border-radius: 50%;
  object-fit: cover;
  box-shadow: 0 20px 60px rgba(99, 102, 241, 0.3);
}
```

---

## Step 3: Connect to GitHub Repository

### 3.1 Initialize Git Repository (if not already)
```bash
git init
```

### 3.2 Add Remote Repository
```bash
git remote add origin https://github.com/omkarchavan3798/Personsal-Porfolio-.git
```

### 3.3 Add All Files
```bash
git add .
```

### 3.4 Initial Commit
```bash
git commit -m "Initial commit: Portfolio website"
```

### 3.5 Push to GitHub
```bash
git branch -M main
git push -u origin main
```

---

## Step 4: Build for Production

### 4.1 Create Production Build
```bash
npm run build
```

This creates optimized files in the `dist` folder.

### 4.2 Test Production Build Locally
```bash
npm run preview
```

---

## Step 5: Deploy Options

### Option A: GitHub Pages (Recommended for GitHub)

#### A1. Update package.json
Add homepage field:
```json
{
  "homepage": "https://omkarchavan3798.github.io/Personsal-Porfolio-",
  ...
}
```

#### A2. Install gh-pages
```bash
npm install --save-dev gh-pages
```

#### A3. Add Deploy Scripts to package.json
```json
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist",
  ...
}
```

#### A4. Deploy
```bash
npm run deploy
```

#### A5. Update GitHub Settings
1. Go to your repository Settings
2. Navigate to Pages section
3. Select "Deploy from a branch"
4. Choose branch: "gh-pages"
5. Your site will be live at: `https://omkarchavan3798.github.io/Personsal-Porfolio-`

---

### Option B: Vercel Deployment

#### B1. Push to GitHub First
Make sure your code is pushed to GitHub.

#### B2. Create Vercel Account
- Go to [vercel.com](https://vercel.com)
- Sign up with GitHub account

#### B3. Import Project
1. Click "New Project"
2. Select your GitHub repository
3. Click "Import"

#### B4. Configuration
- Build Command: `npm run build`
- Output Directory: `dist`
- Environment Variables: (none needed)
- Click "Deploy"

#### B5. Your site is live!
Vercel will provide you with a unique URL (e.g., `omkar-portfolio.vercel.app`)

---

### Option C: Netlify Deployment

#### C1. Push to GitHub First
Make sure your code is pushed to GitHub.

#### C2. Connect Netlify
1. Go to [netlify.com](https://netlify.com)
2. Click "Add new site"
3. Choose "Connect to Git"
4. Select GitHub and your repository

#### C3. Build Settings
- Build command: `npm run build`
- Publish directory: `dist`
- Click "Deploy site"

#### C4. Your site is live!
Netlify will provide you with a unique URL.

---

### Option D: Manual Deployment to GitHub Pages (Using GitHub Actions)

The `.github/workflows/deploy.yml` file is already set up for automated deployment.

#### D1. Enable GitHub Actions
1. Go to your repository
2. Click "Actions" tab
3. No setup needed if workflow file exists

#### D2. Automatic Deployment
- Every time you push to `main` branch, GitHub will:
  1. Run `npm install`
  2. Run `npm run build`
  3. Deploy to GitHub Pages automatically
  4. Your site updates instantly!

---

## Step 6: Custom Domain (Optional)

### For GitHub Pages:
1. Update `.github/workflows/deploy.yml`:
   ```yaml
   cname: yourdomain.com
   ```

2. Go to domain registrar and update CNAME record to:
   ```
   omkarchavan3798.github.io
   ```

3. Wait 24-48 hours for DNS propagation

---

## Step 7: Updates & Maintenance

### Making Changes
1. Edit files locally
2. Test with `npm run dev`
3. Commit changes:
   ```bash
   git add .
   git commit -m "Update portfolio content"
   ```
4. Push to GitHub:
   ```bash
   git push origin main
   ```

### Deployment happens automatically with GitHub Actions!

---

## 🐛 Troubleshooting

### Issue: "Cannot find module" errors
**Solution**: Run `npm install` to install all dependencies

### Issue: Port 3000 already in use
**Solution**: Use a different port:
```bash
npm run dev -- --port 3001
```

### Issue: Blank page after deployment
**Solution**: Check if homepage URL in package.json is correct

### Issue: Images not loading on deployment
**Solution**: Use relative paths for images (e.g., `/images/photo.jpg`)

### Issue: Dark mode not persisting
**Solution**: Check if localStorage is enabled in browser

---

## 📊 Performance Tips

1. **Optimize Images**: Use tools like [TinyPNG](https://tinypng.com)
2. **Minify CSS**: Already done by Vite
3. **Lazy Load Images**: For future enhancements
4. **Monitor Performance**: Use Google PageSpeed Insights

---

## 🔒 Best Practices

1. ✅ Keep `node_modules` out of version control (.gitignore already configured)
2. ✅ Use environment variables for sensitive data
3. ✅ Regularly update dependencies: `npm update`
4. ✅ Test responsive design: Use browser DevTools
5. ✅ Check accessibility: Use WAVE extension

---

## 📞 Support

For issues or questions:
- Check README.md for more details
- Review component files for code structure
- Consult [Vite Docs](https://vitejs.dev)
- Check [React Docs](https://react.dev)

---

## ✨ What's Next?

- [ ] Add more projects to portfolio
- [ ] Write blog section
- [ ] Add testimonials section
- [ ] Implement SEO optimization
- [ ] Add Google Analytics
- [ ] Create sitemap.xml
- [ ] Add robots.txt

---

**Happy Deploying! 🚀**
