import litPlugin from '@lit-labs/eleventy-plugin-lit'
import * as fs from "node:fs"
import * as path from "node:path"

const webawesomeDir = "./node_modules/@awesome.me/webawesome"
const webawesomeComponentsDir = path.join(webawesomeDir, "dist", "components")
const webawesomeComponents = fs.readdirSync(webawesomeComponentsDir).map((componentName) => {
  return path.join(webawesomeComponentsDir, componentName, componentName + ".js")
})

export default async function(eleventyConfig) {
  eleventyConfig.addPlugin(litPlugin, {
    mode: 'worker',
    componentModules: webawesomeComponents
  });

  eleventyConfig.addPassthroughCopy({
    "./node_modules/@awesome.me/webawesome": "webawesome",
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
