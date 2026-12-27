# Experiment 06: Express Server Serving Separate HTML Pages

## Aim
Create an Express.js server that serves separate HTML files for `/`, `/about`, and `/contact` using the `fs` module.

## Steps to Run
```bash
cd Experiment-06-Express-HTML-Pages
npm install
node server.js
```
Visit `/`, `/about`, `/contact`, and an unknown route (e.g. `/services`) to verify 404 handling.

## Result
Observed responses from the Express server at `http://localhost:3000`:

| Route | HTTP Status | Rendered Output |
|---|---|---|
| `/` | `200 OK` | `Home Page` (`Home \| About \| Contact`) |
| `/about` | `200 OK` | `About Page` (`Home \| About \| Contact`) |
| `/contact` | `200 OK` | `Contact Page` (`Home \| About \| Contact`) |
| `/services` | `404 Not Found` | `Page not found` |

Screenshot of all four browser responses saved to `output/Experiment-06.png`.
