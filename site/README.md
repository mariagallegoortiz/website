# Maria Gallego-Ortiz — Academic Website

Personal academic website for Maria Gallego-Ortiz, Ph.D. student in Philosophy at Boston College.

## File Structure

```
/site
├── index.html            # Homepage
├── about.html            # Biography, education, awards, service
├── research.html         # Research interests and areas of focus
├── publications.html     # Academic publications
├── teaching.html         # Teaching experience
├── presentations.html    # Conference presentations
├── contact.html          # Contact information
├── assets/
│   ├── css/styles.css    # All styles
│   └── js/script.js      # Navigation highlight script
└── README.md             # This file
```

## Deploying on GitHub Pages

1. Create a new repository on GitHub (e.g., `mariagallego.github.io` for a user site, or any name for a project site).
2. Push the contents of the `site/` folder to the repository:
   ```bash
   cd site
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```
3. Go to **Settings > Pages** in your repository.
4. Under **Source**, select **Deploy from a branch**, choose `main`, and set the folder to `/ (root)`.
5. Click **Save**. Your site will be live at `https://YOUR_USERNAME.github.io/YOUR_REPO/` within a few minutes.

## How to Edit Content

All pages are plain HTML files. To update content:

1. Open the relevant `.html` file in any text editor.
2. Edit the text between the `<main>` and `</main>` tags.
3. Save the file and push changes to GitHub.

### Common edits

- **Update biography**: Edit `about.html`, modify the `<p>` tags under the `<h1>About</h1>` heading.
- **Change contact info**: Edit `contact.html`, update the `<dl class="contact-info">` section.
- **Update homepage intro**: Edit `index.html`, modify the paragraphs inside `<div class="intro">`.

## How to Add a Publication

Open `publications.html` and add a new entry under the appropriate heading:

```html
<p class="publication">
    Last, First. Year. &ldquo;Title of Article.&rdquo; <em>Journal Name</em> Volume (Issue): Pages.
</p>
```

The `publication` class applies a hanging indent for proper citation formatting.

## How to Add a Presentation

Open `presentations.html` and add a new entry:

```html
<p class="presentation">
    &ldquo;Title of Presentation.&rdquo; Conference Name, Location. Month Year.
</p>
```

## Styling

All styles are in `assets/css/styles.css`. The design uses:

- Georgia serif font
- 700px max-width content column
- Minimal color palette (dark text on white, muted dark-red accent for links)
- No frameworks or dependencies
