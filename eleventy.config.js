import litPlugin from '@lit-labs/eleventy-plugin-lit'
import {webawesomeComponents} from "./webawesome-components.js"

export default async function(eleventyConfig) {
  eleventyConfig.addPlugin(litPlugin, {
    mode: 'worker',
    componentModules: webawesomeComponents.map((c) => `./node_modules/${c}`),
  });

	eleventyConfig.addPassthroughCopy({
	  "./node_modules/@awesome.me/webawesome/**/*.js": "webawesome",
	  "./node_modules/@awesome.me/webawesome/**/*.css": "webawesome",
	});
};

export const config = {
  markdownTemplateEngine: 'njk',
  dir: {
    input: 'pages',
    includes: '_includes',
    layouts: '_layouts',
  },
  templateFormats: ['njk', 'md'],
};
