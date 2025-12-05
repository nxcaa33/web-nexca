# Nexa - Portofolio Web Developer Futuristik 3D

Website portofolio futuristik dan immersive untuk seorang web developer berpengalaman. Menampilkan design modern dengan efek glassmorphic, animasi smooth GSAP, dan integrasi Spline 3D.

## ✨ Fitur Utama

### 1. **Preloader Sinematik Modern**
- Fullscreen preloader dengan logo animasi "NEXA"
- Progress bar dinamis (0-100%) dengan GSAP
- Fade out dan scale animation setelah loading selesai
- Kesan premium dan teknologi canggih

### 2. **Hero Section dengan Spline 3D**
- Integrase embedded Spline 3D object (orb interaktif)
- Headline besar dengan animasi fade + blur-clear
- CTA button dengan efek glow dan pulse
- Floating orb element dengan animasi yoyo
- Scroll indicator dengan mouse animation

### 3. **About Section**
- Foto profil bulat dengan glow effect
- Layout grid skill dengan Phosphor icons
- Bio singkat dengan typography modern
- Animasi stagger untuk skill items

### 4. **Projects Section**
- 6 kartu project dengan layout bento grid
- Glassmorphic design dengan hover lift effect
- Project overlay dengan gambar dan deskripsi
- Tech stack badges dengan color-coded styling
- CTA link dengan arrow animation

### 5. **Contact Section**
- Form input glassmorphic dengan glow effect saat fokus
- Textarea untuk pesan dengan styling konsisten
- Submit button dengan bounce animation
- Social icons dengan hover glow effect
- Contact details dan information

### 6. **Navigation & Footer**
- Navbar fixed dengan backdrop blur
- Mobile hamburger menu dengan tray fullscreen
- Footer dengan partikel glowing effect
- Social links dan navigation footer

## 🛠️ Teknologi yang Digunakan

### Frontend
- **HTML5** - Struktur semantic
- **CSS3** - Custom properties, gradients, animations
- **JavaScript (Vanilla)** - Interaktivitas dan DOM manipulation

### Libraries & Frameworks
- **GSAP 3.12+** - Animasi advanced dan smooth transitions
  - ScrollTrigger plugin untuk scroll-based animations
- **Locomotive Scroll 5.0** - Smooth scrolling & parallax effect
- **Phosphor Icons 2.0** - Icon library modern (light style)
- **Spline** - 3D object embedding (iframe integration)

### Font & Design System
- **Inter Font** - Typography modern (wght: 300, 400, 500, 600, 700)
- **Design Variables** - CSS custom properties untuk consistency

## 📁 Struktur Project

```
portofolio/
├── index.html                 # Main HTML file
├── css/
│   └── style.css             # All styles (1000+ lines)
├── js/
│   └── main.js               # GSAP animations & logic
└── assets/
    ├── images/
    │   ├── profile.jpg       # Foto profil placeholder
    │   ├── project-1.jpg     # Project images (1-6)
    │   ├── project-2.jpg
    │   ├── project-3.jpg
    │   ├── project-4.jpg
    │   ├── project-5.jpg
    │   └── project-6.jpg
    └── fonts/               # Untuk custom fonts (opsional)
```

## 🚀 Instalasi & Setup

### 1. Clone atau Download Project
```bash
# Jika menggunakan git
git clone <repository-url> portofolio
cd portofolio

# Atau extract folder jika download sebagai ZIP
```

