# Abdul Basit Ali — 3D Animated Developer Portfolio

Personal portfolio website for **Abdul Basit Ali**, BS Software Engineering student at **Punjab Tianjin University of Technology (PTUT)** and aspiring full-stack web developer based in Lahore, Pakistan.

Built strictly with **HTML5**, **CSS3**, **Vanilla JavaScript**, and **Three.js** (via CDN import map) — no React, Tailwind, Bootstrap, or build tools required to deploy.

---

## 1. Project File Structure

When exported/deployed as a standalone static site (e.g., GitHub Pages), place these files at the repository root:

```text
portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── main.js
│   ├── animations.js
│   └── three-scene.js
├── assets/
│   ├── profile.jpg
│   └── Basit_Ali_CV.pdf
└── README.md
```

*(In this workspace, `css/`, `js/`, and `assets/` live inside `public/` so the preview server serves them directly at `./css/style.css`, `./js/*.js`, and `./assets/*`.)*

---

## 2. Adding or Replacing Your Photograph and CV

Your uploaded photograph and CV are already placed at:

- `public/assets/profile.jpg` (studio portrait, displayed with natural aspect ratio and no stretching)
- `public/assets/Basit_Ali_CV.pdf` (downloaded by all **Download CV** buttons)

To update either file later, simply replace it using the exact same filename.

---

## 3. Running Locally (No npm Required)

Because `js/three-scene.js` uses an ES module import map, serve the folder over a tiny local HTTP server (rather than double-clicking `file://`):

```bash
# Option A: Python 3
python3 -m http.server 8000

# Option B: VS Code
# Install the "Live Server" extension, right-click index.html -> "Open with Live Server"
```

Then open `http://localhost:8000` in your browser. If WebGL or the CDN is unavailable, the site automatically renders a lightweight 2D orbital canvas fallback.

---

## 4. Configuring the Contact Form (FormSubmit.co)

The contact form includes full client-side validation, accessible error messages, loading state, and a working pre-filled `mailto:` fallback. It **never** shows a fake success message.

To turn on live email delivery for free with no API keys:

1. Open `public/js/main.js` (or `js/main.js` when standalone).
2. Find `CONTACT_CONFIG` near the top:
   ```js
   const CONTACT_CONFIG = {
     enabled: false,
     recipientEmail: 'basit12345ali678@gmail.com',
     formSubmitEndpoint: 'https://formsubmit.co/ajax/basit12345ali678@gmail.com',
   };
   ```
3. Change `enabled: false` to `enabled: true`.
4. Deploy the site, submit the form once, and click the confirmation email FormSubmit sends to `basit12345ali678@gmail.com`.

*(Note: After activating, you can optionally replace the email in `formSubmitEndpoint` with the random hash string FormSubmit gives you to keep your email out of the endpoint URL.)*

---

## 5. Deploying Free with GitHub Pages

1. Create a new public repository on GitHub (for example, `portfolio`).
2. Upload the standalone static files (`index.html`, `css/`, `js/`, `assets/`, `README.md`) to the root of the `main` branch.
3. Open the repository **Settings → Pages**.
4. Under **Source**, choose **Deploy from a branch**, select `main` and `/ (root)`, and click **Save**.
5. Your site will be live at `https://basit-11.github.io/portfolio/` within 1–2 minutes.

---

## 6. Testing Checklist

- [ ] Sticky navigation highlights the active section while scrolling
- [ ] Mobile hamburger menu opens, closes on link click, and closes on `Escape`
- [ ] All **Download CV** buttons download `assets/Basit_Ali_CV.pdf`
- [ ] GitHub, LinkedIn, Instagram, and `mailto:` links open the correct destinations
- [ ] Phone number is NOT publicly displayed on the page
- [ ] Skill category filter tabs (`All`, `Frontend`, `Framework`, `Backend`, `Database`) filter cards properly
- [ ] Project cards open the accessible detail modal and close on `Escape` or backdrop click
- [ ] Contact form shows inline validation errors for blank/invalid inputs
- [ ] Contact form shows the honest configuration notice + working pre-filled `mailto:` link until FormSubmit is enabled
- [ ] Interactive 3D Three.js centerpiece rotates smoothly, responds to mouse movement, pauses when hidden/off-screen, and falls back gracefully without WebGL
- [ ] No horizontal overflow on desktop, tablet, or mobile viewports
- [ ] `prefers-reduced-motion` reduces animations and keeps content immediately readable
