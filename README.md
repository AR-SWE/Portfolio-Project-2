# Space Tourism Website

A responsive multi-page website for a fictional space tourism company, built from a design mockup for mobile, tablet and desktop screens.

**Live site:** [space-portfolio-project.netlify.app](https://space-portfolio-project.netlify.app/)

## Features

- Four pages: Home, Destination, Crew and Technology
- Responsive layout for mobile, tablet and desktop, with a different background image for each screen size
- Tabs, dots and numbered buttons that switch destinations, crew members and technology without reloading the page
- Slide-in mobile navigation menu that closes with the Escape key or by clicking outside it
- Art-directed technology images that switch between landscape and portrait versions
- Keyboard and screen-reader friendly: labelled buttons, alt text that updates with each slide, and a menu that is hidden from the keyboard when closed
- Images preloaded ahead of time so slides switch without a delay, with backgrounds loaded only for the current screen size
- Self-hosted web fonts

## Built with

- Semantic HTML5
- CSS with cascade layers (`@layer`), CSS Grid and Flexbox
- [Sass](https://sass-lang.com/), with variables and mixins for the breakpoints
- Vanilla JavaScript

## Running locally

Install the dependencies:

```bash
npm install
```

Rebuild `style.css` every time `style.scss` is saved:

```bash
npm run watch
```

Build `style.css` once:

```bash
npm run build
```

Then open `index.html` in a browser.

Edit `style.scss`, not `style.css`, which is generated.

## License

The code in this repository is available under the [MIT License](LICENSE). The design, images and text content belong to Frontend Mentor and are not covered by this license.

## Credits

This project is a solution to the [Space tourism multi-page website challenge](https://www.frontendmentor.io/challenges/space-tourism-multipage-website-gRWj1URZ3) on [Frontend Mentor](https://www.frontendmentor.io). The design and images are provided by Frontend Mentor.
