// Adapted from the Trainer Demo Deploy Docusaurus site.
const repository = process.env.GITHUB_REPOSITORY || '';
const [owner, project] = repository.split('/');
const githubUrl = process.env.RECIPE_REPOSITORY_URL || (repository ? `https://github.com/${repository}` : '');
const baseUrl = process.env.BASE_URL || (project && !project.toLowerCase().endsWith('.github.io') ? `/${project}/` : '/');

/** @type {import('@docusaurus/types').Config} */
module.exports = {
  title: 'eat your plate.',
  tagline: 'A catalog of recipes to make and share',
  url: process.env.SITE_URL || (owner ? `https://${owner}.github.io` : 'https://example.com'),
  baseUrl,
  onBrokenLinks: 'throw',
  customFields: {
    recipeRepositoryUrl: githubUrl.replace(/\/$/, ''),
    recipeRepositoryBranch: process.env.RECIPE_REPOSITORY_BRANCH || 'main',
  },
  presets: [
    ['classic', {
      docs: false,
      blog: false,
      theme: { customCss: require.resolve('./src/css/custom.css') },
    }],
  ],
  themeConfig: {
    navbar: {
      title: 'Eat Your Plate',
      items: [
        { to: '/', label: 'Recipes', position: 'left' },
        { to: '/about', label: 'About', position: 'left' },
      ],
    },
    footer: { style: 'light', copyright: 'Good food is better together.' },
    colorMode: { respectPrefersColorScheme: true },
  },
};
