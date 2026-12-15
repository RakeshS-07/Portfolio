# Personal Portfolio Website

A responsive personal portfolio website that showcases my information, skills, projects and contact details. Built as **Task 1 (Easy)** of my Full Stack Developer internship at **Auspify Technology**.

**Live demo:** https://yourusername.github.io/portfolio/
**Repository:** https://github.com/yourusername/portfolio

> Replace `yourusername` and `portfolio` above with your real GitHub username and repository name.

---

## Screenshots

Add your screenshots to `assets/images/` and link them here.

| Desktop | Mobile |
|---|---|
| ![Desktop view](assets/images/desktop.png) | ![Mobile view](assets/images/mobile.png) |

---

## Features

- **Responsive design:** the layout adapts to phones, tablets and laptops.
- **Four pages:** Home, About, Projects and Contact.
- **Project showcase:** each project is shown as a card with a short description, the technologies used and a link to the code.
- **Contact form with validation:** checks the name, email and message before accepting the form and shows clear error messages.
- **Mobile menu:** a Menu button opens and closes the navigation links on small screens.
- **Professional UI:** a consistent colour palette, readable fonts and the same header and footer on every page.
- **Accessible:** semantic HTML tags, labelled form fields, visible keyboard focus and `aria-expanded` on the menu button.

---

## Tech Stack

| Technology | Used for |
|---|---|
| HTML5 | Page structure, using semantic tags |
| CSS3 | Styling, Flexbox, Grid, CSS variables and media queries |
| JavaScript (ES6) | Mobile menu, footer year and form validation |
| Google Fonts | Sora and Source Sans 3 fonts |
| GitHub Pages | Hosting and deployment |

---

## Project Structure

```
portfolio/
├── index.html        Home page
├── about.html        About page
├── projects.html     Projects page
├── contact.html      Contact page with form
├── css/
│   └── style.css     All styling and responsive rules
├── js/
│   └── main.js       Menu, footer year and form validation
├── assets/
│   └── images/       Photos and screenshots
└── README.md
```

---

## How to Run Locally

No installation or build step is needed.

1. **Clone** the repository:
   ```bash
   git clone https://github.com/yourusername/portfolio.git
   ```
2. **Open the folder:**
   ```bash
   cd portfolio
   ```
3. **Open `index.html`** by double-clicking it, or right-click it and choose "Open with" your browser.

Optional: if you use VS Code, install the **Live Server** extension, right-click `index.html` and choose "Open with Live Server" to get automatic refresh on every save.

---

## How It Works

### Responsive design
- The `viewport` meta tag in every page makes phones use their real screen width.
- **Media queries** change the layout on small screens:
  - 800px or narrower: the 3-column project grid and 2-column sections become a single column.
  - 600px or narrower: the navigation links hide behind a **Menu** button.
- **CSS Grid** lays out the project cards, and **Flexbox** lays out the header and navigation.
- `clamp()` lets the headings grow and shrink smoothly with the screen size.

### Contact form validation
When the visitor clicks **Send message**, JavaScript:
1. Stops the page from reloading using `event.preventDefault()`.
2. Checks that the name has at least 2 characters, the email matches a valid pattern, and the message has at least 10 characters.
3. Shows a red error under each invalid field, or a thank-you message if everything is valid.

> **Note:** the form currently validates on the frontend only and does not send the message anywhere. See "Future Improvements".

### Design tokens
Colours and fonts are stored once as CSS variables (for example `--accent`) at the top of `style.css`, so changing the theme means editing one line.

---

## Deployment (GitHub Pages)

1. Push the project to a GitHub repository so that `index.html` is at the top level.
2. Open the repository's **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select the `main` branch and the `/ (root)` folder, then click **Save**.
4. After about a minute, the live link appears at `https://yourusername.github.io/portfolio/`.

---

## What I Learned

- Structuring a multi-page website with semantic HTML.
- Building responsive layouts with Flexbox, Grid and media queries.
- Reusing styles with classes and CSS variables.
- Selecting elements and handling events with JavaScript (DOM manipulation).
- Validating form input and giving clear feedback to the user.
- Deploying a static website with GitHub Pages.

---

## Future Improvements

- Connect the contact form to a **Spring Boot** REST API and store messages in **MySQL**.
- Add a dark mode toggle.
- Add a downloadable resume button.
- Add project screenshots and live demo links to each project card.

---

## Author

**Your Name**
Full Stack Developer Intern at Auspify Technology

- GitHub: https://github.com/yourusername
- LinkedIn: https://linkedin.com/in/yourusername
- Email: yourname@example.com

---

## Acknowledgements

Built as part of the internship program at **Auspify Technology**.
