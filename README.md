### MrPhone

### Find the right device for your budget.

MrPhone is an interactive device discovery website that helps people compare phones, tablets, and laptops based on price and personal priorities. Choose a device in the 3D showroom, set a budget, select what matters most, and get a ranked list of recommendations with key specifications.

## The experience

- **Interactive 3D showroom** — Explore and select a phone, tablet, or laptop in a Three.js scene.
- **Personalized requirements** — Choose a budget and up to two priorities, such as storage, battery life, performance, or display quality.
- **Ranked recommendations** — Browse matching products, prices, specifications, and priority-fit scores.
- **Focused, single-page selection** — Make choices in a compact panel, then move directly to the results.

How it works

1. Select a device category.
2. Choose a budget range and optional priorities.
3. MrPhone filters the catalog by price and ranks the remaining products against the selected priorities.
4. Review the recommendations and their specifications.

## Built with

- HTML and CSS
- JavaScript ES modules
- Three.js for the 3D showroom

Project structure

```text
MrPhone/
├── index.html       # Device selection and budget panel
├── style.css        # Layout, responsive styling, and visual effects
├── loader.js        # Intro loading animation
├── home.js          # Three.js showroom and selection flow
├── data.js          # Device catalog, budgets, and recommendation traits
├── results.html     # Recommendation results page
├── results.js       # Filtering, ranking, and product cards
├── img/             # Logo and image assets
└── video/           # Video assets
```

## Run locally

Because the project uses JavaScript modules, open it through a local web server rather than directly as a file. In Visual Studio Code, open the project folder and use the **Live Server** extension to launch `index.html`.

Three.js and web fonts load from online CDNs, so an internet connection is needed.

## Product data

The catalog currently contains a curated selection of Malaysian-market devices. Product prices and availability can change. Each item in `data.js` includes a source link; check the manufacturer or retailer listing for the latest details.

Recommendation fit scores are comparative guides based on the catalog data. They are intended to help users explore options, not replace checking the full product specifications.
