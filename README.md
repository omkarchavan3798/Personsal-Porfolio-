# Omkar Chavan - Portfolio Website

A modern, responsive portfolio website built with React, Vite, and CSS3. Features dark mode, smooth animations, and a clean design.

## 🌟 Features

- ⚡ **Fast & Modern**: Built with Vite for lightning-fast development and optimized builds
- 🎨 **Beautiful Design**: Clean and modern UI with gradient effects and smooth animations
- 🌓 **Dark/Light Mode**: Toggle between dark and light themes with persistent storage
- 📱 **Fully Responsive**: Optimized for all devices (desktop, tablet, mobile)
- 🎭 **Smooth Animations**: CSS animations including fade-in, slide-in, float, and glow effects
- ♿ **Accessible**: Built with semantic HTML and accessibility best practices
- 📧 **Contact Form**: Functional contact form with validation

## 🚀 Live Demo

Visit the portfolio: [Your Portfolio URL]

## 📋 Sections

- **Home**: Hero section with introduction and call-to-action buttons
- **About**: Professional background and key information
- **Skills**: Technical skills with proficiency bars and categories
- **Projects**: Featured projects with live demos and GitHub links
- **Contact**: Get in touch section with contact details and contact form

## 🛠️ Tech Stack

- **Frontend Framework**: React.js
- **Build Tool**: Vite
- **Styling**: CSS3 (Custom CSS with CSS Variables)
- **Icons**: React Icons
- **Package Manager**: npm

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/omkarchavan3798/Personsal-Porfolio-.git
cd Personsal-Porfolio-
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will open at `http://localhost:3000`

## 🏗️ Build

To build for production:

```bash
npm run build
```

The optimized files will be in the `dist` folder.

## 👁️ Preview

To preview the production build:

```bash
npm run preview
```

## 📁 Project Structure

```
src/
├── components/
│   ├── Header.jsx
│   ├── Hero.jsx
│   ├── About.jsx
│   ├── Skills.jsx
│   ├── Projects.jsx
│   ├── Contact.jsx
│   ├── Footer.jsx
│   └── [Component CSS files]
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## 🎨 Customization

### Colors
Update CSS variables in `src/index.css`:

```css
:root {
  --primary-color: #6366f1;
  --secondary-color: #ec4899;
  --text-color-light: #1a1a1a;
  --bg-light: #fff;
  /* ... more colors */
}
```

### Content
Edit component JSX files to update:
- Personal information in Hero section
- About me content
- Skills and proficiencies
- Projects portfolio
- Contact information

## 🚀 Deployment

### Deploy to GitHub Pages

1. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Update `package.json`:
```json
"homepage": "https://omkarchavan3798.github.io/Personsal-Porfolio-",
"scripts": {
  "deploy": "npm run build && gh-pages -d dist"
}
```

3. Deploy:
```bash
npm run deploy
```

### Deploy to Vercel

1. Connect your GitHub repository to [Vercel](https://vercel.com)
2. Vercel will automatically detect it's a Vite project
3. Configure build command: `npm run build`
4. Configure output directory: `dist`

### Deploy to Netlify

1. Install Netlify CLI:
```bash
npm install -g netlify-cli
```

2. Deploy:
```bash
netlify deploy --prod --dir=dist
```

## 📱 Responsive Breakpoints

- Desktop: 1024px and above
- Tablet: 768px - 1023px
- Mobile: 480px - 767px
- Small Mobile: Below 480px

## ✨ Features Breakdown

### Dark/Light Mode
The theme preference is saved to localStorage and automatically applied on page load.

### Animations
- Fade-in: Elements fade in smoothly
- Slide-in: Elements slide in from sides
- Float: Avatar gently floats up and down
- Glow: Buttons and interactive elements glow on hover

### Mobile Responsive
- Hamburger menu for mobile navigation
- Optimized touch targets
- Flexible grid layouts
- Scaled typography for readability

## 🐛 Performance

- ⚡ ~50KB total bundle size (gzipped)
- 🚀 Fast page load with Vite
- 📊 Optimized images and assets
- 🔄 Efficient re-renders with React

## 📝 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

**Omkar Chavan**
- Email: omkarchavan3798@gmail.com
- Phone: +91 9767112823
- LinkedIn: [linkedin.com/in/omkarchavan3798](https://linkedin.com/in/omkarchavan3798)
- GitHub: [github.com/omkarchavan3798](https://github.com/omkarchavan3798)

## 🙏 Acknowledgments

- Vite documentation
- React documentation
- React Icons library
- CSS animations inspiration

---

Made with ❤️ by Omkar Chavan
