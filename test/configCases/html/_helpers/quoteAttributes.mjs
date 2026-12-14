// The same helper as `quoteAttributes.js`, as an ES module: importing the
// CommonJS copy adds interop runtime to every bundle that does.

// HTML whitespace is ASCII only: a no-break space belongs to the value
const TAG =
	/<[a-zA-Z][^\t\n\f\r />]*(?:[\t\n\f\r ]+[^\t\n\f\r "'>/=]+(?:[\t\n\f\r ]*=[\t\n\f\r ]*(?:"[^"]*"|'[^']*'|[^\t\n\f\r "'=<>`]+))?)*[\t\n\f\r ]*\/?>/g;
const ATTRIBUTE =
	/([\t\n\f\r ]+)([^\t\n\f\r "'>/=]+)(?:([\t\n\f\r ]*=[\t\n\f\r ]*)(?:("[^"]*"|'[^']*')|([^\t\n\f\r "'=<>`]+)))?/g;
// A `<script>` or `<style>` body is text, so tag-like parts in it stay as written
const RAW_TEXT_TAG = /^<(script|style)[\t\n\f\r />]/i;

/**
 * @param {string} tag a start tag
 * @returns {string} the tag with each unquoted attribute value quoted
 */
const quoteTag = (tag) =>
	tag.replace(ATTRIBUTE, (match, space, name, equals, quoted, bare) =>
		bare === undefined ? match : `${space}${name}${equals}"${bare}"`
	);

/**
 * Wraps every unquoted attribute value of every start tag in double quotes, so
 * assertions written against unminified HTML also hold for minified HTML.
 * @param {string} html HTML text, minified or not
 * @returns {string} the same HTML with each unquoted attribute value quoted
 */
const quoteAttributes = (html) => {
	let result = "";
	let last = 0;
	TAG.lastIndex = 0;
	let match;
	while ((match = TAG.exec(html)) !== null) {
		result += html.slice(last, match.index) + quoteTag(match[0]);
		last = TAG.lastIndex;
		const rawText = RAW_TEXT_TAG.exec(match[0]);
		if (rawText !== null) {
			const end = html
				.toLowerCase()
				.indexOf(`</${rawText[1].toLowerCase()}`, last);
			last = end === -1 ? html.length : end;
			result += html.slice(TAG.lastIndex, last);
			TAG.lastIndex = last;
		}
	}
	return result + html.slice(last);
};

export default quoteAttributes;
