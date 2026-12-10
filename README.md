# Sahed Ahmed — Portfolio Website

A responsive, static portfolio website built with HTML, CSS, and vanilla JavaScript. It has no build step, package manager, or framework dependency, so it can be hosted directly on **GitHub Pages**.

## 1. Personalize the content

Most profile content is in one file:

`assets/js/site-data.js`

Update these values before publishing:

- `headline`, `tagline`, `aboutLead`, and `aboutBody`
- `links.linkedin`, `links.github`, and `links.email`
- `skills` — add the technologies and skills you can confidently discuss
- `projects` — add real projects, short descriptions, technology tags, and live/source links
- `experience` and `education` — add your actual timeline entries

The initial headline and introductory text are starter copy because the supplied LinkedIn page could not be retrieved publicly. Replace anything that does not accurately describe you. The skills, projects, experience, and education arrays are intentionally empty rather than inventing credentials or work.

### Add a project

Open `assets/js/site-data.js` and add an object to the `projects` array:

```js
{
  number: "01",
  name: "Project name",
  type: "Web application",
  description: "Explain the problem, your contribution, and the result.",
  stack: ["React", "Node.js", "PostgreSQL"],
  liveUrl: "https://example.com",
  codeUrl: "https://github.com/username/repository",
  featured: true
}
```

Project thumbnails are optional. The site creates a branded abstract visual for each project if you do not provide an image.

### Add skills

```js
skills: [
  { category: "Frontend", items: ["HTML", "CSS", "JavaScript"] },
  { category: "Backend", items: ["Node.js", "REST APIs"] },
  { category: "Tools", items: ["Git", "GitHub"] }
],
```

### Add experience and education

```js
experience: [
  {
    kind: "experience",
    period: "2024 — PRESENT",
    title: "Your role",
    organization: "Company name",
    detail: "A concise description of your responsibilities and impact."
  }
],
education: [
  {
    kind: "education",
    period: "2020 — 2024",
    title: "Your degree",
    organization: "Your institution",
    detail: "Optional specialization or achievement."
  }
]
```

## 2. Preview locally

You can open `index.html` directly in a browser. For a local web server, run this from the project folder:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## 3. Publish with GitHub Pages

1. Create a GitHub repository named `sahed-portfolio` (or any repository name you prefer).
2. Upload the contents of this folder to the repository root. Make sure `index.html` is at the root, not inside another nested folder.
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then click **Save**.
6. GitHub will provide the public Pages URL after deployment.

For a personal site at `https://USERNAME.github.io`, create a repository named exactly `USERNAME.github.io` and upload these files to its root.

## 4. Updating the site

Edit `assets/js/site-data.js`, commit, and push the changes. GitHub Pages automatically republishes the website.

## Included features

- Responsive layouts for desktop, tablet, and mobile
- Accessible mobile navigation and keyboard Escape support
- Reduced-motion support
- Scroll progress indicator and subtle reveal effects
- Search/social preview metadata and custom favicon
- No external JavaScript dependencies

The font files are loaded from Google Fonts; a system-font fallback is included if they are unavailable.
