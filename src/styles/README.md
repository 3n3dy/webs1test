# Styles

- `tokens.css` defines shared widths and spacing.
- `responsive.css` defines shared layouts, responsive grids and dialog sizing.
- `notebooks.css` contains the notebook introduction and guide styles.
- `home.css` contains homepage effects and the flip cards used by the calculator and packages.

`index.css` loads Tailwind, the shared styles and global utilities. Page styles load with their respective React pages. Keep shared spacing in the tokens and use the layout classes where possible. Tailwind classes remain available for local styling.
