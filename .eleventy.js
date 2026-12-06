const yaml = require("js-yaml");
const { DateTime } = require("luxon");
const syntaxHighlight = require("@11ty/eleventy-plugin-syntaxhighlight");
const lazyImagesPlugin = require('eleventy-plugin-lazyimages');
const htmlmin = require("html-minifier-terser");

module.exports = function (eleventyConfig) {
  // Changes on every build: appended to the CSS URL, because /static/* is cached for a year (netlify.toml)
  eleventyConfig.addGlobalData("build", Date.now().toString(36));

  // Disable automatic use of your .gitignore
  eleventyConfig.setUseGitIgnore(false);

  // Merge data instead of overriding
  eleventyConfig.setDataDeepMerge(true);

  // human readable date
  eleventyConfig.addFilter("readableDate", (dateObj) => {
    return DateTime.fromJSDate(dateObj, { zone: "utc" }).toFormat(
      "MMMM dd, yyyy"
    );
  });

  // Syntax Highlighting for Code blocks
  eleventyConfig.addPlugin(syntaxHighlight);

  // LazyImages plugin
  eleventyConfig.addPlugin(lazyImagesPlugin);

  // To Support .yaml Extension in _data
  // You may remove this if you can use JSON
  eleventyConfig.addDataExtension("yaml", (contents) => yaml.load(contents));

  // Copy Static Files to /_Site
  eleventyConfig.addPassthroughCopy({
    "./src/admin/config.yml": "./admin/config.yml",
    "./node_modules/alpinejs/dist/cdn.min.js": "./static/js/alpine.js",
    "./node_modules/prismjs/themes/prism-tomorrow.css":
      "./static/css/prism-tomorrow.css",
  });

  // Copy Image Folder to /_site
  // Smart punctuation in markdown: ' -> ’, "…" -> “…”, -- -> –
  eleventyConfig.amendLibrary("md", (md) => md.set({ typographer: true }));

  eleventyConfig.addPassthroughCopy("./src/static/img");
  eleventyConfig.addPassthroughCopy("./src/static/fonts");

  // Copy Doc Folder to /_site
  eleventyConfig.addPassthroughCopy("./src/static/doc");

  // Copy favicon to route of /_site
  eleventyConfig.addPassthroughCopy("./src/favicon.ico");

  // Copy robots to route of /_site
  eleventyConfig.addPassthroughCopy("./src/robots.txt");

  // Minify HTML
  eleventyConfig.addTransform("htmlmin", async function (content, outputPath) {
    if (outputPath.endsWith(".html")) {
      return await htmlmin.minify(content, {
        useShortDoctype: true,
        removeComments: true,
        collapseWhitespace: true,
      });
    }

    return content;
  });

  // Let Eleventy transform HTML files as nunjucks
  // So that we can use .html instead of .njk
  return {
    dir: {
      input: "src",
    },
    htmlTemplateEngine: "njk",
  };
};
