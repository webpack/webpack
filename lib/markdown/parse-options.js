/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * @typedef {"commonmark" | "gfm"} MarkdownDialect
 */

/**
 * @typedef {"yaml" | "toml"} MarkdownFrontmatterKind
 */

/**
 * @typedef {{ type: MarkdownFrontmatterKind, marker: string }} MarkdownFrontmatterMatter
 */

/**
 * Frontmatter kinds to recognize at the document start.
 * `true` means YAML (`---`); pass `"toml"` or an array for TOML (`+++`) too.
 * @typedef {boolean | MarkdownFrontmatterKind | MarkdownFrontmatterKind[]} MarkdownFrontmatterOption
 */

/**
 * @typedef {object} NormalizedMarkdownOptions
 * @property {MarkdownDialect} dialect parse dialect
 * @property {MarkdownFrontmatterMatter[]} frontmatter matters enabled at the document start
 */

/**
 * Normalize parse/process options for the markdown SoA parser.
 * @param {{ dialect?: MarkdownDialect, frontmatter?: MarkdownFrontmatterOption }=} options raw options
 * @returns {NormalizedMarkdownOptions} dialect and frontmatter matters
 */
const normalizeMarkdownOptions = (options = {}) => {
	const dialect = options.dialect === "gfm" ? "gfm" : "commonmark";
	/** @type {MarkdownFrontmatterMatter[]} */
	const frontmatter = [];
	const raw = options.frontmatter;
	/**
	 * @param {MarkdownFrontmatterKind} kind yaml or toml
	 * @returns {void}
	 */
	const add = (kind) => {
		for (let i = 0; i < frontmatter.length; i++) {
			if (frontmatter[i].type === kind) return;
		}
		frontmatter.push({
			type: kind,
			marker: kind === "toml" ? "+" : "-"
		});
	};
	if (raw === true) {
		add("yaml");
	} else if (raw === "yaml" || raw === "toml") {
		add(raw);
	} else if (Array.isArray(raw)) {
		for (let i = 0; i < raw.length; i++) {
			const kind = raw[i];
			if (kind === "yaml" || kind === "toml") add(kind);
		}
	}
	return { dialect, frontmatter };
};

module.exports = {
	normalizeMarkdownOptions
};
