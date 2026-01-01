# Dr. Xiangyu Zhang - Academic Portfolio Website

A professional academic website built with React, Vite, and Tailwind CSS. Configured for deployment to GitHub Pages.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- pnpm (or npm/yarn)

### Local Development

```bash
# Install dependencies
pnpm install

# Start dev server
pnpm dev

# Open http://localhost:3000
```

### Build for Production

```bash
pnpm build
```

The output will be in the `dist/` folder.

## 📦 Deploy to GitHub Pages

### Option 1: Automated Deployment with GitHub Actions

1. Push code to GitHub repository `zhangxyPHD/zhangxyPHD.github.io`
2. GitHub Actions will automatically build and deploy

The site will be live at: `https://zhangxyPHD.github.io/`

### Option 2: Manual Deployment

```bash
# Build the project
pnpm build

# Deploy the dist folder to your GitHub Pages
```

## 📝 Customize Content

Edit `/client/src/pages/Home.tsx` to update:
- Personal information
- Research descriptions
- Publications
- Team members
- Contact details

## 🖼️ Update Images

Replace images in `/client/public/images/`:
- `hero-background.png` - Hero section
- `research-*.png/.jpg` - Research section images
- `team-pattern.png` - Team section background
- `contact-visual.png` - Contact section

## 🎨 Design Customization

Edit `/client/src/index.css` to change:
- Color scheme
- Typography
- Spacing and layout

## 📁 Project Structure

```
client/
├── public/images/      # Image assets
├── src/
│   ├── components/     # Reusable components
│   ├── pages/
│   │   └── Home.tsx   # Main page
│   └── index.css      # Global styles
```

## 🔧 Technologies

- React 19
- Vite
- Tailwind CSS 4
- shadcn/ui
- TypeScript

---

Built with ❤️ for academic excellence
