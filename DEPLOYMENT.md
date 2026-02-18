# Deployment Guide

## Deploying to Chromatic

Chromatic provides visual regression testing and Storybook hosting.

### 1. Create Chromatic Account

1. Go to [chromatic.com](https://www.chromatic.com/)
2. Sign up with your GitHub account
3. Create a new project

### 2. Get Project Token

```bash
# You'll receive a project token like: 
# project-token=chpt_xxxxxxxxxxxxx
```

### 3. Install Chromatic

```bash
npm install --save-dev chromatic
```

### 4. Deploy Storybook

```bash
# Deploy to Chromatic
npx chromatic --project-token=<your-project-token>

# Or add to package.json:
"scripts": {
  "chromatic": "chromatic --exit-zero-on-changes"
}

npm run chromatic
```

### 5. Share Your Link

After deployment, you'll receive a Storybook URL like:
```
https://main--<project-id>.chromatic.com
```

---

## Deploying to Vercel

Vercel provides free hosting for frontend projects.

### 1. Install Vercel CLI

```bash
npm install -g vercel
```

### 2. Build Storybook

```bash
npm run build-storybook
```

### 3. Deploy

```bash
# From project root
vercel --prod

# Point to storybook-static folder
cd storybook-static
vercel --prod
```

### Alternative: GitHub Integration

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com/)
3. Import your repository
4. Set build command: `npm run build-storybook`
5. Set output directory: `storybook-static`
6. Deploy

---

## Environment Variables

Create `.env` file (add to `.gitignore`):

```bash
# Chromatic
CHROMATIC_PROJECT_TOKEN=your_token_here

# Vercel (auto-configured)
```

---

## GitHub Actions CI/CD

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy Storybook

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node
        uses: actions/setup-node@v3
        with:
          node-version: 18
          
      - name: Install dependencies
        run: npm ci
        
      - name: Build Storybook
        run: npm run build-storybook
        
      - name: Deploy to Chromatic
        uses: chromaui/action@v1
        with:
          projectToken: ${{ secrets.CHROMATIC_PROJECT_TOKEN }}
```

---

## Pre-Deployment Checklist

- [ ] All tests passing (`npm test`)
- [ ] No linting errors (`npm run lint`)
- [ ] Code formatted (`npm run format`)
- [ ] Build succeeds (`npm run build`)
- [ ] Storybook builds (`npm run build-storybook`)
- [ ] README updated
- [ ] Accessibility report included
- [ ] Git repository clean

---

## Sharing Your Submission

Include in your submission:

1. **GitHub Repository**: `https://github.com/yourusername/datetime-picker`
2. **Storybook Preview**: 
   - Chromatic: `https://main--<id>.chromatic.com`
   - OR Vercel: `https://your-project.vercel.app`
3. **README**: Clear setup instructions
4. **Documentation**: ACCESSIBILITY.md included

---

## Troubleshooting

### Chromatic Build Fails

```bash
# Clear cache and rebuild
rm -rf node_modules storybook-static
npm install
npm run build-storybook
```

### Vercel Deployment Issues

```bash
# Verify build works locally first
npm run build-storybook
cd storybook-static
npx serve

# Then deploy
vercel --prod
```

### Missing Dependencies

```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
```

---

## Cost

Both platforms offer free tiers:
- **Chromatic**: 5,000 snapshots/month free
- **Vercel**: Unlimited for personal projects

Perfect for this assignment!
