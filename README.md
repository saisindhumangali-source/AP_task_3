# Web Development Tasks

A series of hands-on tasks covering foundational to advanced web development concepts using HTML, CSS, and JavaScript.

## Repository Structure

```
.
├── Task-1/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── Task-2/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── Task-3/
│   ├── index.html
│   ├── style.css
│   └── script.js
└── README.md
```

---

## Task 1: Basics of Web Development

**Objective:** Learn and apply foundational HTML, CSS, and JavaScript concepts.

**Steps:**
1. **Create a Simple Webpage Using HTML** — Built a webpage with headings, paragraphs, images, and links.
2. **Style the Webpage Using CSS** — Added colors, fonts, spacing, and layout adjustments.
3. **Add Basic JavaScript for Interactivity** — Created a button that triggers an alert message when clicked.

**Run it:** Open `Task-1/index.html` in any browser.

---

## Task 2: Intermediate HTML, CSS, and JavaScript

**Objective:** Enhance HTML and CSS skills, and learn JavaScript for DOM manipulation.

**Steps:**
1. **Create a Contact Form Using HTML and CSS** — Built a form with text, email, and message fields, styled with CSS.
2. **Add JavaScript Form Validation** — Validated required fields and checked correct email format using regex.
3. **Create a Responsive Layout Using Flexbox and CSS Grid** — Structured a Flexbox navbar and a CSS Grid content section with media queries.
4. **Develop a Dynamic To-Do List Using JavaScript** — Built a to-do list where users can add and remove tasks dynamically via DOM manipulation.

**Run it:** Open `Task-2/index.html` in any browser, or use Live Server.

---

## Task 3: Advanced Styling and JavaScript

**Objective:** Gain advanced skills in CSS and JavaScript for building interactive, responsive sites.

**Steps:**
1. **Apply Responsive Design Using Media Queries** — Built a mobile-first layout that adapts across mobile, tablet, and desktop breakpoints.
2. **Build an Interactive Quiz Using JavaScript** — Multiple-choice quiz with instant feedback and a final score, built with DOM manipulation.
3. **Fetch Data from an API Using JavaScript** — Used `fetch()` with `async/await` to pull live data from a public joke API and display it dynamically.

**Run it:** Open `Task-3/index.html` with **Live Server** (VS Code extension) — required for the API fetch to work reliably across browsers.

---

## Tech Stack

- **HTML5** — semantic page structure
- **CSS3** — Flexbox, Grid, media queries, transitions
- **Vanilla JavaScript** — DOM manipulation, event handling, form validation, `async/await`, `fetch()`

## How to Run Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/your-repo-name.git
   ```
2. Navigate into any task folder, e.g.:
   ```bash
   cd Task-1
   ```
3. Open `index.html` directly in a browser, **or** use the **Live Server** extension in VS Code (recommended for Task 2 and Task 3, especially the API fetch step):
   - Install the **Live Server** extension by Ritwick Dey
   - Right-click `index.html` → **Open with Live Server**

## 📝 Notes

- All file names (`index.html`, `style.css`, `script.js`) must stay exactly as named and remain in the same folder — the `<link>` and `<script>` tags in each `index.html` reference these exact file names.
- Task 3's joke API (`official-joke-api.appspot.com`) requires no API key and works out of the box.
- Browser DevTools (`F12` → Console tab) is the fastest way to debug any loading or runtime errors.

## Status

All three tasks completed and verified working.

| Task | Focus | Status |
|------|-------|--------|
| Task 1 | HTML, CSS, JS basics | Complete |
| Task 2 | Forms, validation, Flexbox/Grid, DOM | Complete |
| Task 3 | Media queries, interactive quiz, API fetch | Complete |


