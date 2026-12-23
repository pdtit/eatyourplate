# Eat Your Plate

A Docusaurus recipe gallery adapted from the [Trainer Demo Deploy](https://github.com/MicrosoftLearning/trainer-demo-deploy) site. It uses the same Docusaurus/React and Fluent UI gallery, card, side-panel and Markdown-guide approach. See [LICENSE](LICENSE) for the original MIT license.

## Run locally

Use Node.js 20.19+, 22.12+, or 24+. Then run:

```sh
npm ci
npm start
```

`npm run build` creates the static Docusaurus site in `build/`; `npm run serve` previews that build. `npm test -- --runInBand` runs the catalog tests.

The site uses self-hosted IBM Plex fonts, distributed under the [SIL Open Font License](https://github.com/IBM/plex/blob/master/LICENSE.txt).

## Open and print recipes

Click anywhere on a recipe card to open its details, or focus its View recipe button and press Enter or Space. The Ingredients and Instructions tabs each have a print button once their content loads. Printing includes only the selected tab, the recipe title and serving/time information, plus the current website URL and an Eat Your Plate copyright footer. Instructions include the photos alongside their steps, including when printed. The browser print dialog also supports saving to PDF.

## Add a recipe

1. Add an entry to [static/recipes.json](static/recipes.json). It holds the card metadata: a unique `id`, `title`, `description`, `tags`, preparation `time` in minutes, `servings`, and `path`. Categories are generated from the tags. Multiple categories are alternatives; search and time further narrow results.
2. Create the corresponding folder under `static/recipes/`. For example, `"path": "recipes/everyday-bread"` points to `static/recipes/everyday-bread/` in this same repository.
3. Add `ingredients.md` and `instructions.md` to the folder. These Markdown files populate the two recipe tabs. Write each step with its picture immediately after the text in `instructions.md`. Put images in the same folder and reference them relatively, for example `![Mix the dough](mix.jpg)`. Images are optional; steps without photos work normally. The bread recipe demonstrates this layout.
4. Optionally add a `preview` path relative to `static/`, such as `"recipes/everyday-bread/bread.svg"`, for a card image.

For general kitchen advice, use `"tags": ["Kitchen Tips"]` and add a `tips.md` file in the entry's folder instead of the two recipe files. Omit `time` and `servings`; tips show a Kitchen Tips tab and don't belong to a food category. A cooking-time filter excludes tips because they have no cooking time.

## Products and About

For a product, use `"tags": ["Products"]` with no cooking time or servings, and point `path` to its folder under `static/` (for example `products/bobs-red-mill-artisan-bread-flour`). Put the description, pictures, your personal usage notes, and external manufacturer or retailer links in `product.md`. These entries have a Product details tab, not ingredients or instructions, and are excluded by cooking-time filters. The Bob's Red Mill entry uses the official product page as its source, with externally hosted manufacturer images. It does not claim any personal experience; add your own notes in its In my kitchen section.

### Add another product

1. Choose a unique, lowercase, hyphen-separated name including the brand and exact product, such as `another-brand-whole-wheat-flour`.
2. Create `static/products/another-brand-whole-wheat-flour/product.md`. Write the product description, usage notes, pictures, and manufacturer or retailer links there. Local pictures can live beside this file and use relative Markdown paths.
3. Add a separate entry to the array in `static/recipes.json`, using a comma between entries:

```json
{
  "id": "another-brand-whole-wheat-flour",
  "title": "Another Brand Whole Wheat Flour",
  "description": "A short description for the catalog card.",
  "tags": ["Products"],
  "path": "products/another-brand-whole-wheat-flour"
}
```

4. Optionally add `"preview": "products/another-brand-whole-wheat-flour/front.jpg"` after placing that image in the folder, or use an absolute HTTPS image URL.
5. Save and run `npm test -- --runInBand` to check that the catalog paths resolve. The development site picks up changes; push to `main` to publish through GitHub Actions.

The JSON catalog, not a scan of product folders, determines what appears in the gallery. Each entry creates one card; selecting it loads `<path>/product.md`. Product names and folders can differ, but the catalog path must exactly match the folder under `static/`, and every `id` must be unique. Renaming a folder only requires updating its catalog path (plus any local preview paths); the card and panel logic do not change. Each flour can therefore have its own folder without replacing another flour.

`preview` supports a relative local image path or an absolute HTTPS image URL. Prefer your own local photos when available. Use only images you have permission to publish; external product images depend on the manufacturer's server.

The About page draft is in [src/pages/about.tsx](src/pages/about.tsx). Edit the story there; its navigation link and route work with GitHub Pages project paths.

The site serves the Markdown and images from the same repository's built static assets, rather than relying on GitHub's raw-content service. The browser requests the selected tab's Markdown when the panel opens. Errors are shown in the panel. No GitHub repository needs to exist to try the sample recipes locally.

The sample recipe and hero images are AI-generated illustrations, not photographs of the actual preparation. Follow the written instructions rather than judging doneness from an image. The sample recipes are starting points: review them for dietary needs, allergens, food safety, and accuracy before publishing.

## GitHub repository links and Pages

The GitHub Actions workflow automatically uses `GITHUB_REPOSITORY` for the shared recipe repository URL. Each panel links to its recipe's folder in that repository. The default branch for those links is `main`; set `RECIPE_REPOSITORY_BRANCH` at build time if needed. For a local build, set `RECIPE_REPOSITORY_URL` (for example `https://github.com/OWNER/REPOSITORY`) to enable the same links. Without a configured URL the site works normally and hides the GitHub link.

Push this project to GitHub, then select **Settings → Pages → Build and deployment → GitHub Actions**. The included workflow builds and publishes updates to `main`; change its trigger if your default branch differs. If the first run occurred before Pages was enabled, run the workflow again from the Actions tab.

The workflow builds for `https://eatyourplate.pdtit.be` with `BASE_URL=/`. Configure that custom domain in the repository's Pages settings before adding the DNS CNAME to `pdtit.github.io`. If the domain changes, update `SITE_URL` in the workflow. For a GitHub Pages project URL instead, remove the workflow's `SITE_URL` and `BASE_URL` overrides so the configuration uses the repository's default project path.
