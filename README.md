<!--
	README for invoice-generator
	This file was updated to include clear setup, usage, and troubleshooting steps.
-->

# Invoice Generator

![React](https://img.shields.io/badge/React-18181b?style=for-the-badge&logo=react&logoColor=61DAFB)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-06B6D4?style=for-the-badge&logo=tailwind-css&logoColor=white)

Simple, client-side invoice generator built with Create React App, Tailwind CSS and Headless UI. Create invoices by adding items, quantities, prices, tax and discounts, then export a printable PDF using html-to-image and jsPDF.

Live demo (author): https://react-invoice-generator.web.app/  

Table of contents
- Features
- Tech stack
- Quick start (Windows / PowerShell)
- Development commands
- Troubleshooting & notes
- Contribution
- License

## Features

- Add / remove invoice line items
- Quantity, unit price, subtotal, tax and discount calculations
- Review invoice in a printable modal
- Export/save invoice as PDF (client-side)

## Tech stack

- React (Create React App)
- Tailwind CSS v3 + @tailwindcss/forms
- Headless UI (Dialog)
- html-to-image (capture DOM to PNG)
- jsPDF (generate PDF)

## Prerequisites

- Node.js (recommended LTS: 16.x or 18.x)
- npm (comes with Node)

If you use a different Node version, the app should still work with Node >=14, but LTS versions are recommended.

## Quick start (Windows / PowerShell)

Open PowerShell in the project root and run:

```powershell
# clone the repo (if you haven't already)
git clone https://github.com/<your-user>/invoice-generator.git
cd invoice-generator

# install dependencies
npm install

# start development server
npm start
```

The app will open at http://localhost:3000 by default.

## Build for production

```powershell
npm run build
```

This produces a `build/` folder you can serve with any static server.

### Update Browserslist (optional warning fix)

During the build you may see a warning about `caniuse-lite` being outdated. Run:

```powershell
npx browserslist@latest --update-db
```

## Development notes & troubleshooting

- The project uses `html-to-image` to capture the invoice modal and convert it into an image that is then added to a PDF via `jsPDF`. Some published versions include source map references to TypeScript files that aren't distributed, which can trigger harmless warnings during the build ("Failed to parse source map from ...html-to-image/src/*.ts"). The build still succeeds. To remove the warnings:
	- Try upgrading `html-to-image` to the latest version if available.
	- Or switch to an alternative like `html2canvas`.

- CORS: If you include external images or fonts in the captured DOM, you may run into cross-origin errors when generating the PDF. The code sets `img.crossOrigin`; ensure external resources allow cross-origin access or host fonts locally.

- Known UI/UX notes:
	- Buttons inside forms should include `type="button"` to avoid implicit submit behavior.
	- Numeric inputs are stored as strings from HTML inputs; calculations perform better when parsed with `Number()` or `parseFloat()` before arithmetic.

## Project scripts

- `npm start` — development server
- `npm run build` — production build
- `npm test` — run tests (CRA default)

## Contributing

Contributions are welcome. A suggested workflow:

1. Fork the repo
2. Create a branch for your change: `git checkout -b fix/some-bug`
3. Make your changes and run `npm install` / `npm start` to test
4. Commit and open a PR

If you'd like me to add CI (GitHub Actions), linting (ESLint), or a basic test suite, tell me which you'd like and I can scaffold it.

## Screenshots

![Invoice screenshot 1](https://imgur.com/rjisRPZ.jpg)
![Invoice screenshot 2](https://imgur.com/vuiKcrK.jpg)
![Invoice screenshot 3](https://imgur.com/bXNiAHT.jpg)

## License

This repository does not include a license file by default. If you want to make this project open-source, consider adding an OSI-approved license such as MIT. Example: create a `LICENSE` file with the MIT text.

---

Author: Original project by Hourmeng Khy — README updated for clarity.