### 2. Jalankan di Server Lokal
Karena project menggunakan Locomotive Scroll yang membutuhkan HTTP (bukan file://), Anda perlu menjalankan dengan server lokal:

**Opsi A: Gunakan XAMPP** (Anda sudah memiliki ini di `c:\xampp\htdocs\portofolio`)
```bash
# Start XAMPP Apache service
# Buka browser: http://localhost/portofolio
```

**Opsi B: Gunakan Python (jika terinstall)**
```bash
# Python 3
python -m http.server 8000

# atau Python 2
python -m SimpleHTTPServer 8000

# Buka browser: http://localhost:8000
```

**Opsi C: Gunakan Live Server (VS Code)**
- Install extension "Live Server" di VS Code
- Right-click pada `index.html` > Open with Live Server

### 3. Customization

#### Mengubah Warna Brand
Edit `css/style.css` - CSS variables di `:root`:
```css
:root {
    --primary: #00d4ff;        /* Cyan/Blue glow */
    --secondary: #7c3aed;      /* Purple */
    --accent: #ff006e;         /* Pink */
    --bg-dark: #0a0e27;        /* Background color */
    /* ... variables lainnya */
}
```

#### Menambah/Mengubah Project
Edit `index.html` - section Projects:
```html
<div class="project-card">
    <div class="project-image">
        <img src="assets/images/project-X.jpg" alt="Project X">
    </div>
    <div class="project-info">
        <h3>Judul Project</h3>
        <p>Deskripsi project...</p>
        <div class="tech-stack">
            <span class="tech-tag">Tech 1</span>
            <span class="tech-tag">Tech 2</span>
        </div>
        <a href="#" class="project-cta">View Project</a>
    </div>
</div>
```

#### Mengubah Spline 3D Object
Edit `index.html` - dalam `.hero-spline`:
```html
<iframe src='YOUR_SPLINE_URL' frameborder='0' width='100%' height='100%'></iframe>
```

Ganti dengan URL Spline Anda dari [spline.design](https://spline.design)

## 🎨 Sistem Animasi

### Preloader (2-3 detik total)
1. Progress bar fill: 2 detik (ease: power2.inOut)
2. Fade out & scale: 1 detik
3. Content fade in: otomatis setelah preloader hidden

### Scroll-Based Animations (GSAP + ScrollTrigger)
- **About section**: Image slide left, content slide right saat scroll trigger
- **Projects**: Cards muncul dengan stagger effect (delay 0.15s antar kartu)
- **Skills**: Grid items appear one by one dengan stagger
- **Contact**: Form inputs fade from left, info fade from right

### Continuous Animations
- **Floating orb**: Yoyo effect berulang (4 detik cycle)
- **CTA button pulse**: Box-shadow pulsing (2 detik repeat)
- **Navbar**: Fixed position dengan backdrop blur

### Hover Effects
- **Project cards**: Lift (translateY), glow increase, scale slight increase
- **Buttons**: Scale 1.05, glow intensify
- **Social icons**: TranslateY(-5px), glow appear
- **Skill items**: TranslateY(-5px), background color change

## 📱 Responsivitas

### Breakpoints
- **Desktop**: 1400px (max-width container)
- **Tablet**: 1024px down - adjust grid columns, reduce gaps
- **Mobile**: 768px down - hamburger menu, stack sections
- **Small Mobile**: 480px down - reduce font sizes, single column

### Responsive Features
- ✅ Hero section responsive height
- ✅ Projects grid auto-fit columns
- ✅ Navbar hamburger menu dengan fullscreen tray
- ✅ Form inputs full-width mobile
- ✅ Profile image & Spline responsive
- ✅ Typography scales dengan vw units

## ⚡ Performance Tips

### Optimasi Gambar
```bash
# Gunakan format modern (WebP) untuk performa lebih baik
# Minimal untuk project images: 400x300px
# Profile image: 400x400px
```

### Lazy Loading (Opsional)
Tambahkan ke `<img>` tags:
```html
<img src="..." alt="..." loading="lazy">
```

### GSAP Optimization
- Code sudah menggunakan `ScrollTrigger` untuk rendering on-demand
- Locomotive Scroll lerp 0.075 untuk smooth performance
- GPU acceleration via `will-change` (added via GSAP)

## 🐛 Troubleshooting

### Issue: Spline iframe blank/tidak muncul
- **Solusi**: Pastikan URL embed Spline valid dan publik
- Refresh page atau cek console untuk error CORS

### Issue: Animasi terasa lag atau stuttering
- **Solusi**: 
  - Disable browser extensions yang heavy
  - Reduce visual complexity di localhost
  - Check GPU rendering di DevTools > Performance

### Issue: Mobile menu hamburger tidak berfungsi
- **Solusi**: Pastikan JavaScript file `main.js` ter-load (check console)

### Issue: Scroll tidak smooth di beberapa browser
- **Solusi**: Locomotive Scroll kompatibel dengan modern browsers
- Untuk older browsers, fallback ke smooth scroll CSS

## 🎯 Features yang Dapat Ditambahkan di Masa Depan

1. **Dark/Light Mode Toggle**
   - Add theme switcher di navbar
   - localStorage untuk remember preference

2. **Project Modal/Lightbox**
   - Click project card untuk lihat detail lebih lanjut
   - GSAP animations untuk modal open/close

3. **Blog/Articles Section**
   - Tambah section untuk blog posts
   - Integrate dengan CMS atau static site generator

4. **Contact Form Integration**
   - Email service (Nodemailer, SendGrid, etc)
   - Form validation dengan Zod atau Yup

5. **Analytics & SEO**
   - Google Analytics integration
   - Meta tags optimization
   - Open Graph untuk social sharing

6. **WebGL Particle Effects**
   - Three.js untuk particle background
   - Mouse tracking untuk interactive effects

## 📝 Notes Penting

- Website ini menggunakan **Locomotive Scroll v5 alpha**, pastikan update ke stable versi jika tersedia
- **GSAP 3.12+** direkomendasikan untuk performance terbaik
- Semua animasi dirancang untuk **60fps** pada modern devices
- Mobile-first approach dengan progressive enhancement

## 📄 License

Project ini dapat digunakan untuk keperluan personal atau komersial. Silakan credit sumber jika dipublikasikan.

---

**Dibuat dengan ❤️ menggunakan GSAP, Locomotive Scroll, dan Spline 3D**

**Last Updated**: Desember 2025

