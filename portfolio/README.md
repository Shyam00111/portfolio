# Advanced Responsive Portfolio Website

A professional, modern, and fully responsive portfolio website built with HTML5, CSS3, JavaScript, Bootstrap 5, and Tailwind CSS.

## 🌟 Features

- **Fully Responsive Design** - Works seamlessly on all devices (desktop, tablet, mobile)
- **Modern UI/UX** - Clean and professional design with smooth animations
- **Multiple Sections** - Home, About, Skills, Projects, Certificates, Achievements, and Contact
- **Interactive Elements** - Hover effects, animations, and smooth scrolling
- **Contact Form** - Functional contact form with validation
- **Scroll Animations** - Elements animate as they come into view
- **Bootstrap 5** - Powerful responsive grid system
- **Tailwind CSS** - Utility-first CSS framework
- **Font Awesome Icons** - Beautiful icons throughout
- **Dark Mode Ready** - Easy to implement dark mode toggle
- **SEO Friendly** - Proper HTML structure for better search engine visibility
- **Performance Optimized** - Fast loading with CDN resources

## 📁 Project Structure

```
portfolio/
│
├── index.html              # Main HTML file
├── css/
│   └── style.css          # Custom CSS styles
├── js/
│   └── script.js          # JavaScript functionality
├── assets/
│   └── images/            # Image files (profile, projects, etc.)
│
└── README.md              # This file
```

## 🚀 Getting Started

### Option 1: Using Live Server (VS Code)
1. Install "Live Server" extension in VS Code
2. Right-click on `index.html` and select "Open with Live Server"
3. Your portfolio will open in the browser with auto-refresh

### Option 2: Direct Browser Access
Simply open `index.html` in your web browser

### Option 3: Using Python Server
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```
Then visit `http://localhost:8000` in your browser

## 🎨 Customization Guide

### 1. Update Personal Information

**Edit `index.html`:**
- Change the name "Shivam" throughout the file
- Update email address: `your.email@example.com`
- Update phone number: `+91 98765-43210`
- Update location information
- Update social media links (GitHub, LinkedIn, Twitter, Instagram)

### 2. Add Your Profile Image

1. Place your profile picture in `assets/images/` folder
2. Name it `profile.jpg`
3. If using different filename, update in `index.html`:
```html
<img src="assets/images/your-image.jpg" alt="Profile" class="rounded-circle shadow-lg" width="200" height="200">
```

### 3. Update About Section

Edit the about section text and stats:
```html
<p class="lead">Your about text here...</p>
<h4 class="text-primary fw-bold">100+</h4>
<p class="mb-0 text-muted">Your stat here</p>
```

### 4. Add Your Skills

Edit the skills section with your technical skills:
```html
<span class="badge bg-warning text-dark">Your Skill</span>
```

### 5. Customize Projects

Update or add new projects in the Projects section:
```html
<h5 class="mb-2">Your Project Title</h5>
<p class="text-muted mb-3">Your project description</p>
<span class="badge bg-primary">Technology</span>
```

### 6. Update Certificates

Modify certificates based on your actual certifications:
```html
<h5 class="mb-1">Your Certificate Name</h5>
<p class="text-muted mb-0">Platform | Completed: Month Year</p>
```

### 7. Modify Achievements

Update your actual achievements:
```html
<h5 class="mb-2">Your Achievement Title</h5>
<p class="text-light">Your achievement description</p>
```

### 8. Update Contact Information

Replace placeholder contact details with your actual information

## 🎨 Color Customization

Edit color variables in `css/style.css`:

```css
:root {
    --primary-color: #667eea;      /* Main brand color */
    --secondary-color: #764ba2;    /* Secondary color */
    --success-color: #28a745;      /* Success messages */
    --danger-color: #dc3545;       /* Error messages */
    --warning-color: #ffc107;      /* Warnings */
    --info-color: #17a2b8;         /* Info messages */
}
```

## 🔧 JavaScript Features

The portfolio includes several JavaScript features:

- **Auto-activating Navigation** - Highlights nav items based on current section
- **Form Validation** - Contact form validation
- **Scroll Animations** - Fade-in animations on scroll
- **Scroll to Top Button** - Quick return to top
- **Email Validation** - Validates email format
- **Alert System** - Beautiful alert notifications
- **Keyboard Shortcuts**:
  - Press 'H' to go home
  - Press 'C' to go to contact

## 📱 Responsive Breakpoints

- **Desktop** - 1200px and above
- **Tablet** - 768px to 1199px
- **Mobile** - Below 768px

## 🔌 External Resources

- **Bootstrap 5** (CDN)
- **Tailwind CSS** (CDN)
- **Font Awesome 6.4** (CDN for icons)
- **Google Fonts** (optional - add in `<head>`)

## 📝 Adding Google Fonts

Add to `<head>` section:
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700;800&display=swap" rel="stylesheet">
```

Then update in `css/style.css`:
```css
body {
    font-family: 'Poppins', sans-serif;
}
```

## 🚀 Deployment

### Deploy to Netlify (Recommended)
1. Push your project to GitHub
2. Connect GitHub to Netlify
3. Deploy with one click!

### Deploy to GitHub Pages
1. Push to GitHub
2. Enable GitHub Pages in repository settings
3. Your site will be live at `username.github.io/portfolio`

### Deploy to Vercel
1. Connect your GitHub repository to Vercel
2. Deploy automatically on every push

## 🐛 Troubleshooting

**Images not showing?**
- Ensure images are in `assets/images/` folder
- Check file paths in HTML

**Styles not applying?**
- Clear browser cache (Ctrl+Shift+Delete)
- Ensure CSS file is linked correctly

**JavaScript not working?**
- Check console for errors (F12)
- Ensure Bootstrap JS is loaded

## 📈 Performance Tips

1. Optimize images using tools like TinyPNG
2. Lazy load images for better performance
3. Minify CSS and JavaScript for production
4. Use modern image formats (WebP)

## 🔐 Security Tips

1. Don't expose sensitive information in the code
2. Use HTTPS for deployment
3. Implement CAPTCHA for contact form (optional)
4. Sanitize form inputs

## 📄 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 🙏 Credits

- Bootstrap 5
- Tailwind CSS
- Font Awesome Icons

## 📞 Support

For issues or questions, refer to:
- Bootstrap Documentation: https://getbootstrap.com/docs
- Tailwind CSS Documentation: https://tailwindcss.com/docs
- Font Awesome: https://fontawesome.com

## 📄 License

This portfolio template is free to use and modify for personal projects.

---

remove thAT about area that photo section and write about my work at janjagran kendra and tell anout my work done in nabard with showcasing my jjk.jpg certificate