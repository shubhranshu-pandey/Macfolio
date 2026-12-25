# macOS Portfolio

A personal developer portfolio that looks and feels like a native macOS desktop environment. Built with React, TypeScript, Vite, and Framer Motion.

![Portfolio Preview](public/macosaboutme.png)

---

## Features

- **macOS desktop UI** — draggable windows with traffic-light controls, a Dock, and a top menu bar
- **Window manager** — open, close, minimize, maximize, and focus multiple apps at once
- **Resizable & draggable windows** — drag by the title bar, resize from the lower-right corner, double-click the title bar to zoom, restore to previous position
- **Spotlight** — click Search or press ⌘K / Ctrl+K to find apps, posts and links. Use the arrow keys and Enter to open a result.
- **Window menu** — switch apps, restore minimized windows or show the desktop.
- **Six built-in apps**
  - **About Me** — profile, skills, education, certifications
  - **Experience** — work history timeline with company logos
  - **Projects** — filterable project grid with detail overlays
  - **Resume** — view or download PDF from Google Drive
  - **Contact** — social links and an email shortcut
  - **Terminal** — interactive terminal with real commands (`help`, `whoami`, `cat`, `neofetch`, and more)
- **Neutral macOS Tahoe dark graphite** appearance inside every window — no purple UI wash
- **Wallpaper switcher** — choose a bundled wallpaper from Control Center or View. The selection is saved locally.
- **Fully responsive** — windows go full-screen on mobile viewports
- **Single config file** — all content (bio, jobs, projects, skills, links) lives in one place

---

## Tech Stack

| Layer      | Library / Tool                       |
| ---------- | ------------------------------------ |
| Framework  | React 18                             |
| Language   | TypeScript 5                         |
| Build tool | Vite 5                               |
| Styling    | Tailwind CSS 3 + inline style tokens |
| Animation  | Framer Motion 11                     |
| Icons      | Lucide React                         |
| Container  | Docker + Nginx (multi-stage)         |

---

## Getting Started

### Prerequisites

- Node.js 20+ and npm (a supported LTS release is recommended)

### Local development

```bash
# clone the repo
git clone https://github.com/shubhranshu-pandey/Macfolio.git
cd Macfolio

# install dependencies
npm ci

# start the dev server
npm run dev
```

Open `http://localhost:5173` in your browser.

### Production build

```bash
npm run build      # outputs to dist/
npm run preview    # serve the build locally
```

### Docker

Run these commands from the repository root with Docker running.

```bash
# build the image
docker build -t portfolio .

# run it
docker run -p 8080:80 portfolio
```

Then open `http://localhost:8080`.

---

## Customising the Content

**Everything is in one file: `src/config/portfolio.ts`**

No UI components need to be touched. Just edit the exported `portfolioConfig` object:

```ts
export const portfolioConfig: PortfolioConfig = {
  profile: {
    name: "Your Name",
    title: "Your Title",
    bio: "Short bio...",
    longBio: "Full bio...",
    location: "City, Country",
    email: "you@example.com",
    avatar: "/your-photo.jpg", // place the file in public/
    availableForWork: true,
  },
  socials: {
    github: "https://github.com/you",
    linkedin: "https://linkedin.com/in/you",
  },
  resume: {
    url: "https://drive.google.com/...",
    downloadUrl: "https://drive.usercontent.google.com/...",
    filename: "YourName_Resume.pdf",
  },
  experience: [
    /* ... */
  ],
  projects: [
    /* ... */
  ],
  skills: [
    /* ... */
  ],
  interests: [
    /* ... */
  ],
};
```

### Adding images

Drop image files into `public/` and reference them with a leading slash — e.g. `avatar: '/photo.jpg'`, `logo: '/company.png'`, `imageUrl: '/project-screenshot.png'`.

---

## Project Structure

```
portfolio/
├── public/                  # Static assets (images, wallpapers, icons)
├── src/
│   ├── components/
│   │   ├── apps/            # App windows (AboutApp, ExperienceApp, etc.)
│   │   ├── desktop/         # Desktop, Dock, TopBar, WelcomeBanner
│   │   ├── projects/        # ProjectCard component
│   │   └── window/          # Window chrome (Window, WindowHeader, AppShell, etc.)
│   ├── config/
│   │   └── portfolio.ts     # ← all your content goes here
│   ├── hooks/               # useClock, useWindowManager
│   ├── styles/
│   │   └── globals.css      # Tailwind base + shared component classes
│   ├── types/               # TypeScript interfaces
│   └── App.tsx
├── Dockerfile
├── nginx.conf
└── vite.config.ts
```

---

## Terminal Commands

The in-browser terminal supports:

| Command          | Description             |
| ---------------- | ----------------------- |
| `help`           | List all commands       |
| `blog` / `resume` | Blog and résumé URLs |
| `whoami`         | Name and title          |
| `ls`             | List portfolio sections |
| `cat about`      | Show bio                |
| `cat skills`     | List all skills         |
| `cat contact`    | Show contact details    |
| `cat projects`   | List all projects       |
| `cat exp`        | Show work experience    |
| `social`         | Social media links      |
| `neofetch`       | Fetch-style system info |
| `clear` / Ctrl+L | Clear the terminal      |

---

## License

MIT — feel free to fork and make it your own. A credit or a star is appreciated but not required.
