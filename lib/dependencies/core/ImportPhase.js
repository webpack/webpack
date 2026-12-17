/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Haijie Xie @hai-x
*/

"use strict";

const memoize = require("../../util/memoize");

// the parse that hands a node its id loaded the parser already
const getPart = memoize(() => require("../../javascript/syntax").parser.Part);

const getCommentCompilationWarning = memoize(() =>
	require("../../errors/CommentCompilationWarning")
);

/**
 * @import JavascriptParser, {
 * 	JavascriptNodeReader
 * } from "../../javascript/JavascriptParser.js"
 */
/** @import { MagicCommentOptions } from "../../util/magicComment.js" */

/** @typedef {typeof ImportPhase.Evaluation | typeof ImportPhase.Defer | typeof ImportPhase.Source}  ImportPhaseType */

const ImportPhase = Object.freeze({
	Evaluation: 0b00,
	Defer: 0b01,
	Source: 0b10
});

/** @typedef {"defer" | "source" | "evaluation"} ImportPhaseName */

/**
 * Defines the import phase utils type used by this module.
 * @typedef {object} ImportPhaseUtils
 * @property {(phase: ImportPhaseType | undefined) => boolean} isEvaluation true if phase is evaluation
 * @property {(phase: ImportPhaseType | undefined) => boolean} isDefer true if phase is defer
 * @property {(phase: ImportPhaseType | undefined) => boolean} isSource true if phase is source
 * @property {(phase: ImportPhaseType) => ImportPhaseName} stringify return stringified name of phase
 */

/** @type {ImportPhaseUtils} */
const ImportPhaseUtils = {
	isEvaluation(phase) {
		return phase === ImportPhase.Evaluation;
	},
	isDefer(phase) {
		return phase === ImportPhase.Defer;
	},
	isSource(phase) {
		return phase === ImportPhase.Source;
	},
	stringify(phase) {
		switch (phase) {
			case ImportPhase.Defer:
				return "defer";
			case ImportPhase.Source:
				return "source";
			default:
				return "evaluation";
		}
	}
};

/**
 * Defines the get comment options type used by this module.
 * @typedef {() => MagicCommentOptions | null} GetCommentOptions
 */

/**
 * Defines the get import phase callback.
 * @callback GetImportPhase
 * @param {JavascriptParser} parser parser
 * @param {number} node the import or export, its id in the tree walk
 * @param {GetCommentOptions | undefined} getCommentOptions optional function that returns the comment options object.
 * @param {JavascriptNodeReader} path the reader of the node
 * @returns {ImportPhaseType} import phase
 */

/**
 * Creates an import phase resolver.
 * @param {boolean=} enableDeferPhase enable defer phase detection
 * @param {boolean=} enableSourcePhase enable source phase detection
 * @returns {GetImportPhase} evaluates the import phase for ast node
 */
function createGetImportPhase(enableDeferPhase, enableSourcePhase) {
	return (parser, node, getCommentOptions, path) => {
		if (!enableDeferPhase && !enableSourcePhase) return ImportPhase.Evaluation;

		const phase = path.textOf(getPart().phase, node);
		const range = path.range(node);

		// We now only support `defer import` and `source import` syntax
		const phaseBySyntax =
			phase === "defer" && enableDeferPhase
				? ImportPhase.Defer
				: phase === "source" && enableSourcePhase
					? ImportPhase.Source
					: ImportPhase.Evaluation;

		getCommentOptions =
			getCommentOptions ||
			(() => {
				const { options, errors } = parser.parseCommentOptions(range);
				if (errors) {
					const CommentCompilationWarning = getCommentCompilationWarning();
					for (const e of errors) {
						const { comment } = e;
						parser.state.module.addWarning(
							new CommentCompilationWarning(
								`Compilation error while processing magic comment(-s): /*${comment.value}*/: ${e.message}`,
								parser.getLocation(comment)
							)
						);
					}
				}
				return options;
			});

		const options = getCommentOptions();

		if (!options) {
			return phaseBySyntax;
		}

		if (!options.webpackDefer && !options.webpackSource) {
			return phaseBySyntax;
		}

		const { webpackDefer, webpackSource } = options;

		if (enableDeferPhase && typeof options.webpackDefer !== "undefined") {
			if (typeof webpackDefer === "boolean") {
				return webpackDefer ? ImportPhase.Defer : phaseBySyntax;
			}
			const loc = parser.getLocation(node);
			if (loc) {
				const CommentCompilationWarning = getCommentCompilationWarning();

				parser.state.module.addWarning(
					new CommentCompilationWarning(
						"webpackDefer magic comment expected a boolean value.",
						loc
					)
				);
			}
		}

		if (enableSourcePhase && typeof options.webpackSource !== "undefined") {
			if (typeof webpackSource === "boolean") {
				return webpackSource ? ImportPhase.Source : phaseBySyntax;
			}
			const loc = parser.getLocation(node);
			if (loc) {
				const CommentCompilationWarning = getCommentCompilationWarning();

				parser.state.module.addWarning(
					new CommentCompilationWarning(
						"webpackSource magic comment expected a boolean value.",
						loc
					)
				);
			}
		}

		return phaseBySyntax;
	};
}

module.exports = {
	ImportPhase,
	ImportPhaseUtils,
	createGetImportPhase
};
