# Amit Legacy Estates — Website

**Where Trust Becomes Property.**

Premium 4-page real estate website for Amit Legacy Estates, Lucknow.

## Pages
- `index.html` — Home
- `about.html` — About Us
- `projects.html` — Projects
- `contact.html` — Contact Us

## Folder Structure
```
amit-legacy-estates/
├── index.html
├── about.html
├── projects.html
├── contact.html
├── README.md
├── .gitignore
├── assets/
│   └── images/
│       ├── logo-transparent.png
│       └── logo-white-bg.png
├── css/
│   ├── style.css       (shared)
│   ├── home.css
│   ├── about.css
│   ├── projects.css
│   └── contact.css
└── js/
    ├── main.js         (shared)
    └── projects.js
```

## Customise Before Launch
1. **Phone number**: Replace all `+91 99999 99999` with real number
2. **WhatsApp links**: Replace `919999999999` in all `wa.me` links
3. **Email**: Replace `info@amitlegacyestates.com`
4. **Office address**: Update in footer and contact page
5. **Project images**: Replace Unsplash URLs with real site photos
6. **Google Maps embed**: Replace iframe src with your actual office coordinates

## Deploy to GitHub Pages
```bash
# 1. Create a new repo on GitHub named: amit-legacy-estates

# 2. In this folder, run:
git init
git add .
git commit -m "Initial website launch"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/amit-legacy-estates.git
git push -u origin main

# 3. Go to GitHub → Settings → Pages → Source: Deploy from branch → main → / (root)
# 4. Your site will be live at: https://YOUR_USERNAME.github.io/amit-legacy-estates/
```

## Deploy to Netlify (Recommended — Custom Domain)
1. Go to [netlify.com](https://netlify.com) → Login
2. Drag & drop this entire folder into Netlify's deploy area
3. Site is live instantly at a random Netlify URL
4. Connect your custom domain (amitlegacyestates.com) in Site Settings → Domain Management

## Deploy to Hostinger / cPanel
1. Zip the entire folder
2. Upload to `public_html` via File Manager
3. Extract there — done

---
Built with: HTML5 · CSS3 · Vanilla JS · Google Fonts (Playfair Display, Cormorant Garamond, DM Sans)
Brand: Amit Legacy Estates · Lucknow, Uttar Pradesh · 2025
