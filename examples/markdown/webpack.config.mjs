import webpack from "../../lib/index.js";

/** @import { Configuration } from "webpack" */

// In your project: `import webpack from "webpack"`
// Experimental: `webpack.markdown.syntax` may change in any release
const { SourceProcessor, htmlPlugin, sanitizePlugin } = webpack.markdown.syntax;

const markdownToHtml = new SourceProcessor().use([
	// Shows raw HTML as text and drops URLs such as `javascript:`. Leave it out
	// only for Markdown you trust, to keep the HTML it holds.
	sanitizePlugin,
	// Prints HTML instead of Markdown
	htmlPlugin
]);

/** @type {Configuration} */
const config = {
	// mode: "development" || "production",
	module: {
		rules: [
			// To convert Markdown syntax to HTML: webpack's built-in HTML support
			// parses the converted markup, so images and other URLs it references
			// are bundled and rewritten — no `html-loader` needed
			{
				test: /\.(md|markdown|mdown|mkdn|mkd|mdwn|mkdown|ron)$/i,
				exclude: /(raw-to-string|raw-to-uint8-array)\.md/,
				type: "html",
				parser: {
					/**
					 * Runs before the HTML is parsed for dependencies. webpack watches the
					 * Markdown file itself; pass any other file you read here to
					 * `addDependency` of the second argument, to rebuild when it changes.
					 * @param {string} source the Markdown source
					 * @returns {Promise<string>} the HTML it converts to
					 */
					template: async (source) => {
						const { code } = await markdownToHtml.processAsync(source, {
							mode: "minify",
							// Tables, task lists, strikethrough, footnotes and bare URLs
							dialect: "gfm",
							// Recognized at the start of the file, and left out of the HTML
							frontmatter: "yaml"
						});
						return code;
					},
					// The result is a fragment, not a full document
					as: "template"
				},
				generator: {
					// Export the HTML as a string instead of emitting a page
					extract: false
				}
			},
			// Import Markdown as a string
			{
				test: /raw-to-string\.md$/,
				type: "asset/source"
			}
		]
	}
};

export default config;
