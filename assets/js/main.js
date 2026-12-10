(() => {
  "use strict";

  const profile = window.PORTFOLIO || {};
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const clean = (value) => typeof value === "string" ? value.trim() : "";
  const safeUrl = (value) => {
    const raw = clean(value);
    if (!raw) return "";
    try {
      const url = new URL(raw, window.location.href);
      return ["http:", "https:", "mailto:"].includes(url.protocol) ? url.href : "";
    } catch {
      return "";
    }
  };

  const name = clean(profile.name) || "Sahed Ahmed";
  const firstName = name.split(/\s+/)[0] || "Sahed";
  const initials = name.split(/\s+/).filter(Boolean).slice(0, 2).map(part => part[0]).join("").toUpperCase() || "SA";

  $$('[data-profile="name"]').forEach(node => node.textContent = name);
  $$('[data-profile="firstName"]').forEach(node => node.textContent = firstName);
  $$('[data-profile="initials"]').forEach(node => node.textContent = initials);
  ["headline", "location", "tagline", "focus", "aboutLead", "aboutBody"].forEach(key => {
    const value = clean(profile[key]);
    if (value) $$(`[data-profile="${key}"]`).forEach(node => node.textContent = value);
  });
  document.title = `${name} — Portfolio`;
  const description = clean(profile.tagline) || "Selected work, skills, experience, and ways to connect.";
  const descriptionMeta = $('meta[name="description"]');
  if (descriptionMeta) descriptionMeta.setAttribute("content", description);
  const year = $("#current-year");
  if (year) year.textContent = String(new Date().getFullYear());

  const linkedin = safeUrl(profile.links?.linkedin);
  const github = safeUrl(profile.links?.github);
  const email = clean(profile.links?.email);
  $$('[data-profile-link="linkedin"]').forEach(link => {
    if (linkedin) link.href = linkedin;
    else link.hidden = true;
  });
  $$('[data-profile-link="github"]').forEach(link => {
    if (github) {
      link.href = github;
      link.hidden = false;
    } else {
      link.hidden = true;
    }
  });
  const emailLink = $("#email-link");
  if (emailLink && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    emailLink.href = `mailto:${email}`;
  } else if (emailLink && linkedin) {
    emailLink.href = linkedin;
    emailLink.target = "_blank";
    emailLink.rel = "noopener noreferrer";
    emailLink.innerHTML = 'Start a conversation <span aria-hidden="true">↗</span>';
  }

  const skillsGrid = $("#skills-grid");
  const skills = Array.isArray(profile.skills) ? profile.skills.filter(group => clean(group?.category) && Array.isArray(group.items) && group.items.length) : [];
  if (skillsGrid && skills.length) {
    skillsGrid.innerHTML = "";
    skills.forEach((group, index) => {
      const article = document.createElement("article");
      article.className = "skill-group reveal";
      const heading = document.createElement("div");
      heading.className = "skill-group-heading";
      const number = document.createElement("span");
      number.className = "skill-group-number";
      number.textContent = String(index + 1).padStart(2, "0");
      const title = document.createElement("h3");
      title.textContent = clean(group.category);
      heading.append(number, title);
      const tags = document.createElement("div");
      tags.className = "skill-tags";
      group.items.forEach(item => {
        const tag = document.createElement("span");
        tag.className = "skill-tag";
        tag.textContent = clean(item);
        if (tag.textContent) tags.append(tag);
      });
      article.append(heading, tags);
      skillsGrid.append(article);
    });
  }

  const projectsGrid = $("#projects-grid");
  const projects = Array.isArray(profile.projects) ? profile.projects.filter(project => clean(project?.name) && clean(project?.description)) : [];
  if (projectsGrid && projects.length) {
    projectsGrid.innerHTML = "";
    projects.forEach((project, index) => {
      const card = document.createElement("article");
      card.className = `project-card reveal${project.featured ? " project-featured" : ""}`;
      const visual = document.createElement("div");
      visual.className = "project-visual";
      const imageUrl = safeUrl(project.image);
      if (imageUrl) {
        const image = document.createElement("img");
        image.className = "project-image";
        image.src = imageUrl;
        image.alt = `${clean(project.name)} project preview`;
        image.loading = "lazy";
        visual.append(image);
      }
      const visualNumber = document.createElement("span");
      visualNumber.className = "project-visual-number";
      visualNumber.textContent = clean(project.number) || String(index + 1).padStart(2, "0");
      const visualShape = document.createElement("span");
      visualShape.className = "project-visual-shape";
      visual.append(visualNumber, visualShape);
      const info = document.createElement("div");
      info.className = "project-info";
      const meta = document.createElement("div");
      meta.className = "project-meta";
      const type = document.createElement("span");
      type.textContent = clean(project.type) || "PROJECT";
      const indexLabel = document.createElement("span");
      indexLabel.textContent = `CASE STUDY / ${String(index + 1).padStart(2, "0")}`;
      meta.append(type, indexLabel);
      const title = document.createElement("h3");
      title.textContent = clean(project.name);
      const description = document.createElement("p");
      description.textContent = clean(project.description);
      const stack = document.createElement("div");
      stack.className = "project-stack";
      (Array.isArray(project.stack) ? project.stack : []).forEach(tech => {
        const tag = document.createElement("span");
        tag.textContent = clean(tech);
        if (tag.textContent) stack.append(tag);
      });
      const links = document.createElement("div");
      links.className = "project-links";
      [["Live project", project.liveUrl], ["Source code", project.codeUrl]].forEach(([label, url]) => {
        const href = safeUrl(url);
        if (!href) return;
        const anchor = document.createElement("a");
        anchor.href = href;
        anchor.target = "_blank";
        anchor.rel = "noopener noreferrer";
        anchor.textContent = `${label} ↗`;
        links.append(anchor);
      });
      info.append(meta, title, description, stack, links);
      card.append(visual, info);
      projectsGrid.append(card);
    });
  }

  const timeline = $("#timeline");
  const timelineItems = [
    ...(Array.isArray(profile.experience) ? profile.experience : []),
    ...(Array.isArray(profile.education) ? profile.education : [])
  ].filter(item => clean(item?.title) && clean(item?.organization));
  timelineItems.sort((a, b) => clean(b.period).localeCompare(clean(a.period)));
  if (timeline && timelineItems.length) {
    timeline.innerHTML = "";
    timelineItems.forEach(item => {
      const article = document.createElement("article");
      article.className = "timeline-item reveal";
      const period = document.createElement("span");
      period.className = "timeline-period";
      period.textContent = clean(item.period) || "";
      const content = document.createElement("div");
      content.className = "timeline-content";
      const type = document.createElement("span");
      type.className = "timeline-type";
      type.textContent = clean(item.kind) === "education" ? "EDUCATION" : "EXPERIENCE";
      const title = document.createElement("h3");
      title.textContent = clean(item.title);
      const organization = document.createElement("p");
      organization.className = "timeline-organization";
      organization.textContent = clean(item.organization);
      content.append(type, title, organization);
      if (clean(item.detail)) {
        const detail = document.createElement("p");
        detail.className = "timeline-detail";
        detail.textContent = clean(item.detail);
        content.append(detail);
      }
      article.append(period, content);
      timeline.append(article);
    });
  }

  // Accessible mobile navigation.
  const menuToggle = $(".menu-toggle");
  const nav = $(".primary-nav");
  const closeMenu = () => {
    if (!menuToggle || !nav) return;
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    nav.classList.remove("is-open");
    document.body.classList.remove("menu-open");
  };
  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
      nav.classList.toggle("is-open", !isOpen);
      document.body.classList.toggle("menu-open", !isOpen);
    });
    $$('a[href^="#"]', nav).forEach(link => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", event => {
      if (event.key === "Escape") closeMenu();
    });
  }

  // Scroll progress indicator and subtle reveal-on-scroll.
  const progressBar = $("#scroll-progress-bar");
  let ticking = false;
  const updateScroll = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    if (progressBar) progressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
    ticking = false;
  };
  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(updateScroll);
      ticking = true;
    }
  }, { passive: true });
  updateScroll();

  const revealItems = $$(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("is-visible"));
  }
})();
