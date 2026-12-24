import webpack from "../../lib/index.js";

/** @import { Configuration } from "webpack" */

// In your project: `import webpack from "webpack"`
const { SourceProcessor, htmlPlugin, sanitizePlugin } = webpack.markdown.syntax;

const markdownToHtml = new SourceProcessor()
	// Shows raw HTML as text and drops URLs such as `javascript:`. Leave it out
	// only for Markdown you trust, to keep the HTML it holds.
	.use(sanitizePlugin)
	// Prints HTML instead of Markdown
	.use(htmlPlugin);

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
					 * Runs before the HTML is parsed for dependencies
					 * @param {string} source the Markdown source
					 * @returns {string} the HTML it converts to
					 */
					template: (source) =>
						markdownToHtml.process(source, {
							mode: "minify",
							// Tables, task lists, strikethrough, footnotes and bare URLs
							dialect: "gfm",
							// Recognized at the start of the file, and left out of the HTML
							frontmatter: "yaml"
						}).code,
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
