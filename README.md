# Investment Calculator (React)

A React app that shows how an investment grows over time. Enter a starting amount, a yearly contribution, an expected return and a duration, and it calculates the results live as you type, with a results table, a growth chart, a side-by-side scenario comparison and a downloadable PDF report.

Built as part of the ITonlinelearning React course, starting from the course's skeleton project and extended well beyond the core tasks.

**Live demo:** (https://react-investment-calculator-smoky.vercel.app/)

![Investment Calculator screenshot](./screenshots/desktop.png)

## Features

- **Live calculation:** results update instantly as you type, with no "Calculate" button
- **Input validation:** a message under each field, plus duration must be a whole number of at least 1 year; negative values are blocked
- **Results table:** year-by-year (or month-by-month) breakdown with a summary row, a sticky header and the highest-interest row highlighted
- **Yearly / monthly views:** monthly view uses true monthly compounding (see below)
- **Growth chart:** invested capital vs investment value over time, built with Recharts
- **Currency selector:** 10 currencies, formatted with `Intl.NumberFormat`
- **Scenario comparison:** save the current inputs, change them, and compare both side by side with the difference
- **PDF report:** download the current results as a PDF (jsPDF)
- **Reset button:** restores the default inputs
- **Responsive:** mobile-first layout; tables scroll sideways on small screens

## React concepts used

| Concept | Where |
|---|---|
| Functional components and JSX | Every component |
| Props and destructuring | e.g. `Header({ title, subtitle })`, `Output({ userInput, currency })` |
| `useState` | Inputs, currency and saved scenario in `App`; view and loading state in `Output` |
| Lifting state up | Input state lives in `App` so `UserInput`, `Output` and `ScenarioComparison` all share it |
| Controlled inputs / two-way binding | Every form field and the currency `<select>` |
| Immutable state updates | `{ ...prevUserInput, [key]: value }` in the change handler |
| Derived state | Validation errors, highest-interest row, summary totals: all calculated from state, not stored |
| Conditional rendering | Optional subtitle, error messages, early returns for invalid input |
| Lists and keys | Table rows, currency options, comparison rows built from a config array |
| `useMemo` | Results are only recalculated when the inputs or view change |
| `useEffect` with cleanup | Simulated loading state; the timer is cleared on every change |
| Rules of Hooks | All hooks run before any early return |

## Design decisions

**Validation errors are derived, not stored in state.**
The course brief suggested a state variable for error messages. Instead, errors are calculated from the inputs on every render, so they can never go out of sync with the inputs. This follows React's guidance that anything calculable from existing state shouldn't be stored separately.

**Monthly view uses real monthly compounding.**
Monthly view applies 1/12 of the annual rate and 1/12 of the contribution each month, rather than dividing the yearly figures by 12. With the default inputs (10,000 initial, 1,200/year, 6%, 10 years):

| View | Final value | Total interest | Total invested |
|---|---|---|---|
| Yearly | $33,725.43 | $11,725.43 | $22,000.00 |
| Monthly | $34,581.90 | $12,581.90 | $22,000.00 |

Same money invested, about $856 more interest, because interest starts earning interest sooner.

**The currency selector changes the symbol and formatting only; it doesn't convert amounts.**
Switching from USD to GBP relabels the same numbers. Formatting is handled by `Intl.NumberFormat`, which also applies each currency's rules (e.g. Japanese yen has no decimal places). With a UK locale it prints `JP¥` and `US$`, so currencies that share a symbol can't be confused.

**Scenario comparison uses a saved snapshot.**
Instead of two full input forms, "Save for comparison" stores a copy of the current inputs as Scenario A; the live inputs are Scenario B. Both are calculated yearly, so the comparison is always like-for-like.

**About performance and loading.**
`useMemo` is used for the calculation, but with at most 120 rows the work is tiny, so there's no visible speed difference. It's there to show the pattern. Likewise, the loading state is simulated (a 300ms timeout) because the calculation is instant; in a real app the same structure would wrap an API call.

## Tech stack

- [React 19](https://react.dev/)
- [Vite](https://vite.dev/)
- [Recharts](https://recharts.org/) for the growth chart
- [jsPDF](https://github.com/parallax/jsPDF) 4.2.1 for the PDF report
- Plain CSS (`src/index.css`)

## Getting started

```bash
git clone https://github.com/Hossain-ahm/react-investment-calculator.git
cd react-investment-calculator
npm install
npm run dev
```

Then open the local URL shown in the terminal (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
├── assets/
│   └── investment-calculator-logo.png
├── components/
│   ├── Header.jsx              # Logo, title and optional subtitle
│   ├── UserInput.jsx           # Form, validation messages, Reset and Save buttons
│   ├── ScenarioComparison.jsx  # Saved vs current scenario comparison
│   ├── Output.jsx              # Results table, view toggle, loading state, PDF button
│   └── GrowthChart.jsx         # Recharts line chart
├── util/
│   ├── investments.js          # Yearly and monthly calculations
│   ├── validation.js           # Field and whole-form validation
│   ├── currency.js             # Currency options and Intl formatting helpers
│   └── generatereport.js       # PDF report with jsPDF
├── App.jsx                     # Shared state and handlers
├── main.jsx
└── index.css
```

## Accessibility

- Every input has a linked `<label>` (`htmlFor` / `id`)
- Table headers use `scope`, and the summary row uses `<tfoot>`
- The highlighted row has a text note as well as a colour, and gains and losses show a +/− sign as well as green/red
- The yearly/monthly toggle uses `aria-pressed`, and the loading message uses `role="status"`
- One chart line is dashed so the lines can be told apart without colour

## Changes made to the course material

The course instructions didn't always match the starter project, so I fixed these along the way:

- **Logo path:** the brief imported a logo that wasn't in the skeleton, so I added it to `src/assets/`.
- **Stylesheets:** merged the duplicate `App.css` and `index.css` into a single `index.css`.
- **Syntax error:** the brief's state-update example was missing the object's opening brace and its `return`, so it wouldn't compile.
- **Wrong import paths:** several briefs imported `../util/investment` instead of `../util/investments`.
- **Field names:** some example code read fields that the calculation doesn't return (e.g. `valueEndOfYear`), which would have shown `NaN`.
- **PDF bug:** `generatereport.js` read `investedCap` while the calculation returns `investedCapital`, which crashed the export.
- **Missing step:** when state was lifted into `App`, the brief didn't remove the old state from `UserInput`, so the table would never have updated.
- **Security:** `npm audit` reported a critical vulnerability in jsPDF 3.x. I upgraded to 4.2.1 after checking the build and the report's imports still worked.

## Author

Built by [Hossain-ahm](https://github.com/Hossain-ahm) as part of the ITonlinelearning web development course.