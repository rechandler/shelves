# Oak wall shelving build plan

Static site: shopping list, blueprint, cut list, build and install steps, LED wiring. Progress checkboxes are saved in the browser.

Live: https://rechandler.github.io/shelves/

## 3D view
`src/render3d.js` is bundled with Three.js into `dist/render3d.min.js`:
`npx esbuild src/render3d.js --bundle --minify --format=esm --outfile=dist/render3d.min.js`
