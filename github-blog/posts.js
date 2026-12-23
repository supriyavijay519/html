// Site configuration — edit these fields to personalize your GitHub Pages blog.
window.SITE_CONFIG = {
  brand: "LumaNotes",
  tagline: "Ideas, tutorials, and build logs published straight from GitHub.",
  author: "Your Name",
  authorRole: "Creator & Developer",
  authorInitials: "YN",
  githubUrl: "https://github.com/",
  location: "Built for GitHub Pages",
  emailPlaceholder: "you@example.com",
  copyrightHolder: "LumaNotes"
};

// Initial articles — use the "+ Write Post" button in the site to draft new posts
// and download an updated posts.js file to commit directly to your repository.
window.INITIAL_POSTS = [
  {
    id: "welcome-to-lumanotes",
    title: "Launching a Fast, Vibrant Blog with Plain HTML and GitHub Pages",
    excerpt: "How a small set of static files, intentional color gradients, and thoughtful typography can create a home for your writing with zero build step.",
    category: "Updates",
    date: "2026-12-23",
    readTime: 4,
    author: "Your Name",
    cover: "assets/hero.jpg",
    coverGradient: "linear-gradient(135deg, #ff6b6b 0%, #ffa94d 50%, #38bdf8 100%)",
    tags: ["github-pages", "html", "blogging"],
    featured: true,
    likes: 42,
    blocks: [
      {
        type: "p",
        text: "Starting a blog on GitHub should feel refreshing rather than heavy. You do not need a complex bundler, a database, or a dozen plugins just to publish an essay, share project updates, or document what you learned this week."
      },
      {
        type: "h2",
        text: "Why keep everything in plain static files?"
      },
      {
        type: "p",
        text: "A single HTML document paired with clean CSS and JavaScript loads quickly on every screen, works offline from your own folder, and deploys automatically whenever you push a commit to your repository."
      },
      {
        type: "ul",
        items: [
          "Edit site branding and articles in one readable file: posts.js.",
          "Draft and preview new posts right inside the browser using the Write Post button.",
          "Export an updated posts.js file and push it straight to GitHub when ready.",
          "Enjoy responsive layouts across phones, tablets, and desktop monitors."
        ]
      },
      {
        type: "quote",
        text: "The best publishing setup is the one that removes friction between having a clear thought and sharing a link."
      },
      {
        type: "h2",
        text: "Quick publishing rhythm"
      },
      {
        type: "code",
        lang: "bash",
        code: "git add .\ngit commit -m \"Add new blog post\"\ngit push origin main"
      },
      {
        type: "p",
        text: "Once GitHub Pages is turned on for your main branch, every push refreshes the live site in seconds. Replace this post with your own story anytime and make the space unmistakably yours."
      }
    ]
  },
  {
    id: "modern-css-gradients",
    title: "Crafting Luminous CSS Gradients That Still Feel Calm to Read",
    excerpt: "Practical recipes for blending warm coral, sunset amber, and cool sky hues without sacrificing text contrast or overwhelming your content.",
    category: "Design",
    date: "2026-12-18",
    readTime: 5,
    author: "Your Name",
    cover: "assets/css-gradients.jpg",
    coverGradient: "linear-gradient(135deg, #f97316 0%, #ec4899 50%, #06b6d4 100%)",
    tags: ["css", "color", "gradients"],
    featured: false,
    likes: 36,
    blocks: [
      {
        type: "p",
        text: "Vibrant gradients bring immediate warmth and energy to a page, yet they work best when anchored by generous whitespace and crisp reading surfaces. The secret is contrast control."
      },
      {
        type: "h2",
        text: "Layer soft tones with a neutral canvas"
      },
      {
        type: "p",
        text: "Instead of filling every panel with bright color, let gradients frame key moments: the hero card, call-to-action buttons, subtle ambient highlights, and the newsletter strip. Keep article paragraphs on a calm off-white or deep charcoal surface."
      },
      {
        type: "code",
        lang: "css",
        code: ":root {\n  --grad-sunset: linear-gradient(135deg, #ff5f6d 0%, #ff9966 48%, #f7b733 100%);\n  --grad-ocean: linear-gradient(135deg, #0ea5e9 0%, #14b8a6 55%, #34d399 100%);\n  --grad-aurora: linear-gradient(135deg, #f43f5e 0%, #fb923c 45%, #38bdf8 100%);\n}"
      },
      {
        type: "h2",
        text: "Protect readability over color"
      },
      {
        type: "p",
        text: "Whenever white text sits on top of a gradient or cover image, add a dark translucent scrim beneath the copy. That guarantees comfortable contrast on bright monitors and dim phones alike."
      }
    ]
  },
  {
    id: "publishing-on-github-pages",
    title: "From Local Folder to Live URL: A Calm GitHub Pages Checklist",
    excerpt: "Everything to double-check before pushing your static site—from relative asset paths and .nojekyll to custom metadata and social previews.",
    category: "Tutorials",
    date: "2026-12-12",
    readTime: 6,
    author: "Your Name",
    cover: "assets/github-pages.jpg",
    coverGradient: "linear-gradient(135deg, #0ea5e9 0%, #ec4899 55%, #fb923c 100%)",
    tags: ["git", "deployment", "checklist"],
    featured: false,
    likes: 29,
    blocks: [
      {
        type: "p",
        text: "GitHub Pages makes hosting static websites remarkably dependable. Still, a quick pre-flight check prevents the most common hiccups like broken image paths or missing page descriptions."
      },
      {
        type: "h2",
        text: "Five things to verify before you publish"
      },
      {
        type: "ul",
        items: [
          "Use relative paths such as assets/hero.jpg instead of leading slashes.",
          "Include an empty .nojekyll file so GitHub serves every file verbatim.",
          "Check your page title and meta description so shared links look crisp.",
          "Resize large images reasonably so mobile visitors get a fast first paint.",
          "Confirm your repository branch is set to main / root in Pages settings."
        ]
      },
      {
        type: "code",
        lang: "text",
        code: "Settings → Pages → Build and deployment\nSource: Deploy from a branch\nBranch: main / (root)"
      },
      {
        type: "p",
        text: "After saving, GitHub automatically gives you a shareable HTTPS link. From there, publishing a new post is just a matter of updating posts.js and committing."
      }
    ]
  },
  {
    id: "small-design-systems",
    title: "Building a Tiny Design System with Only CSS Variables",
    excerpt: "Spacing steps, type scales, corner radii, and elevation tokens that keep a personal blog cohesive as it grows from five posts to fifty.",
    category: "Design",
    date: "2026-12-06",
    readTime: 4,
    author: "Your Name",
    cover: "assets/design-systems.jpg",
    coverGradient: "linear-gradient(135deg, #14b8a6 0%, #f59e0b 52%, #fb7185 100%)",
    tags: ["design-tokens", "css", "ui"],
    featured: false,
    likes: 24,
    blocks: [
      {
        type: "p",
        text: "A design system does not need a thick handbook or a separate package. Defining a dozen semantic CSS custom properties at the top of your stylesheet gives every card, button, and modal the same quiet rhythm."
      },
      {
        type: "code",
        lang: "css",
        code: ":root {\n  --radius-sm: 10px;\n  --radius-md: 18px;\n  --radius-lg: 28px;\n  --space-section: clamp(2.5rem, 6vw, 4.5rem);\n  --font-display: 'Plus Jakarta Sans', system-ui, sans-serif;\n  --font-body: 'DM Sans', system-ui, sans-serif;\n}"
      },
      {
        type: "p",
        text: "When you decide to tweak your theme six months from now—maybe shifting from coral accents to ocean teal—changing three tokens updates the whole site consistently in one step."
      }
    ]
  },
  {
    id: "vanilla-js-interactions",
    title: "Keeping Interactive Features Light with Vanilla JavaScript",
    excerpt: "Search, topic filtering, bookmarks, reading progress, and local drafting—all built in clean modern JavaScript without external libraries.",
    category: "Engineering",
    date: "2026-11-29",
    readTime: 5,
    author: "Your Name",
    cover: "assets/js-craft.jpg",
    coverGradient: "linear-gradient(135deg, #0d9488 0%, #f97316 55%, #facc15 100%)",
    tags: ["javascript", "performance", "architecture"],
    featured: false,
    likes: 31,
    blocks: [
      {
        type: "p",
        text: "Modern browser APIs cover almost everything a content site needs. Native dialog patterns, localStorage persistence, URL hash deep links, and smooth CSS transitions make interactions snappy while keeping bundle weight tiny."
      },
      {
        type: "h2",
        text: "State stays predictable when rendered from one source"
      },
      {
        type: "p",
        text: "By treating the active topic filter, search query, sort mode, and saved bookmarks as a small state object, re-rendering the visible grid takes less than a millisecond and avoids tangled DOM bugs."
      },
      {
        type: "quote",
        text: "Simple code stays joyful to revisit months later when you only want to add a quick new idea."
      }
    ]
  },
  {
    id: "notes-on-writing-regularly",
    title: "Short Field Notes: Writing Posts People Actually Finish",
    excerpt: "Simple editorial habits for structuring updates, trimming rambling intros, and making technical or creative stories easy to scan.",
    category: "Notes",
    date: "2026-11-21",
    readTime: 3,
    author: "Your Name",
    cover: "assets/writing-notes.jpg",
    coverGradient: "linear-gradient(135deg, #fb7185 0%, #fbbf24 52%, #38bdf8 100%)",
    tags: ["writing", "habits", "notes"],
    featured: false,
    likes: 19,
    blocks: [
      {
        type: "p",
        text: "You do not need a two-thousand-word manifesto to hit publish. Some of the most helpful blog posts on the web are concise notes explaining one useful trick, one design choice, or one honest lesson."
      },
      {
        type: "ul",
        items: [
          "Open with the takeaway in the first two sentences.",
          "Break sections every three to four lines with clear subheadings.",
          "Show a small concrete snippet or example instead of abstract theory.",
          "Close with a gentle next step or link to something related."
        ]
      },
      {
        type: "p",
        text: "Publish smaller, publish sooner, and let your archive grow naturally over time."
      }
    ]
  }
];
