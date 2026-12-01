# Investment Calculator (React)
 
A React app that calculates how an investment grows year by year, based on a starting amount, a yearly contribution, an expected return and a duration. It's being built step by step as part of the ITonlinelearning React course.
 
> **Status:** in progress. The header component is done; the input form, results table and PDF report are coming next.
 
## Features so far
 
- **Reusable `Header` component:** logo and title, kept in its own file under `src/components/`
- **Customisable title via props:** `title` has a default value, so `<Header />` works with or without one
- **Optional subtitle:** only rendered when a `subtitle` prop is passed, using conditional rendering (`subtitle && ...`)
- **Responsive header:** mobile-first CSS, with a `min-width: 768px` media query that scales the logo and text up on larger screens
## React concepts used
 
| Concept | Where |
|---|---|
| Functional components | `Header.jsx`, `App.jsx` |
| JSX | All components, e.g. self-closing `<img />` and `{}` for JavaScript values |
| Props and destructuring | `function Header({ title = "...", subtitle })` |
| Default props | Fallback title when no `title` is passed |
| Conditional rendering | Subtitle only appears when provided |
| Importing static assets | The logo is imported as a module, and Vite turns it into a URL |
| Default vs named exports | `export default Header` vs `export function generatepdf` |
 
## Tech stack
 
- React 19
- Vite
- Plain CSS (`src/index.css`)
- jsPDF (for the upcoming PDF report)
## Getting started
 
```bash
git clone https://github.com/Hossain-ahm/react-investment-calculator.git
cd react-investment-calculator
npm install
npm run dev
```
 
Then open the local URL shown in the terminal (usually `http://localhost:5173`).
 
## Project structure
 
```
src/
├── assets/            # Logo
├── components/
│   ├── Header.jsx     # Logo, title and optional subtitle
│   ├── UserInput.jsx  # Investment input form (in progress)
│   └── Output.jsx     # Results table (in progress)
├── util/
│   ├── investments.js     # Calculates year-by-year results
│   └── generatereport.js  # Builds a PDF report with jsPDF
├── App.jsx
├── main.jsx
└── index.css
```
 
## Changes made to the course skeleton
 
The course instructions didn't fully match the starter project, so I adjusted a few things:
 
- **Logo path:** the instructions import `investment-calculator-logo.png`, which isn't in the skeleton. I added that image to `src/assets/`.
- **Stylesheets:** the header styles were in both `App.css` and a new `index.css`. I moved everything into `index.css` and removed `App.css`, so there's one stylesheet.
- **Security:** `npm audit` reported a critical vulnerability in jsPDF 3.x. I upgraded to jsPDF 4.2.1 after checking that the project still builds and the report code's imports still work.
- **Known issue to fix:** `investments.js` returns `investedCapital`, but `generatereport.js` reads `investedCap`. This will be fixed when the PDF report is wired up.
## Live demo
 
_Coming soon._
 
## Author
 
Built by [Hossain-ahm](https://github.com/Hossain-ahm) as part of the ITonlinelearning web development course.
