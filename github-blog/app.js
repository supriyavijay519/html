(() => {
  const STORAGE_KEYS = {
    theme: "lumanotes_theme",
    bookmarks: "lumanotes_bookmarks",
    likes: "lumanotes_likes",
    customPosts: "lumanotes_custom_posts",
    subscribers: "lumanotes_subscribers"
  };

  const GRADIENT_PRESETS = [
    "linear-gradient(135deg, #ff5873 0%, #ff8c42 48%, #f5b73b 100%)",
    "linear-gradient(135deg, #0ea5e9 0%, #14b8a6 52%, #facc15 100%)",
    "linear-gradient(135deg, #ec4899 0%, #fb7185 45%, #38bdf8 100%)",
    "linear-gradient(135deg, #f97316 0%, #ef4444 48%, #fb7185 100%)",
    "linear-gradient(135deg, #06b6d4 0%, #0ea5e9 52%, #fb923c 100%)"
  ];

  const config = window.SITE_CONFIG || {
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

  const readJson = (key, fallback) => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  };

  const writeJson = (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  };

  const customPosts = readJson(STORAGE_KEYS.customPosts, []);
  const allPosts = [...customPosts, ...(window.INITIAL_POSTS || [])];

  const state = {
    activeTopic: "All",
    search: "",
    sort: "newest",
    onlySaved: false,
    bookmarks: new Set(readJson(STORAGE_KEYS.bookmarks, [])),
    likedPosts: new Set(readJson(STORAGE_KEYS.likes, [])),
    selectedGradient: GRADIENT_PRESETS[0],
    currentPostId: null
  };

  const el = {
    brandName: document.getElementById("brandName"),
    siteTagline: document.getElementById("siteTagline"),
    authorInitials: document.getElementById("authorInitials"),
    authorName: document.getElementById("authorName"),
    authorRole: document.getElementById("authorRole"),
    githubLink: document.getElementById("githubLink"),
    footerCopyright: document.getElementById("footerCopyright"),
    newsletterEmail: document.getElementById("newsletterEmail"),
    newsletterForm: document.getElementById("newsletterForm"),
    newsletterNote: document.getElementById("newsletterNote"),
    statPosts: document.getElementById("statPosts"),
    statSaved: document.getElementById("statSaved"),
    statLikes: document.getElementById("statLikes"),
    featuredCard: document.getElementById("featuredCard"),
    featuredImg: document.getElementById("featuredImg"),
    featuredCategory: document.getElementById("featuredCategory"),
    featuredDate: document.getElementById("featuredDate"),
    featuredReadTime: document.getElementById("featuredReadTime"),
    featuredTitle: document.getElementById("featuredTitle"),
    featuredExcerpt: document.getElementById("featuredExcerpt"),
    featuredBookmarkBtn: document.getElementById("featuredBookmarkBtn"),
    topicPills: document.getElementById("topicPills"),
    searchInput: document.getElementById("searchInput"),
    sortSelect: document.getElementById("sortSelect"),
    bookmarksFilterBtn: document.getElementById("bookmarksFilterBtn"),
    resultsCount: document.getElementById("resultsCount"),
    resetFiltersBtn: document.getElementById("resetFiltersBtn"),
    postsGrid: document.getElementById("postsGrid"),
    themeToggleBtn: document.getElementById("themeToggleBtn"),
    themeIconSun: document.getElementById("themeIconSun"),
    themeIconMoon: document.getElementById("themeIconMoon"),
    exportPostsBtn: document.getElementById("exportPostsBtn"),
    readerModal: document.getElementById("readerModal"),
    readerPanel: document.getElementById("readerPanel"),
    readerProgressBar: document.getElementById("readerProgressBar"),
    readerCategoryBadge: document.getElementById("readerCategoryBadge"),
    readerHero: document.getElementById("readerHero"),
    readerTitle: document.getElementById("readerTitle"),
    readerByline: document.getElementById("readerByline"),
    readerBody: document.getElementById("readerBody"),
    readerTags: document.getElementById("readerTags"),
    readerNav: document.getElementById("readerNav"),
    readerLikeBtn: document.getElementById("readerLikeBtn"),
    readerBookmarkBtn: document.getElementById("readerBookmarkBtn"),
    readerShareBtn: document.getElementById("readerShareBtn"),
    readerCloseBtn: document.getElementById("readerCloseBtn"),
    openComposerBtn: document.getElementById("openComposerBtn"),
    composerModal: document.getElementById("composerModal"),
    composerCloseBtn: document.getElementById("composerCloseBtn"),
    composerCancelBtn: document.getElementById("composerCancelBtn"),
    composerExportBtn: document.getElementById("composerExportBtn"),
    composerForm: document.getElementById("composerForm"),
    postTitleInput: document.getElementById("postTitleInput"),
    postCategoryInput: document.getElementById("postCategoryInput"),
    postTagsInput: document.getElementById("postTagsInput"),
    postExcerptInput: document.getElementById("postExcerptInput"),
    postCoverInput: document.getElementById("postCoverInput"),
    postBodyInput: document.getElementById("postBodyInput"),
    gradientSwatches: document.getElementById("gradientSwatches"),
    toastContainer: document.getElementById("toastContainer")
  };

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function sanitizeUrl(url) {
    const trimmed = String(url ?? "").trim();
    if (!trimmed) return "";
    if (/^(https?:\/\/|assets\/|\.\/)/i.test(trimmed)) return trimmed;
    if (/^[a-zA-Z0-9_\-./]+\.(png|jpe?g|webp|gif|svg)$/i.test(trimmed)) return trimmed;
    return "";
  }

  function formatDate(isoDate) {
    const parsed = new Date(`${isoDate}T00:00:00`);
    if (Number.isNaN(parsed.getTime())) return isoDate;
    return parsed.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric"
    });
  }

  function getLikeCount(post) {
    return (Number(post.likes) || 0) + (state.likedPosts.has(post.id) ? 1 : 0);
  }

  function getFeaturedPost() {
    return allPosts.find((p) => p.featured) || allPosts[0];
  }

  function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    el.toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(8px)";
      toast.style.transition = "all 0.2s ease";
      setTimeout(() => toast.remove(), 220);
    }, 2600);
  }

  function applyTheme(theme) {
    const resolved = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", resolved);
    try {
      localStorage.setItem(STORAGE_KEYS.theme, resolved);
    } catch {
      // ignore
    }
  }

  function initTheme() {
    let saved = null;
    try {
      saved = localStorage.getItem(STORAGE_KEYS.theme);
    } catch {
      saved = null;
    }
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyTheme(saved || (prefersDark ? "dark" : "light"));
  }

  function hydrateSiteConfig() {
    el.brandName.textContent = config.brand;
    el.siteTagline.textContent = config.tagline;
    el.authorInitials.textContent = config.authorInitials;
    el.authorName.textContent = config.author;
    el.authorRole.textContent = `${config.authorRole} · ${config.location}`;
    el.githubLink.href = config.githubUrl;
    el.newsletterEmail.placeholder = config.emailPlaceholder;
    const year = new Date().getFullYear();
    el.footerCopyright.innerHTML = `&copy; ${year} ${escapeHtml(config.copyrightHolder)}. Published with GitHub Pages.`;
    document.title = `${config.brand} — Ideas, Tutorials & Build Logs`;
  }

  function renderStats() {
    const totalLikes = allPosts.reduce((sum, p) => sum + getLikeCount(p), 0);
    el.statPosts.textContent = String(allPosts.length);
    el.statSaved.textContent = String(state.bookmarks.size);
    el.statLikes.textContent = String(totalLikes);
  }

  function renderFeatured() {
    const post = getFeaturedPost();
    if (!post) return;
    const coverUrl = sanitizeUrl(post.cover);
    if (coverUrl) {
      el.featuredImg.src = coverUrl;
      el.featuredImg.alt = post.title;
      el.featuredImg.hidden = false;
    } else {
      el.featuredImg.hidden = true;
    }
    el.featuredCard.style.background = post.coverGradient || GRADIENT_PRESETS[0];
    el.featuredCategory.textContent = post.category;
    el.featuredDate.textContent = formatDate(post.date);
    el.featuredReadTime.textContent = `${post.readTime} min read`;
    el.featuredTitle.textContent = post.title;
    el.featuredExcerpt.textContent = post.excerpt;
    el.featuredBookmarkBtn.textContent = state.bookmarks.has(post.id) ? "Saved" : "Save for later";
  }

  function renderTopics() {
    const categories = ["All", ...new Set(allPosts.map((p) => p.category))];
    el.topicPills.innerHTML = categories
      .map((cat) => {
        const isActive = state.activeTopic === cat && !state.onlySaved;
        return `<button type="button" class="pill${isActive ? " active" : ""}" role="tab" aria-selected="${isActive}" data-topic="${escapeHtml(cat)}">${escapeHtml(cat)}</button>`;
      })
      .join("");
  }

  function getFilteredPosts() {
    const q = state.search.trim().toLowerCase();
    const list = allPosts.filter((post) => {
      if (state.onlySaved && !state.bookmarks.has(post.id)) return false;
      if (state.activeTopic !== "All" && post.category !== state.activeTopic) return false;
      if (!q) return true;
      const hay = [
        post.title,
        post.excerpt,
        post.category,
        ...(post.tags || [])
      ].join(" ").toLowerCase();
      return hay.includes(q);
    });

    if (state.sort === "popular") {
      list.sort((a, b) => getLikeCount(b) - getLikeCount(a));
    } else if (state.sort === "shortest") {
      list.sort((a, b) => a.readTime - b.readTime);
    } else {
      list.sort((a, b) => new Date(b.date) - new Date(a.date));
    }
    return list;
  }

  function renderPosts() {
    const filtered = getFilteredPosts();
    const hasActiveFilter = state.activeTopic !== "All" || state.search.trim() !== "" || state.onlySaved;

    if (state.onlySaved) {
      el.resultsCount.textContent = `Showing ${filtered.length} saved article${filtered.length === 1 ? "" : "s"}`;
    } else {
      el.resultsCount.textContent = `Showing ${filtered.length} article${filtered.length === 1 ? "" : "s"}`;
    }
    el.resetFiltersBtn.hidden = !hasActiveFilter;

    if (!filtered.length) {
      el.postsGrid.innerHTML = `
        <div class="empty-state">
          <h3>No matching articles</h3>
          <p>${state.onlySaved ? "Bookmark an article to keep it handy in this list." : "Try a different topic or search term."}</p>
          <button type="button" class="btn btn-primary" id="emptyResetBtn">Show all articles</button>
        </div>
      `;
      const btn = document.getElementById("emptyResetBtn");
      if (btn) btn.addEventListener("click", resetFilters);
      return;
    }

    el.postsGrid.innerHTML = filtered
      .map((post, idx) => {
        const coverUrl = sanitizeUrl(post.cover);
        const liked = state.likedPosts.has(post.id);
        const saved = state.bookmarks.has(post.id);
        const coverHtml = coverUrl
          ? `<img class="card-cover-img" src="${escapeHtml(coverUrl)}" alt="${escapeHtml(post.title)}" loading="lazy" />`
          : `<div class="card-cover-fallback" style="background: ${escapeHtml(post.coverGradient || GRADIENT_PRESETS[0])}">${escapeHtml(post.category)}</div>`;

        return `
          <article class="post-card" style="animation-delay: ${Math.min(idx * 45, 240)}ms" data-post-id="${escapeHtml(post.id)}">
            <div class="card-cover-wrap" data-open-post="${escapeHtml(post.id)}">
              ${coverHtml}
            </div>
            <div class="card-body">
              <div class="card-meta-top">
                <span class="category-tag" data-cat="${escapeHtml(post.category)}">${escapeHtml(post.category)}</span>
                <span class="card-readtime">${post.readTime} min read</span>
              </div>
              <h3 class="card-title" data-open-post="${escapeHtml(post.id)}">${escapeHtml(post.title)}</h3>
              <p class="card-excerpt">${escapeHtml(post.excerpt)}</p>
              <div class="card-footer">
                <span class="card-date">${escapeHtml(formatDate(post.date))}</span>
                <div class="card-actions">
                  <button type="button" class="action-chip${liked ? " is-active" : ""}" data-like-post="${escapeHtml(post.id)}" aria-label="${liked ? "Remove like" : "Like post"}" aria-pressed="${liked}">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="${liked ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                    </svg>
                    <span>${getLikeCount(post)}</span>
                  </button>
                  <button type="button" class="action-chip${saved ? " is-active" : ""}" data-bookmark-post="${escapeHtml(post.id)}" aria-label="${saved ? "Remove bookmark" : "Bookmark post"}" aria-pressed="${saved}">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="${saved ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderBlocks(blocks) {
    return (blocks || [])
      .map((block) => {
        if (block.type === "h2") {
          return `<h3>${escapeHtml(block.text)}</h3>`;
        }
        if (block.type === "quote") {
          return `<blockquote>${escapeHtml(block.text)}</blockquote>`;
        }
        if (block.type === "ul") {
          const items = (block.items || []).map((i) => `<li>${escapeHtml(i)}</li>`).join("");
          return `<ul>${items}</ul>`;
        }
        if (block.type === "code") {
          const lang = escapeHtml(block.lang || "text");
          const code = escapeHtml(block.code || "");
          return `
            <div class="code-block">
              <div class="code-header">
                <span>${lang}</span>
                <button type="button" class="copy-code-btn" data-copy-code="${escapeHtml(block.code || "")}">Copy</button>
              </div>
              <pre><code>${code}</code></pre>
            </div>
          `;
        }
        return `<p>${escapeHtml(block.text)}</p>`;
      })
      .join("");
  }

  function updateReaderActionButtons(postId) {
    const liked = state.likedPosts.has(postId);
    const saved = state.bookmarks.has(postId);
    el.readerLikeBtn.classList.toggle("active", liked);
    el.readerLikeBtn.setAttribute("aria-pressed", String(liked));
    el.readerLikeBtn.querySelector("svg").setAttribute("fill", liked ? "currentColor" : "none");

    el.readerBookmarkBtn.classList.toggle("active", saved);
    el.readerBookmarkBtn.setAttribute("aria-pressed", String(saved));
    el.readerBookmarkBtn.querySelector("svg").setAttribute("fill", saved ? "currentColor" : "none");
  }

  function openReader(postId) {
    const idx = allPosts.findIndex((p) => p.id === postId);
    if (idx === -1) return;
    const post = allPosts[idx];
    state.currentPostId = post.id;

    el.readerCategoryBadge.textContent = post.category;
    el.readerCategoryBadge.setAttribute("data-cat", post.category);
    el.readerTitle.textContent = post.title;
    el.readerByline.innerHTML = `
      <span>By <strong>${escapeHtml(post.author || config.author)}</strong></span>
      <span aria-hidden="true">·</span>
      <span>${escapeHtml(formatDate(post.date))}</span>
      <span aria-hidden="true">·</span>
      <span>${post.readTime} min read</span>
      <span aria-hidden="true">·</span>
      <span id="readerLikeCount">${getLikeCount(post)} likes</span>
    `;

    const coverUrl = sanitizeUrl(post.cover);
    el.readerHero.innerHTML = coverUrl
      ? `<img class="article-hero-img" src="${escapeHtml(coverUrl)}" alt="${escapeHtml(post.title)}" />`
      : `<div class="article-hero-fallback" style="background: ${escapeHtml(post.coverGradient || GRADIENT_PRESETS[0])}">${escapeHtml(post.category)}</div>`;

    el.readerBody.innerHTML = renderBlocks(post.blocks);
    el.readerTags.innerHTML = (post.tags || [])
      .map((t) => `<span class="tag-chip">#${escapeHtml(t)}</span>`)
      .join("");

    const prevPost = allPosts[idx + 1];
    const nextPost = allPosts[idx - 1];
    el.readerNav.innerHTML = `
      <div>
        ${prevPost ? `<button type="button" class="article-nav-btn" data-open-post="${escapeHtml(prevPost.id)}"><small>&larr; Previous</small><strong>${escapeHtml(prevPost.title)}</strong></button>` : ""}
      </div>
      <div>
        ${nextPost ? `<button type="button" class="article-nav-btn next" data-open-post="${escapeHtml(nextPost.id)}"><small>Next &rarr;</small><strong>${escapeHtml(nextPost.title)}</strong></button>` : ""}
      </div>
    `;

    updateReaderActionButtons(post.id);
    el.readerModal.hidden = false;
    requestAnimationFrame(() => el.readerModal.classList.add("is-open"));
    document.body.classList.add("modal-open");
    el.readerPanel.scrollTop = 0;
    el.readerProgressBar.style.width = "0%";
    window.history.replaceState(null, "", `#post=${encodeURIComponent(post.id)}`);
  }

  function closeReader() {
    el.readerModal.classList.remove("is-open");
    setTimeout(() => {
      el.readerModal.hidden = true;
    }, 220);
    if (el.composerModal.hidden) {
      document.body.classList.remove("modal-open");
    }
    state.currentPostId = null;
    if (window.location.hash.startsWith("#post=")) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  }

  function openComposer() {
    el.composerModal.hidden = false;
    requestAnimationFrame(() => el.composerModal.classList.add("is-open"));
    document.body.classList.add("modal-open");
    el.postTitleInput.focus();
  }

  function closeComposer() {
    el.composerModal.classList.remove("is-open");
    setTimeout(() => {
      el.composerModal.hidden = true;
    }, 220);
    if (el.readerModal.hidden) {
      document.body.classList.remove("modal-open");
    }
  }

  function toggleBookmark(postId) {
    if (state.bookmarks.has(postId)) {
      state.bookmarks.delete(postId);
      showToast("Removed from saved articles");
    } else {
      state.bookmarks.add(postId);
      showToast("Saved for later");
    }
    writeJson(STORAGE_KEYS.bookmarks, [...state.bookmarks]);
    renderFeatured();
    renderPosts();
    renderStats();
    if (state.currentPostId === postId) {
      updateReaderActionButtons(postId);
    }
  }

  function toggleLike(postId) {
    if (state.likedPosts.has(postId)) {
      state.likedPosts.delete(postId);
    } else {
      state.likedPosts.add(postId);
    }
    writeJson(STORAGE_KEYS.likes, [...state.likedPosts]);
    renderPosts();
    renderStats();
    if (state.currentPostId === postId) {
      updateReaderActionButtons(postId);
      const post = allPosts.find((p) => p.id === postId);
      const countEl = document.getElementById("readerLikeCount");
      if (post && countEl) countEl.textContent = `${getLikeCount(post)} likes`;
    }
  }

  function resetFilters() {
    state.activeTopic = "All";
    state.search = "";
    state.onlySaved = false;
    el.searchInput.value = "";
    el.bookmarksFilterBtn.classList.remove("active");
    el.bookmarksFilterBtn.setAttribute("aria-pressed", "false");
    renderTopics();
    renderPosts();
  }

  function parseMarkdownToBlocks(raw) {
    const sections = String(raw || "")
      .replace(/\r\n/g, "\n")
      .split(/\n{2,}/)
      .map((s) => s.trim())
      .filter(Boolean);

    return sections.map((section) => {
      if (section.startsWith("## ")) {
        return { type: "h2", text: section.slice(3).trim() };
      }
      if (section.startsWith("> ")) {
        return { type: "quote", text: section.slice(2).trim() };
      }
      if (section.split("\n").every((line) => line.trim().startsWith("- "))) {
        return {
          type: "ul",
          items: section.split("\n").map((line) => line.trim().slice(2).trim())
        };
      }
      return { type: "p", text: section.replace(/\n/g, " ") };
    });
  }

  function renderGradientSwatches() {
    el.gradientSwatches.innerHTML = GRADIENT_PRESETS
      .map((grad, idx) => `
        <button
          type="button"
          class="swatch${grad === state.selectedGradient ? " selected" : ""}"
          style="background: ${grad}"
          data-gradient-idx="${idx}"
          aria-label="Gradient preset ${idx + 1}"
        ></button>
      `)
      .join("");
  }

  function downloadPostsJs() {
    const fileContent =
      `// Site configuration — edit these fields to personalize your GitHub Pages blog.\n` +
      `window.SITE_CONFIG = ${JSON.stringify(config, null, 2)};\n\n` +
      `// Blog articles — replace posts.js in your GitHub repository to publish updates.\n` +
      `window.INITIAL_POSTS = ${JSON.stringify(allPosts, null, 2)};\n`;

    const blob = new Blob([fileContent], { type: "application/javascript;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "posts.js";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("Downloaded updated posts.js — ready for GitHub!");
  }

  function bindEvents() {
    el.themeToggleBtn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      applyTheme(current === "dark" ? "light" : "dark");
    });

    el.bookmarksFilterBtn.addEventListener("click", () => {
      state.onlySaved = !state.onlySaved;
      el.bookmarksFilterBtn.classList.toggle("active", state.onlySaved);
      el.bookmarksFilterBtn.setAttribute("aria-pressed", String(state.onlySaved));
      renderTopics();
      renderPosts();
      document.getElementById("posts").scrollIntoView({ behavior: "smooth", block: "start" });
    });

    el.topicPills.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-topic]");
      if (!btn) return;
      state.activeTopic = btn.dataset.topic;
      state.onlySaved = false;
      el.bookmarksFilterBtn.classList.remove("active");
      el.bookmarksFilterBtn.setAttribute("aria-pressed", "false");
      renderTopics();
      renderPosts();
    });

    el.searchInput.addEventListener("input", () => {
      state.search = el.searchInput.value;
      renderPosts();
    });

    el.sortSelect.addEventListener("change", () => {
      state.sort = el.sortSelect.value;
      renderPosts();
    });

    el.resetFiltersBtn.addEventListener("click", resetFilters);

    el.featuredCard.addEventListener("click", (e) => {
      if (e.target.closest("#featuredBookmarkBtn")) return;
      const featured = getFeaturedPost();
      if (featured) openReader(featured.id);
    });

    el.featuredCard.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        if (e.target.closest("#featuredBookmarkBtn")) return;
        e.preventDefault();
        const featured = getFeaturedPost();
        if (featured) openReader(featured.id);
      }
    });

    el.featuredBookmarkBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const featured = getFeaturedPost();
      if (featured) toggleBookmark(featured.id);
    });

    el.postsGrid.addEventListener("click", (e) => {
      const likeBtn = e.target.closest("[data-like-post]");
      if (likeBtn) {
        toggleLike(likeBtn.dataset.likePost);
        return;
      }
      const bookmarkBtn = e.target.closest("[data-bookmark-post]");
      if (bookmarkBtn) {
        toggleBookmark(bookmarkBtn.dataset.bookmarkPost);
        return;
      }
      const openTrigger = e.target.closest("[data-open-post]");
      if (openTrigger) {
        openReader(openTrigger.dataset.openPost);
      }
    });

    el.readerModal.addEventListener("click", (e) => {
      if (e.target === el.readerModal) {
        closeReader();
        return;
      }
      const copyBtn = e.target.closest("[data-copy-code]");
      if (copyBtn) {
        navigator.clipboard?.writeText(copyBtn.dataset.copyCode).then(() => {
          copyBtn.textContent = "Copied!";
          setTimeout(() => { copyBtn.textContent = "Copy"; }, 1600);
        }).catch(() => showToast("Copy failed in this browser"));
        return;
      }
      const navBtn = e.target.closest("[data-open-post]");
      if (navBtn) {
        openReader(navBtn.dataset.openPost);
      }
    });

    el.readerPanel.addEventListener("scroll", () => {
      const scrollable = el.readerPanel.scrollHeight - el.readerPanel.clientHeight;
      const pct = scrollable > 0 ? (el.readerPanel.scrollTop / scrollable) * 100 : 0;
      el.readerProgressBar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
    });

    el.readerCloseBtn.addEventListener("click", closeReader);
    el.readerLikeBtn.addEventListener("click", () => {
      if (state.currentPostId) toggleLike(state.currentPostId);
    });
    el.readerBookmarkBtn.addEventListener("click", () => {
      if (state.currentPostId) toggleBookmark(state.currentPostId);
    });
    el.readerShareBtn.addEventListener("click", () => {
      if (!state.currentPostId) return;
      const shareUrl = `${window.location.origin}${window.location.pathname}#post=${encodeURIComponent(state.currentPostId)}`;
      navigator.clipboard?.writeText(shareUrl)
        .then(() => showToast("Article link copied to clipboard"))
        .catch(() => showToast("Link ready in your address bar"));
    });

    el.openComposerBtn.addEventListener("click", openComposer);
    el.composerCloseBtn.addEventListener("click", closeComposer);
    el.composerCancelBtn.addEventListener("click", closeComposer);
    el.composerModal.addEventListener("click", (e) => {
      if (e.target === el.composerModal) closeComposer();
    });

    el.gradientSwatches.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-gradient-idx]");
      if (!btn) return;
      state.selectedGradient = GRADIENT_PRESETS[Number(btn.dataset.gradientIdx)] || GRADIENT_PRESETS[0];
      renderGradientSwatches();
    });

    el.composerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const title = el.postTitleInput.value.trim();
      const excerpt = el.postExcerptInput.value.trim();
      const bodyRaw = el.postBodyInput.value.trim();
      if (!title || !excerpt || !bodyRaw) return;

      const slugBase = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 48) || "post";
      const words = bodyRaw.split(/\s+/).length;
      const newPost = {
        id: `${slugBase}-${Date.now().toString(36)}`,
        title,
        excerpt,
        category: el.postCategoryInput.value,
        date: new Date().toISOString().slice(0, 10),
        readTime: Math.max(1, Math.round(words / 200)),
        author: config.author,
        cover: sanitizeUrl(el.postCoverInput.value),
        coverGradient: state.selectedGradient,
        tags: el.postTagsInput.value
          .split(",")
          .map((t) => t.trim().toLowerCase())
          .filter(Boolean),
        featured: false,
        likes: 0,
        blocks: parseMarkdownToBlocks(bodyRaw)
      };

      allPosts.unshift(newPost);
      customPosts.unshift(newPost);
      writeJson(STORAGE_KEYS.customPosts, customPosts);
      el.composerForm.reset();
      closeComposer();
      resetFilters();
      renderStats();
      showToast("Post added to your feed! Download posts.js to push to GitHub.");
    });

    el.exportPostsBtn.addEventListener("click", downloadPostsJs);
    el.composerExportBtn.addEventListener("click", downloadPostsJs);

    el.newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = el.newsletterEmail.value.trim();
      if (!email) return;
      const list = readJson(STORAGE_KEYS.subscribers, []);
      if (!list.includes(email)) {
        list.push(email);
        writeJson(STORAGE_KEYS.subscribers, list);
      }
      el.newsletterForm.reset();
      el.newsletterNote.textContent = `Thanks! Saved ${email} locally for this demo.`;
      showToast("Subscribed to updates (demo)");
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!el.readerModal.hidden) closeReader();
        else if (!el.composerModal.hidden) closeComposer();
      } else if (e.key === "/" && !e.target.matches("input, textarea, select") && el.readerModal.hidden && el.composerModal.hidden) {
        e.preventDefault();
        el.searchInput.focus();
      }
    });
  }

  function init() {
    initTheme();
    hydrateSiteConfig();
    renderGradientSwatches();
    renderFeatured();
    renderTopics();
    renderPosts();
    renderStats();
    bindEvents();

    const hashMatch = window.location.hash.match(/^#post=(.+)$/);
    if (hashMatch) {
      openReader(decodeURIComponent(hashMatch[1]));
    }
  }

  init();
})();
