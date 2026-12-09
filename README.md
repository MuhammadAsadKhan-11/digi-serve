# 🌐 DigiServe — Digital Services Website

<div align="center">

![DigiServe Banner](https://img.shields.io/badge/DigiServe-Digital%20Services-6C63FF?style=for-the-badge&logo=googlechrome&logoColor=white)

[![Live Demo](https://img.shields.io/badge/Live-Demo-brightgreen?style=flat-square)](https://your-site.netlify.app)
[![Deployed on Netlify](https://img.shields.io/badge/Deployed%20on-Netlify-00C7B7?style=flat-square&logo=netlify&logoColor=white)]()
[![Responsive](https://img.shields.io/badge/Design-Fully%20Responsive-blue?style=flat-square)]()
[![React](https://img.shields.io/badge/React-Vite-61DAFB?style=flat-square&logo=react&logoColor=black)]()
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)]()

**A modern, fast, and fully responsive website that presents digital services clearly and turns visitors into inquiries.**

[Live Demo](https://your-site.netlify.app) • [Features](#-features) • [Screenshots](#-screenshots) • [Tech Stack](#-tech-stack) • [Getting Started](#-getting-started) • [Deployment](#-deployment)

</div>

---

## 📌 Table of Contents

- [Overview](#-overview)
- [Live Demo](#-live-demo)
- [Features](#-features)
- [Screenshots](#-screenshots)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [Contact Form Setup](#-contact-form-setup)
- [Deployment](#-deployment)
- [Performance & SEO](#-performance--seo)
- [Browser Support](#-browser-support)
- [Roadmap](#-roadmap)
- [Contributing](#-contributing)
- [Author](#-author)

---

## 🔍 Overview

**DigiServe** is a business-focused website built to showcase digital services in a clean, professional, and user-friendly way. It is designed with one goal in mind: **help businesses get found, build trust, and receive inquiries**.

The site is mobile-first, loads quickly, and guides visitors through a clear journey: understand the services, see the value, and get in touch.

**Who is it for?**
- Businesses looking to present their digital services online
- Clients who want a quick, trustworthy first impression
- Developers who want a clean base project for a service-based website

---

## 🚀 Live Demo

🔗 **Website:** [https://your-site.netlify.app](https://your-site.netlify.app)

💻 **Repository:** [github.com/MuhammadAsadKhan-11/digi-serve](https://github.com/MuhammadAsadKhan-11/digi-serve)

---

## ✨ Features

### 🎨 Design & User Experience
- **Fully responsive** layout for mobile, tablet, and desktop
- Clean, modern, and professional UI
- Clear navigation and a simple user journey
- Consistent typography, color palette, and spacing
- Smooth scrolling and subtle animations

### 📄 Key Sections
- **Hero** — strong headline and call-to-action
- **Services** — clear presentation of what is offered
- **About** — who is behind the business and why to trust them
- **Why Choose Us / Process** — how the service works
- **Testimonials / Portfolio** — social proof and sample work
- **Contact** — easy way to reach out

### 📬 Working Contact Form
- Validated form fields (name, email, message)
- Submissions delivered to the owner's inbox
- Spam protection
- Friendly success and error messages

### ⚙️ Developer Experience
- Version control with **Git & GitHub**
- **Continuous deployment** on Netlify (every push goes live automatically)
- Secrets handled with environment variables, never committed to the repo

---

## 📸 Screenshots

### 🖥️ Desktop

<p align="center">
  <img src="screenshots/home.png" width="48%" alt="Home Page" />
  <img src="screenshots/services.png" width="48%" alt="Services Section" />
</p>

<p align="center">
  <img src="screenshots/about.png" width="48%" alt="About Section" />
  <img src="screenshots/contact.png" width="48%" alt="Contact Page" />
</p>

### 📱 Mobile

<p align="center">
  <img src="screenshots/mobile-home.png" width="22%" alt="Mobile Home" />
  <img src="screenshots/mobile-services.png" width="22%" alt="Mobile Services" />
  <img src="screenshots/mobile-contact.png" width="22%" alt="Mobile Contact" />
</p>

> 💡 Replace the file names above with the actual files in your `screenshots/` folder (names are case-sensitive on GitHub, and avoid spaces).

---

## 🛠 Tech Stack

> Update this table to match exactly what you used.

| Category | Technology |
|---|---|
| Frontend | React (Vite) / HTML5 / CSS3 / JavaScript |
| Styling | CSS3 / Tailwind CSS / CSS Modules |
| Contact Form | Netlify Forms / EmailJS |
| Version Control | Git & GitHub |
| Hosting & CI/CD | Netlify |

---

## 📁 Project Structure

> Adjust to match your actual folders.

```
digi-serve/
│
├── 📁 public/                  # Static assets (favicon, images)
│
├── 📁 src/
│   ├── 📁 components/          # Reusable UI components
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── Services.jsx
│   │   ├── About.jsx
│   │   ├── Testimonials.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── 📁 assets/              # Images, icons, fonts
│   ├── 📁 styles/              # CSS files
│   ├── App.jsx                 # Main app component
│   └── main.jsx                # Entry point
│
├── 📁 screenshots/             # Screenshots used in this README
│
├── .env.example                # Example environment variables
├── .gitignore                  # Files ignored by Git (includes .env)
├── index.html
├── package.json
└── README.md
```

---

## 🏁 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org) v18 or higher
- npm (comes with Node.js)
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/MuhammadAsadKhan-11/digi-serve.git
cd digi-serve
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Environment Variables

Copy the example file and fill in your own values:

```bash
cp .env.example .env
```

On Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

### 4. Run the Development Server

```bash
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

### 5. Build for Production

```bash
npm run build
npm run preview
```

---

## 🔑 Environment Variables

Create a `.env` file in the project root. **Never commit this file.**

```env
# Example: contact form provider keys (only if you use EmailJS or similar)
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

| Variable | Description |
|---|---|
| `VITE_EMAILJS_SERVICE_ID` | Email service ID from your provider |
| `VITE_EMAILJS_TEMPLATE_ID` | Email template ID |
| `VITE_EMAILJS_PUBLIC_KEY` | Public key for the email service |

> ⚠️ In Vite projects, variables must start with `VITE_` to be available in the browser. Remember that anything exposed to the browser is visible to visitors, so never place private secrets in frontend environment variables.

Make sure `.gitignore` contains:

```
.env
.env.*
!.env.example
node_modules/
dist/
```

---

## 📬 Contact Form Setup

The contact form can be handled in one of two ways.

### Option A: Netlify Forms (no backend needed)

```html
<form name="contact" method="POST" data-netlify="true" netlify-honeypot="bot-field">
  <input type="hidden" name="form-name" value="contact" />
  <p hidden><label>Don't fill this out: <input name="bot-field" /></label></p>

  <input type="text" name="name" placeholder="Your Name" required />
  <input type="email" name="email" placeholder="Your Email" required />
  <textarea name="message" placeholder="Your Message" required></textarea>
  <button type="submit">Send Message</button>
</form>
```

After deployment:
1. Open the Netlify dashboard → **Forms** to view submissions
2. Go to **Site configuration → Forms → Form notifications** to receive emails

> For React/Vite projects, also add a hidden copy of the form to `index.html` so Netlify can detect it at build time.

### Option B: EmailJS

1. Create an account at [emailjs.com](https://www.emailjs.com)
2. Add an email service and a template
3. Put the IDs and public key in your `.env`
4. Add the same variables in Netlify (see Deployment below)

---

## ☁️ Deployment

The site is deployed on **Netlify** and connected to this GitHub repository, so every push to `main` is deployed automatically.

### Deploy via GitHub (recommended)

1. Push your code to GitHub
2. Log in to [Netlify](https://netlify.com) → **Add new site → Import an existing project**
3. Choose GitHub and select the `digi-serve` repository
4. Set the build settings:

| Setting | React / Vite | Plain HTML |
|---|---|---|
| Build command | `npm run build` | *(leave empty)* |
| Publish directory | `dist` | `.` |

5. Add your environment variables under **Site configuration → Environment variables**
6. Click **Deploy site**

### Redeploying After Changes

```bash
git add .
git commit -m "Describe your changes"
git push origin main
```

Netlify will build and publish the new version automatically. You can follow progress and logs under the **Deploys** tab.

### Deploy via Netlify CLI (optional)

```bash
npm install -g netlify-cli
netlify login
netlify link
netlify deploy --prod
```

### Single-Page App Routing

If the site uses client-side routing, add a `public/_redirects` file containing:

```
/*    /index.html   200
```

---

## ⚡ Performance & SEO

- Optimized, compressed images
- Lazy loading for images below the fold
- Minified and bundled assets in production builds
- Semantic HTML with proper heading structure
- Meta tags: title, description, and Open Graph tags for link previews
- Mobile-friendly viewport configuration
- Accessible markup: alt text, labels, sufficient color contrast

**Tip:** Run [Google Lighthouse](https://developers.google.com/web/tools/lighthouse) from Chrome DevTools to check performance, accessibility, best practices, and SEO scores.

---

## 🌍 Browser Support

| Browser | Supported |
|---|---|
| Chrome (latest) | ✅ |
| Firefox (latest) | ✅ |
| Safari (latest) | ✅ |
| Edge (latest) | ✅ |
| Mobile browsers | ✅ |

---

## 🗺 Roadmap

- [ ] Add a blog section
- [ ] Add dark mode
- [ ] Multi-language support
- [ ] Add a pricing/packages section
- [ ] Connect analytics (e.g., Google Analytics or Plausible)
- [ ] Add live chat or WhatsApp button

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome.

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature-name`
3. Commit your changes: `git commit -m "Add: your feature description"`
4. Push the branch: `git push origin feature/your-feature-name`
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

**Muhammad Asad Khan**
AI/ML Engineer & Full-Stack Developer

[![GitHub](https://img.shields.io/badge/GitHub-MuhammadAsadKhan--11-181717?style=flat-square&logo=github)](https://github.com/MuhammadAsadKhan-11)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0077B5?style=flat-square&logo=linkedin)](https://www.linkedin.com/in/your-profile)

---

<div align="center">

⭐ If you like this project, consider giving it a star on GitHub!

</div>
