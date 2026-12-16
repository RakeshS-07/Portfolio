<div align="center">

# Personal Portfolio Website

**A fast, responsive, four-page portfolio built with pure HTML, CSS and JavaScript.**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/Deployed%20on-GitHub%20Pages-222?logo=github&logoColor=white)
![Responsive](https://img.shields.io/badge/Design-Responsive-0b7a75)

[Live Demo](https://rakeshs-07.github.io/portfolio-website/) · [Report a Bug](https://github.com/RakeshS-07/portfolio-website/issues)

</div>

---

## Table of Contents

- [About the Project](#about-the-project)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Pages](#pages)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [How It Works](#how-it-works)
- [Customize It](#customize-it)
- [Deployment](#deployment)
- [What I Learned](#what-i-learned)
- [Roadmap](#roadmap)
- [Author](#author)

---

## About the Project

This is my personal portfolio website. It presents who I am, the skills I work with, the projects I have built, and how to contact me.

I built it as **Task 1** of my **Full Stack Developer internship at Auspify Technology**. The task asked for a responsive portfolio with Home, About, Projects and Contact pages, a project showcase, a contact form, and a professional UI, deployed online.

**Goals of the project**

- Practise structuring a multi-page website with semantic HTML.
- Build a layout that works on phones, tablets and desktops.
- Add real behaviour with JavaScript (mobile menu and form validation).
- Publish the finished site on the internet.

---

## Features

| Feature | What it does |
|---|---|
| **Responsive layout** | Adapts to any screen using Flexbox, Grid and media queries. |
| **Four pages** | Home, About, Projects and Contact, all sharing one header, footer and stylesheet. |
| **Project showcase** | Each project is a card with a description, the technologies used and a link to the code. |
| **Contact form validation** | Checks name, email and message, and shows a clear error under each wrong field. |
| **Mobile navigation** | A Menu button opens and closes the links on small screens. |
| **Auto-updating footer** | The copyright year is filled in by JavaScript, so it never goes out of date. |
| **Accessible** | Semantic tags, labelled form fields, visible keyboard focus and `aria-expanded` on the menu button. |
| **Easy to restyle** | Colours and fonts are CSS variables defined once at the top of `style.css`. |

---

## Tech Stack

| Technology | Purpose |
|---|---|
| **HTML5** | Page structure using semantic tags (`header`, `nav`, `main`, `section`, `article`, `footer`) |
| **CSS3** | Styling, CSS variables, Flexbox, Grid, `clamp()` and media queries |
| **JavaScript (ES6)** | DOM manipulation, event handling and form validation |
| **Google Fonts** | Sora (headings) and Source Sans 3 (body text) |
| **Git and GitHub Pages** | Version control and free hosting |

No frameworks, no libraries, and no build step.

---

## Pages

| Page | File | Content |
|---|---|---|
| Home | `index.html` | Introduction, call-to-action buttons and a skills overview |
| About | `about.html` | Short bio, quick facts card and skills |
| Projects | `projects.html` | Project cards in a responsive grid |
| Contact | `contact.html` | Contact details and a validated message form |

---

## Project Structure

```
portfolio-website/
├── index.html            # Home page
├── about.html            # About page
├── projects.html         # Projects page
├── contact.html          # Contact page with form
├── css/
│   └── style.css         # Design tokens, layout, components, responsive rules
├── js/
│   └── main.js           # Menu toggle, footer year, form validation
├── assets/
│   └── images/           # Screenshots and photos
└── README.md
```

---

## Getting Started

You do not need to install anything. The site is plain static files.

### Option 1: Open the file

1. Clone the repository:
   ```bash
   git clone https://github.com/RakeshS-07/portfolio-website.git
   ```
2. Go into the folder:
   ```bash
   cd portfolio-website
   ```
3. Double-click `index.html` to open it in your browser.

### Option 2: Use a local server (recommended for development)

If you use **VS Code**, install the **Live Server** extension, right-click `index.html`, and choose **Open with Live Server**. The page refreshes automatically every time you save.

---

## How It Works

### Responsive design

- The `viewport` meta tag in every page makes phones use their real screen width instead of shrinking a desktop layout.
- **Media queries** rearrange the layout on smaller screens:

  | Screen width | Change |
  |---|---|
  | 800px or less | The 3-column project grid and 2-column sections become one column |
  | 600px or less | The navigation links hide behind a **Menu** button |

- **CSS Grid** lays out the project cards, and **Flexbox** lays out the header and navigation.
- `clamp()` lets headings scale smoothly between a minimum and maximum size.

### Mobile menu

JavaScript does not change the look itself. It only **adds or removes a class** (`open`) on the navigation element using `classList.toggle`. The CSS decides what that class looks like. This keeps behaviour in JavaScript and appearance in CSS.

### Contact form validation

When the visitor clicks **Send message**:

1. `event.preventDefault()` stops the browser from reloading the page.
2. JavaScript checks each field:

   | Field | Rule |
   |---|---|
   | Name | At least 2 characters (spaces are ignored) |
   | Email | Must match the pattern `text@text.text` |
   | Message | At least 10 characters |

3. Every invalid field gets a red border and an error message. All errors show together, so the visitor can fix everything in one go.
4. If everything is valid, a thank-you message appears and the form is cleared.

> **Note:** the form currently validates on the frontend only. It does not send the message anywhere yet. See the [Roadmap](#roadmap).

---

## Customize It

To use this project as your own portfolio:

1. **Name:** replace `Your Name` in the header, `<title>` and footer of all four pages.
2. **Content:** edit the text in `index.html`, `about.html` and `projects.html`.
3. **Projects:** copy one `<article class="card">` block in `projects.html` for each project and update the title, description, technologies and link.
4. **Colours and fonts:** change the variables at the top of `css/style.css`:
   ```css
   :root {
     --accent: #0b7a75;   /* main colour */
     --ink: #17233b;      /* text colour */
     --bg: #f6f8fa;       /* page background */
   }
   ```
5. **Contact details:** update the email, GitHub and LinkedIn lines in `contact.html`.

---

## Deployment

The site is hosted for free on **GitHub Pages**.

1. Push the project to a GitHub repository, with `index.html` at the top level.
2. Open the repository's **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select the `main` branch and the `/ (root)` folder, then click **Save**.
4. After about a minute, the site is live at:

   ```
   https://rakeshs-07.github.io/portfolio-website/
   ```

---

## What I Learned

- Planning a layout first and reusing the same header and footer across pages.
- Writing semantic, accessible HTML.
- Building responsive layouts with Flexbox, Grid, `clamp()` and media queries.
- Keeping styles consistent with CSS variables and reusable classes.
- Selecting elements, handling events and updating the page with JavaScript.
- Validating user input and giving clear, specific feedback.
- Deploying a static website with Git and GitHub Pages.

---

## Roadmap

- [x] Responsive layout for phones, tablets and desktops
- [x] Home, About, Projects and Contact pages
- [x] Contact form with client-side validation
- [x] Deployment on GitHub Pages
- [ ] Connect the contact form to a **Spring Boot** REST API and save messages in **MySQL**
- [ ] Add a dark mode toggle
- [ ] Add a downloadable resume
- [ ] Add screenshots and live links to every project card

---

## Author

**Rakesh Kumar**
Full Stack Developer Intern at Auspify Technology

- GitHub: [@RakeshS-07](https://github.com/RakeshS-07)
- LinkedIn: [add your LinkedIn link here](https://linkedin.com/in/your-profile)
- Email: add your email here

---

<div align="center">

Built as part of the internship program at **Auspify Technology**.

If you found this project useful, please give it a star.

</div>
