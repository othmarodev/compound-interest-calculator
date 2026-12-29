<h1 align="center">Compound Interest Calculator</h1>

<p align="center">
  <strong>A clean, dependency-free compound interest calculator<br/>
  with monthly deposits, custom canvas chart, and ES/EN toggle.</strong>
</p>

<p align="center">
  <a href="https://othmarodev.github.io/compound-interest-calculator/"><img src="https://img.shields.io/badge/Live_Demo-Open_Calculator-FF6B35?style=for-the-badge&logoColor=white" alt="Live demo"></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Dependencies-0-22C55E?style=flat-square" alt="Zero deps" />
  <img src="https://img.shields.io/badge/Single_file-index.html-7C3AED?style=flat-square" alt="Single file" />
  <img src="https://img.shields.io/badge/Mobile-first-06B6D4?style=flat-square" alt="Mobile first" />
  <img src="https://img.shields.io/badge/License-MIT-737373?style=flat-square" alt="MIT" />
</p>

---

## ✦ What it does

Simulates the growth of an initial balance with **monthly contributions** at a **fixed monthly return rate**. Updates everything in real time as you type:

- 💰 **Final balance** — what you end with
- 📥 **Capital invested** — your money in (initial + monthly deposits × months)
- 📈 **Interest earned** — finalBalance − invested
- 🎯 **Total return %** — interest / invested
- 📊 **Bar chart** — monthly balance growth, custom canvas (no Chart.js)
- 📋 **Detailed table** — month-by-month breakdown with running totals

## ✦ Try it

**→ [Live demo on GitHub Pages](https://othmarodev.github.io/compound-interest-calculator/)**

Or clone and open `index.html` in any browser. Zero build step.

```bash
git clone https://github.com/othmarodev/compound-interest-calculator.git
cd compound-interest-calculator
open index.html
```

## ✦ The math

For each month `m` from `1` to `N`:

```
gain[m]   = balance[m-1] × (rate / 100)
balance[m] = balance[m-1] + gain[m] + deposit
```

Where:
- `rate` is the **monthly** return (not annual)
- `deposit` is applied **after** each month's gain
- All values are USD-rounded to 2 decimals in the UI

For an annual rate, divide by 12 before entering. For example, an annual 12% becomes a monthly 1%.

## ✦ Tech

- **Pure vanilla** — HTML + CSS + JS, all in a single 600-line `index.html`
- **No dependencies** — no npm, no build, no framework
- **Custom canvas chart** — gradient bars + dynamic Y-axis labels (no Chart.js)
- **Mobile-first** — responsive grid down to 360px
- **Bilingual** — ES / EN toggle with full UI translation
- **Accessibility** — labelled inputs, language toggle as pressed buttons, results announced politely to screen readers, chart described in the active language, `scope` on table headers
- **Input limits** — values are clamped to each field's declared range (e.g. at most 120 months), and invalid input clears the results instead of leaving stale numbers

## ✦ Tests

The math lives in one pure function (`simulate`, between the `<simulate>` markers in `index.html`), checked against closed-form results with no browser or dependencies:

```bash
node --test tests/*.test.mjs
```

They run in CI on every push and pull request.

## ✦ Browser support

Everything ES2018+. Tested on Chrome, Safari, Firefox, Edge. Works on iOS Safari and Chrome mobile.

## ✦ En español

Calculadora de interés compuesto **sin dependencias**, en un solo `index.html`. Simula el crecimiento de un balance inicial con **aportes mensuales** y una **ganancia mensual fija**, y actualiza en tiempo real el balance final, el capital invertido, el interés generado, la rentabilidad total, un gráfico de barras y la tabla mes a mes. La interfaz se cambia entre ES y EN con el botón de la esquina.

- La ganancia es **mensual**: para una tasa anual del 12%, escribe 1.
- El aporte se suma **después** de la ganancia de cada mes.
- Plazo máximo: 120 meses. Para probarla, abre `index.html` en cualquier navegador.

## ✦ Origin

Originally part of [fallaox.com](https://fallaox.com) — an automated trading platform — where investors use it to simulate strategy returns. Extracted as a standalone open-source tool because the math doesn't belong to anyone, and a clean compound-interest calculator is something everyone needs eventually.

## ✦ License

MIT — see [LICENSE](./LICENSE). Use it, fork it, embed it, ship it.

---

<sub>Made with code, curiosity, and ☕ — from 🇨🇷 San José, Costa Rica · by [Othmaro Fallas](https://othmaro.dev)</sub>
