# Developer Portfolio — The Engineer's Monolith

A minimalist, dark-first personal developer portfolio and interactive digital laboratory built with semantic HTML5, CSS Custom Properties, and modular Vanilla JavaScript (ES Modules). Designed with strict separation between data and UI so you can update projects, skills, and learning milestones without touching layout code.

---

## Key Features

- **Zero-Framework Architecture:** Pure HTML5, CSS3, and native ES Modules with no required build step or external runtime dependencies.
- **Data-Driven Content:** All personal info, projects, skills, and timeline entries live in [`src/data/`](./src/data/).
- **Dynamic Filtering:** Interactive category filtering for projects and maturity-status filtering (`Actively Used`, `Learning`, `Explored`) for skills.
- **Interactive Terminal Console:** Sandboxed command-line interface (`help`, `about`, `projects`, `skills`, `journey`, `status`, `contact`, `clear`) with keyboard history (`ArrowUp` / `ArrowDown`).
- **Accessible & Responsive:** WCAG-conscious contrast, keyboard `:focus-visible` rings, `prefers-reduced-motion` support, and mobile-first layouts.
- **Built-in Design System:** Includes a live token showcase at [`design-system/index.html`](./design-system/index.html), TypeScript tokens ([`design-system/tokens.ts`](./design-system/tokens.ts)), and a [`tailwind.preset.js`](./tailwind.preset.js).

---

## Project Structure

```text
.
├── design-system/                  # Core design tokens & visual styles
│   ├── tokens.css                  # Colors, typography, spacing, shadows, radii
│   ├── base.css                    # CSS reset, typography hierarchy, accessibility
│   ├── components.css              # Modular UI components & responsive rules
│   ├── motion.css                  # Keyframes, scroll-reveal & reduced-motion rules
│   ├── tokens.ts                   # Optional TypeScript token dictionary
│   └── index.html                  # Interactive design system showcase
│
├── src/
│   ├── data/                       # Content layer (Single Source of Truth)
│   │   ├── profile.js              # Identity, hero copy, status, social links, nav
│   │   ├── projects.js             # Project entries & categories
│   │   ├── skills.js               # Categorized skills & status filters
│   │   └── timeline.js             # Learning journey & changelog entries
│   │
│   ├── components/                 # Modular UI components
│   │   ├── Navigation.js           # Sticky navigation dock with scroll spy
│   │   ├── Hero.js                 # Hero section & current exploration panel
│   │   ├── About.js                # Narrative, focus matrix & operating tenets
│   │   ├── ProjectsSection.js      # Filterable projects grid
│   │   ├── ProjectCard.js          # Project card with blueprint fallback
│   │   ├── SkillsSection.js        # Skills matrix & status filter tabs
│   │   ├── TimelineSection.js      # Git-style learning timeline
│   │   ├── TerminalSection.js      # Sandboxed interactive CLI emulator
│   │   ├── Footer.js               # Social links & footer bar
│   │   └── SectionHeader.js        # Consistent numbered section headings
│   │
│   ├── utils/
│   │   └── motion.js               # IntersectionObserver scroll-reveal helper
│   │
│   └── app.js                      # Application entry point & section orchestrator
│
├── index.html                      # Main portfolio entry point
├── tailwind.preset.js              # Optional Tailwind CSS preset
├── .gitignore                      # Git ignore rules
└── README.md                       # Project documentation
```

---

## Getting Started (Setup & Development)

### Prerequisites
- A modern web browser (Chrome, Firefox, Edge, or Safari)
- A local HTTP server (required because the project uses native `<script type="module">` imports, which browsers block over `file://` URLs)

### 1. Clone the Repository
```bash
git clone https://github.com/<your-username>/<your-repo-name>.git
cd <your-repo-name>
```

### 2. Run Locally
Choose any one of the following methods to serve the project locally:

- **Using Python (built into most systems):**
  ```bash
  python -m http.server 3000
  ```
  Then open `http://localhost:3000` in your browser.

- **Using Node.js (`npx`):**
  ```bash
  npx serve .
  ```

- **Using VS Code:**
  Install the **Live Server** extension, right-click [`index.html`](./index.html), and select **Open with Live Server**.

### 3. Preview the Design System
While your local server is running, visit `/design-system/index.html` to inspect all color tokens, typography scales, buttons, badges, and card states.

---

## Customizing Your Content

You do not need to edit HTML or CSS to update your portfolio content:

1. **Profile & Social Links:** Edit [`src/data/profile.js`](./src/data/profile.js) to replace `[Your Name]`, `[your-username]`, and placeholder links with your real details.
2. **Projects:** Edit [`src/data/projects.js`](./src/data/projects.js) to add or update projects:
   ```javascript
   {
     id: "my-project",
     title: "Project Title",
     category: "Python & Automation", // Matches projectCategories
     status: "Completed",             // "Completed" | "In Progress" | "Experimental"
     description: "Concise overview of what you built and why.",
     tags: ["Python", "CLI"],
     image: null,                     // Path to screenshot or null for schematic fallback
     links: {
       github: "https://github.com/<your-username>/<repo>",
       live: null
     },
     featured: true,
     version: "v1.0"
   }
   ```
3. **Skills:** Edit [`src/data/skills.js`](./src/data/skills.js) to update categories, technologies, and statuses (`Actively Used`, `Learning`, `Explored`).
4. **Learning Journey:** Edit [`src/data/timeline.js`](./src/data/timeline.js) to log new milestones.

---

## Build Instructions

**No build step is required.**  
This project runs directly in the browser using standard HTML5, CSS3, and ES Modules. There is no bundler, transpiler, or `package.json` dependency tree to install or compile.

*(Optional)* If you later migrate the project into a Tailwind CSS or TypeScript setup, [`tailwind.preset.js`](./tailwind.preset.js) and [`design-system/tokens.ts`](./design-system/tokens.ts) are included for reference.

---

## Deployment

Because the site is 100% static, you can deploy the root directory directly to any static hosting provider:

### GitHub Pages
1. Push your repository to GitHub.
2. Go to your repository **Settings → Pages**.
3. Under **Build and deployment → Source**, select **Deploy from a branch**.
4. Choose `main` and `/ (root)`, then click **Save**.
5. Your portfolio will be live at `https://<your-username>.github.io/<your-repo-name>/`.

### Netlify / Vercel / Cloudflare Pages
1. Connect your GitHub repository.
2. Leave the **Build command** empty (or set to none).
3. Set the **Publish / Output directory** to `.` (root).
4. Deploy.
