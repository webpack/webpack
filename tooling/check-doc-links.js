/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author OpenAI
*/

"use strict";

const { execFileSync } = require("child_process");
const fs = require("fs");
const http = require("http");
const https = require("https");
const path = require("path");
// eslint-disable-next-line import-x/no-extraneous-dependencies -- tooling checks this checkout through its public API
const { html, markdown } = require("webpack");

const ROOT = path.resolve(__dirname, "..");
const HTTP_AGENT = new http.Agent({ proxyEnv: process.env });
const HTTPS_AGENT = new https.Agent({ proxyEnv: process.env });
// An Open Collective place, `/webpack/backer/51/avatar.svg`: whoever ranks there
// now may have no image or site, which a later run finds again.
const RANKED_PLACE_REGEXP =
	/^https:\/\/opencollective\.com\/[^/?#]+\/(?:backer|sponsor)\/\d+\/(?:avatar\.svg|website)(?:[?#]|$)/;

/** @typedef {{ url: string, file: string, line: number, column: number, source: string }} DocLink */
/** @typedef {{ status: "ok" | "broken" | "unverified", reason: string }} LinkResult */
/** @typedef {{ link: DocLink, result: LinkResult }} Finding */

/**
 * Collect links without treating code or comments as Markdown links. Printing
 * happens only for diagnostics, using the same SourceProcessor and printer.
 * @param {string} source a Markdown document
 * @param {string} file its repository-relative name
 * @returns {DocLink[]} its Markdown and embedded HTML destinations
 */
const collectLinks = (source, file) => {
	const { NodeType, Part, Flag } = markdown.syntax.parser;
	/** @type {DocLink[]} */
	const links = [];
	/**
	 * @param {string} url the decoded destination
	 * @param {number} offset its source offset
	 * @param {string} spelling the node's Markdown
	 * @returns {void}
	 */
	const add = (url, offset, spelling) => {
		const before = source.slice(0, offset);
		const lines = before.split(/\r\n|\r|\n/);
		links.push({
			url,
			file,
			line: lines.length,
			column: lines[lines.length - 1].length + 1,
			source: spelling
		});
	};
	/**
	 * @param {string} input Markdown content, including a table cell's inline content
	 * @param {number} offset where it starts in the document
	 * @returns {void}
	 */
	const scan = (input, offset) => {
		new markdown.syntax.SourceProcessor()
			.use({
				[NodeType.Link]: (node) => {
					let url = node.textOf(Part.url) || "";
					if (node.flag(Flag.email) && !url.startsWith("mailto:")) {
						url = `mailto:${url}`;
					}
					add(url, offset + node.start(), node.source());
				},
				[NodeType.Image]: (node) => {
					add(
						node.textOf(Part.url) || "",
						offset + node.start(),
						node.source()
					);
					node.skipChildren();
				},
				[NodeType.ImageReference]: (node) => node.skipChildren(),
				[NodeType.Definition]: (node) =>
					add(
						node.textOf(Part.url) || "",
						offset + node.start(),
						node.source()
					),
				[NodeType.TableRow]: (node) => {
					// Scan each original row once: decoded cells have lost their escapes.
					scan(node.source(), offset + node.start());
					node.skipChildren();
				},
				[NodeType.Html]: (node) => {
					const at = offset + node.start();
					const input = String(node.value());
					const { NodeType, Field } = html.syntax.parser;
					new html.syntax.SourceProcessor()
						.use({
							[NodeType.Element]: (element) => {
								for (const name of ["href", "src", "poster"]) {
									const attribute = element.fieldNamed(Field.attributes, name);
									if (attribute !== 0) {
										add(
											element.value(attribute),
											at + element.start(attribute),
											element.source(attribute)
										);
									}
								}
							}
						})
						.process(input, { fragmentContext: "body" });
				}
			})
			.process(input, { dialect: "gfm", frontmatter: true });
	};
	scan(source, 0);
	return links;
};

/**
 * @param {string} root the checkout root
 * @returns {string[]} maintained Markdown, excluding generated and test documents
 */
const docFiles = (root = ROOT) =>
	execFileSync(
		"git",
		[
			"ls-files",
			"-z",
			"--",
			":(top,glob)*.md",
			":(top,glob)*.markdown",
			":(glob)docs/**/*.md",
			":(glob)docs/**/*.markdown",
			":(glob)tooling/**/*.md",
			":(glob)tooling/**/*.markdown",
			":(glob)examples/**/README.md",
			":(glob)examples/**/README.markdown"
		],
		{ cwd: root, encoding: "utf8" }
	)
		.split("\0")
		.filter(
			(file) =>
				file &&
				file !== "CHANGELOG.md" &&
				(!file.includes("/") ||
					["docs", "tooling", "examples"].includes(file.split("/", 1)[0]))
		)
		.sort();

/**
 * One bounded request. Discard the body as soon as headers arrive, including for
 * GET fallbacks, so checking a download never downloads the entire resource.
 * @param {URL} url the HTTP destination
 * @param {"HEAD" | "GET"} method the request method
 * @param {number} timeout milliseconds, including DNS and connection setup
 * @returns {Promise<{ status: number, location?: string }>} the response headers
 */
const request = (url, method, timeout) =>
	new Promise((resolve, reject) => {
		const client = url.protocol === "https:" ? https : http;
		const outgoing = client.request(
			url,
			{
				method,
				agent: url.protocol === "https:" ? HTTPS_AGENT : HTTP_AGENT,
				headers: { "user-agent": "webpack-doc-links", accept: "*/*" }
			},
			(response) => {
				clearTimeout(timer);
				resolve({
					status: response.statusCode || 0,
					location: response.headers.location
				});
				response.destroy();
				outgoing.destroy();
			}
		);
		const timer = setTimeout(
			() => outgoing.destroy(new Error("request timed out")),
			timeout
		);
		outgoing.on("error", (error) => {
			clearTimeout(timer);
			reject(error);
		});
		outgoing.end();
	});

/**
 * Check a URL once across documents. Redirects have one total deadline; a
 * rejected or missing HEAD response is confirmed with GET before reporting it.
 * @param {string} destination an absolute HTTP(S) URL
 * @param {number=} timeout milliseconds for the entire check
 * @returns {Promise<LinkResult>} a confirmed failure or an explicit unverified result
 */
const checkRemote = async (destination, timeout = 15000) => {
	const deadline = Date.now() + timeout;
	let url = new URL(destination);
	/** @type {"HEAD" | "GET"} */
	let method = "HEAD";
	/** @type {Set<string>} */
	const visited = new Set();
	try {
		for (let redirects = 0; redirects <= 8; redirects++) {
			const key = `${method} ${url.href}`;
			if (visited.has(key)) {
				return { status: "unverified", reason: "redirect loop" };
			}
			visited.add(key);
			const remaining = deadline - Date.now();
			if (remaining <= 0) {
				return { status: "unverified", reason: "request timed out" };
			}
			const response = await request(url, method, remaining);
			if (
				[301, 302, 303, 307, 308].includes(response.status) &&
				response.location
			) {
				url = new URL(response.location, url);
				if (url.protocol !== "http:" && url.protocol !== "https:") {
					return { status: "unverified", reason: "redirect to a non-HTTP URL" };
				}
				continue;
			}
			if (
				method === "HEAD" &&
				[403, 404, 405, 410, 501].includes(response.status)
			) {
				method = "GET";
				url = new URL(destination);
				visited.clear();
				redirects = -1;
				continue;
			}
			const reason = `HTTP ${response.status}`;
			if (response.status === 404 || response.status === 410) {
				return {
					status: RANKED_PLACE_REGEXP.test(destination)
						? "unverified"
						: "broken",
					reason
				};
			}
			return {
				status:
					response.status >= 200 && response.status < 300 ? "ok" : "unverified",
				reason
			};
		}
		return { status: "unverified", reason: "too many redirects" };
	} catch (error) {
		return {
			status: "unverified",
			reason: error instanceof Error ? error.message : String(error)
		};
	}
};

/**
 * @param {DocLink} link a document destination
 * @param {string} root the checkout root
 * @returns {{ remote: string } | LinkResult} a normalized HTTP URL, local check, or skipped scheme
 */
const destinationOf = (link, root) => {
	const target = link.url;
	if (!target || target.startsWith("#")) {
		return { status: "ok", reason: "same document" };
	}
	try {
		if (target.startsWith("//") || /^https?:/i.test(target)) {
			const url = new URL(target.startsWith("//") ? `https:${target}` : target);
			url.hash = "";
			return { remote: url.href };
		}
		if (/^[a-z][a-z0-9+.-]*:/i.test(target)) {
			return { status: "ok", reason: "non-HTTP scheme" };
		}
		const filename = decodeURIComponent(target.split(/[?#]/, 1)[0]);
		const resolved = filename.startsWith("/")
			? path.resolve(root, `.${filename}`)
			: path.resolve(root, path.dirname(link.file), filename);
		return fs.existsSync(resolved)
			? { status: "ok", reason: "local file" }
			: { status: "broken", reason: "local file does not exist" };
	} catch (error) {
		return {
			status: "broken",
			reason: `invalid destination: ${error instanceof Error ? error.message : String(error)}`
		};
	}
};

/**
 * @param {DocLink[]} links the document links
 * @param {{ root?: string, concurrency?: number, timeout?: number }=} options check options
 * @returns {Promise<{ checked: number, findings: Finding[] }>} one remote request per destination, with every occurrence reported
 */
const checkLinks = async (
	links,
	{ root = ROOT, concurrency = 8, timeout = 15000 } = {}
) => {
	if (!Number.isInteger(concurrency) || concurrency < 1) {
		throw new Error("concurrency must be a positive integer");
	}
	if (!Number.isFinite(timeout) || timeout <= 0) {
		throw new Error("timeout must be positive");
	}
	/** @type {Map<string, DocLink[]>} */
	const remotes = new Map();
	/** @type {Finding[]} */
	const findings = [];
	for (const link of links) {
		const target = destinationOf(link, root);
		if ("remote" in target) {
			const occurrences = remotes.get(target.remote);
			if (occurrences) occurrences.push(link);
			else remotes.set(target.remote, [link]);
		} else if (target.status !== "ok") {
			findings.push({ link, result: target });
		}
	}
	const pending = [...remotes];
	let next = 0;
	await Promise.all(
		Array.from({ length: Math.min(concurrency, pending.length) }, async () => {
			while (next < pending.length) {
				const [url, occurrences] = pending[next++];
				const result = await checkRemote(url, timeout);
				if (result.status !== "ok") {
					for (const link of occurrences) findings.push({ link, result });
				}
			}
		})
	);
	findings.sort(
		(a, b) =>
			a.link.file.localeCompare(b.link.file) ||
			a.link.line - b.link.line ||
			a.link.column - b.link.column
	);
	return { checked: remotes.size, findings };
};

/**
 * Render a diagnostic's Markdown with webpack's printer, keeping output short
 * even when the link was written as a multiline definition or HTML element.
 * @param {Finding} finding a failed or unverified link
 * @returns {string} a source location and normalized Markdown excerpt
 */
const formatFinding = ({ link, result }) => {
	const { code } = new markdown.syntax.SourceProcessor().process(link.source, {
		mode: "beautify",
		dialect: "gfm"
	});
	return `${link.file}:${link.line}:${link.column}: ${result.status === "broken" ? "ERROR" : "WARN"} ${result.reason}: ${link.url}\n  ${code.split(/\s+/).join(" ").slice(0, 240)}`;
};

/**
 * @param {string[]=} files documents to check, or the maintained tracked docs
 * @returns {Promise<number>} the command's exit code
 */
const main = async (files = process.argv.slice(2)) => {
	const selected = files.length === 0 ? docFiles() : files;
	/** @type {DocLink[]} */
	const links = [];
	for (const file of selected) {
		links.push(
			...collectLinks(fs.readFileSync(path.resolve(ROOT, file), "utf8"), file)
		);
	}
	const { checked, findings } = await checkLinks(links);
	for (const finding of findings) console.log(formatFinding(finding));
	const broken = findings.filter(
		({ result }) => result.status === "broken"
	).length;
	const unverified = findings.length - broken;
	console.log(
		`Checked ${selected.length} documents, ${links.length} links, ${checked} unique HTTP URLs: ${broken} broken, ${unverified} unverified.`
	);
	return broken !== 0 ? 1 : 0;
};

if (require.main === module) {
	main().then(
		(code) => {
			process.exitCode = code;
		},
		(error) => {
			console.error(error);
			process.exitCode = 1;
		}
	);
}

module.exports = {
	checkLinks,
	checkRemote,
	collectLinks,
	destinationOf,
	docFiles,
	formatFinding,
	main
};
