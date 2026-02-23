# DocSign - Digital Signature Platform

A modern, high-fidelity static website inspired by BoldSign's design language. Built for frontend practice and ready for deployment via Antigravity's "Go Live" feature.

![DocSign](https://img.shields.io/badge/Status-Complete-success)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?logo=tailwind-css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

## 🎯 Overview

DocSign is a complete 4-page static website showcasing a modern SaaS digital signature platform. The project demonstrates modern web development best practices with zero build configuration.

## ✨ Features

- ✅ **4 Complete Pages**: Home, Features, Pricing, Contact
- ✅ **Responsive Design**: Mobile, tablet, and desktop layouts
- ✅ **Smooth Animations**: AOS library for scroll animations
- ✅ **Interactive Elements**: Mobile menu, FAQ accordion, pricing toggle
- ✅ **Form Validation**: Contact form with frontend validation
- ✅ **Modern UI**: Gradient backgrounds, cards, buttons
- ✅ **Zero Build**: Works directly with static file serving
- ✅ **Go Live Ready**: Perfect for Antigravity's Go Live feature

## 🚀 Quick Start

### Using Antigravity "Go Live"

1. Open Antigravity
2. Navigate to the `DocSign` folder
3. Open `index.html`
4. Click "Go Live"
5. Access the URL on any device on your network

### Using a Local Server

```bash
# Python
python -m http.server 8000

# Node.js
npx http-server -p 8000
```

Then open `http://localhost:8000` in your browser.

## 📁 Project Structure

```
DocSign/
├── index.html              # Home page
├── features.html           # Features page
├── pricing.html            # Pricing page
├── contact.html            # Contact page
├── css/
│   └── styles.css         # Custom styles & CSS variables
├── js/
│   ├── main.js            # Core functionality
│   ├── animations.js      # AOS initialization
│   └── mobile-menu.js     # Mobile navigation
└── assets/
    ├── images/            # Image assets
    └── icons/             # SVG icons
```

## 🛠️ Technology Stack

- **HTML5**: Semantic markup
- **Tailwind CSS v3.4+**: Via CDN
- **Vanilla JavaScript**: ES6+
- **AOS Library**: Animate On Scroll
- **Google Fonts**: Inter & Poppins

## 📄 Pages

### 1. Home Page
- Hero section with animated stats
- Trusted-by logos
- Features grid (6 cards)
- How-it-works (3 steps)
- Testimonials
- CTA banner
- Footer

### 2. Features Page
- Detailed feature categories
- Complete feature grid
- API integration showcase
- Security & compliance badges

### 3. Pricing Page
- 3 pricing tiers (Starter, Professional, Enterprise)
- Monthly/Annual toggle
- Feature comparison table
- FAQ accordion

### 4. Contact Page
- Contact form with validation
- Contact information cards
- Social media links
- Quick links section

## 🎨 Design System

### Colors
- **Primary**: Indigo (#4F46E5)
- **Secondary**: Cyan (#06B6D4)
- **Accent**: Amber (#F59E0B)
- **Gradients**: Indigo → Purple → Pink

### Typography
- **Headings**: Poppins (700-800)
- **Body**: Inter (400-600)
- **Responsive**: Fluid sizing with `clamp()`

### Components
- Buttons (Primary, Secondary, Outline)
- Cards with hover effects
- Sticky navigation
- Mobile menu drawer
- Form inputs

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🎬 Animations

- **Scroll Animations**: Fade, slide, zoom effects
- **Hover Effects**: Scale, shadow, color transitions
- **Custom**: Counter animation, mobile menu, FAQ accordion
- **Performance**: Reduced motion support

## ✅ Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers

## 🔧 Customization

### Change Colors

Edit `css/styles.css`:

```css
:root {
  --primary: #4F46E5;
  --secondary: #06B6D4;
  --accent: #F59E0B;
}
```

### Change Fonts

Update Google Fonts import in `css/styles.css`:

```css
@import url('https://fonts.googleapis.com/css2?family=YourFont&display=swap');
```

### Add Images

1. Place images in `assets/images/`
2. Update `<img>` tags in HTML
3. Use relative paths

## 📝 To-Do

- [ ] Add real images (replace Unsplash placeholders)
- [ ] Connect contact form to backend
- [ ] Add Google Analytics
- [ ] Optimize images
- [ ] Run accessibility audit
- [ ] Cross-browser testing

## 🚀 Deployment

### Static Hosting (Recommended)
- **Netlify**: Drag & drop the folder
- **Vercel**: Import from Git
- **GitHub Pages**: Push to repository
- **Cloudflare Pages**: Connect Git repo

### Traditional Hosting
- Upload via FTP
- Use cPanel file manager
- Any web server (Apache, Nginx)

## 📊 Performance

- **Total Size**: ~168 KB (excluding CDN)
- **Pages**: 4 HTML files
- **CSS**: 1 file (~14 KB)
- **JS**: 3 files (~13 KB total)
- **Load Time**: < 1 second on fast connection

## 🎓 Learning Outcomes

This project demonstrates:
- Modern HTML5 semantic structure
- Tailwind CSS utility-first approach
- Vanilla JavaScript DOM manipulation
- Responsive design principles
- Animation best practices
- Form validation
- Accessibility considerations
- Clean code organization

## 📄 License

This project is for educational and practice purposes. Feel free to use it as a template for your own projects.

## 🙏 Acknowledgments

- Design inspiration: BoldSign
- Images: Unsplash
- Icons: Heroicons (via Tailwind)
- Fonts: Google Fonts
- Animations: AOS Library

## 📧 Contact

For questions or feedback about this project, please use the contact form on the website or reach out via the social links in the footer.

---

**Built with ❤️ for frontend practice**

*Ready to use with Antigravity "Go Live"!*
