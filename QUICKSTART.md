# 🚀 Nexa Portfolio - Quick Start Guide

## ⚡ Mulai dalam 2 Menit!

### Step 1: Buka di Browser
```
http://localhost/portofolio
```
(Pastikan XAMPP Apache sudah running)

### Step 2: Test Animasi
- ✅ Preloader loading animation akan berjalan saat pertama kali load
- ✅ Scroll ke bawah untuk melihat hero section dengan Spline 3D
- ✅ Hover di project cards untuk melihat lift effect
- ✅ Click "Hire Me" button untuk smooth scroll ke contact section

### Step 3: Customization Cepat

#### Mengubah Warna Brand
Edit `css/style.css` baris 8-16:
```css
:root {
    --primary: #00d4ff;        /* Change ini ke warna Anda */
    --secondary: #7c3aed;
    --accent: #ff006e;
    /* ... */
}
```

#### Menambah Project Baru
Di `index.html`, cari section "<!-- Project 1 -->" dan duplikat block tersebut. Ubah:
- Gambar project path
- Judul dan deskripsi
- Tech stack tags

#### Mengubah Profile Name
Cari dan replace "Nexa" dengan nama Anda di:
1. `index.html` - heading Hero Section
2. `index.html` - navbar logo
3. `index.html` - footer

## 📱 Testing Responsivitas

Buka DevTools (F12) dan test di:
- iPhone 12 (390x844)
- iPad Pro (1024x1366)
- Desktop (1920x1080)

Semua layout otomatis menyesuaikan!

## 🎨 File Penting

| File | Fungsi |
|------|--------|
| `index.html` | Struktur konten |
| `css/style.css` | Styling & animasi dasar |
| `js/main.js` | GSAP & Locomotive Scroll |
| `assets/images/` | Gambar placeholder |

## 🔗 External Links yang Harus Diupdate

Cari dan replace di `index.html`:
- `hello@nexa.com` → Email Anda
- `#` di social icons → Link sosial media Anda
- `+1 (234) 567-890` → Nomor telepon Anda
- `https://my.spline.design/...` → URL Spline 3D Anda

## ⚙️ CDN Libraries Used

Semua CDN sudah included di `index.html`:
- GSAP 3.12.2
- Locomotive Scroll 5.0-alpha
- Phosphor Icons 2.0.2
- Inter Font dari Google Fonts

## 🎯 Fitur Utama

✅ **Preloader** - Loading animation sinematik  
✅ **Hero** - Spline 3D + animasi headline  
✅ **About** - Profile & skill grid  
✅ **Projects** - Glassmorphic cards dengan hover effect  
✅ **Contact** - Form + social links  
✅ **Footer** - Partikel glowing effect  
✅ **Mobile** - Hamburger menu & responsive  

## 🐛 Troubleshooting

**Q: Animasi tidak jalan?**  
A: Check DevTools console (F12) untuk error. Pastikan JavaScript enabled.

**Q: Spline tidak muncul?**  
A: Check URL Spline di `index.html` - harus publik & valid.

**Q: Mobile menu tidak berfungsi?**  
A: Pastikan `js/main.js` ter-load. Refresh page dengan Ctrl+Shift+R.

**Q: Scroll terasa lag?**  
A: Normal di localhost. Production akan lebih smooth. Reduce browser tabs.

## 📚 Dokumentasi Lengkap

Baca `README.md` untuk dokumentasi komprehensif tentang:
- Setup lengkap
- Architecture & best practices
- Animation strategies
- Deployment checklist

## 🎓 Advanced Features (Optional)

Untuk menambah animasi advanced, buka `js/advanced-animations.js`:
- Mouse tracking
- Custom cursor
- Text reveal
- 3D rotation
- Magnetic buttons
- Dan lebih banyak lagi!

## 📞 Need Help?

1. Check `README.md` untuk detailed guide
2. Review `DEPLOYMENT.html` untuk production checklist
3. Check browser console untuk error messages
4. Test di modern browser (Chrome, Firefox, Safari, Edge)

---

**Happy Coding! 🔥**

Jangan lupa untuk update links, images, dan content sesuai dengan portfolio Anda sendiri!
