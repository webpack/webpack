// No large Markdown ships in the repo that a release leaves as it is, so
// generate one. It is a README as projects write it: headings, prose with
// emphasis, links and code spans, nested and task lists, fenced code, quotes,
// tables, raw HTML, references and footnotes.

/**
 * @param {number} sections number of repeated sections
 * @returns {string} generated Markdown document
 */
export default function createMarkdown(sections) {
	let out = "# Benchmark &amp; Co\n\n[![build][badge]][home]\n\n";
	for (let i = 0; i < sections; i++) {
		out += `## Section ${i}

Paragraph ${i} with *emphasis*, **strong text**, \`code ${i}\`, a
[link](https://example.com/${i}?a=1&b=2 "Title ${i}") and [a reference][ref-${i}].
A hard break follows,\\
then https://example.com/auto/${i}, ~~deleted~~ and an escaped \\*star\\*.[^${i}]

- first item
- second item with ![an image](./images/${i}.png)
  1. nested one
  2. nested two

     with a paragraph of its own
- [x] done
- [ ] open

> A quote with **strong** text
> over two lines
>
> > and a nested one &mdash; ${i}

\`\`\`js
const value${i} = require("./value-${i}");
if (value${i} < 2 && value${i} > 0) console.log("<b>");
\`\`\`

| Option | Type | Description |
| :--- | :---: | ---: |
| \`name${i}\` | \`{String}\` | The *name* \\| alias |
| \`size${i}\` | \`{Number}\` | The [size](#section-${i}) |

<details open>
<summary>More ${i}</summary>
</details>

Inline <kbd>Ctrl</kbd> and [a script](javascript:alert(${i})).

[ref-${i}]: https://example.com/ref/${i} 'Reference ${i}'
[^${i}]: Footnote ${i} with \`code\`.

`;
	}
	return `${out}[badge]: https://example.com/badge.svg\n[home]: https://example.com/\n`;
}
