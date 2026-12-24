import fs from "fs";
import { createRequire } from "module";
import path from "path";
import { fileURLToPath } from "url";

/** @import { SyntaxTree } from "../../../lib/javascript/syntax-parser.js" */
/** @import { Bench } from "tinybench" */

const require = createRequire(import.meta.url);

const JavascriptParser = require("../../../lib/javascript/JavascriptParser.js");
const { analyzeScope } = require("../../../lib/javascript/ScopeAnalyzer.js");
const { ScopeLog, parseProgram, readParsedTree, takeParsedTree } =
	require("../../../lib/javascript/syntax.js").parser;

/** @type {typeof JavascriptParser} */

// Read a file that ships inside a package, resolved via the package's
// package.json so an `exports` map can't block a deep path (fs bypasses it).
/**
 * @param {string} pkg package name
 * @param {string} rel path within the package
 * @returns {string} file contents
 */
const readPkgFile = (pkg, rel) =>
	fs.readFileSync(
		path.join(path.dirname(require.resolve(`${pkg}/package.json`)), rel),
		"utf8"
	);

const typescriptSource = fs.readFileSync(
	require.resolve("typescript6/lib/typescript.js"),
	"utf8"
);
// "three" import condition resolves to build/three.module.js
const threeEsmSource = fs.readFileSync(
	fileURLToPath(import.meta.resolve("three")),
	"utf8"
);
const lodashSource = readPkgFile("lodash", "lodash.js");

/**
 * @param {string} code source code
 * @param {"auto" | "module" | "script"} sourceType source type
 * @returns {number} the parsed program, its scopes logged, in the tree `A` reads
 */
const parse = (code, sourceType) =>
	JavascriptParser._parseScopes(code, {
		sourceType,
		ranges: true,
		importPhases: false
	});

/**
 * Parses a source on the first call, a warm-up, so a process running another
 * bench never pays for it, and keeps its tree and scope log for the analyses.
 * @param {string} code source code
 * @param {"auto" | "module" | "script"} sourceType source type
 * @returns {() => void} analyses the program, `A` pointed at its tree first
 */
const parseOnce = (code, sourceType) => {
	/** @type {number} */
	let program;
	/** @type {SyntaxTree | undefined} */
	let tree;
	/** @type {SyntaxTree["_scopeLog"]} */
	let log;
	return () => {
		if (tree === undefined) {
			// a log of its own: `_parseScopes` refills one shared log on every parse
			program = /** @type {number} */ (
				parseProgram(code, 0, { sourceType, scopes: new ScopeLog() })
			);
			tree = /** @type {SyntaxTree} */ (takeParsedTree());
			// an analysis takes the log off the tree, so each run puts it back
			log = tree._scopeLog;
		}
		readParsedTree(tree, code);
		tree._scopeLog = log;
		analyzeScope(program);
	};
};

const analyzeTypescript = parseOnce(typescriptSource, "auto");
const analyzeThreeEsm = parseOnce(threeEsmSource, "module");
const analyzeLodash = parseOnce(lodashSource, "auto");

/**
 * @param {Bench} bench bench
 * @returns {void}
 */
export default (bench) => {
	// ---- scope analysis over a pre-parsed tree ----
	// The regression gate for analyzer changes: no parse noise.
	bench.add(
		"unit benchmark \"js-scope-analyzer-unit\", analyze 'typescript.js'",
		analyzeTypescript
	);
	bench.add(
		"unit benchmark \"js-scope-analyzer-unit\", analyze 'three.module.js'",
		analyzeThreeEsm
	);
	bench.add(
		"unit benchmark \"js-scope-analyzer-unit\", analyze 'lodash.js'",
		analyzeLodash
	);

	// ---- parse only, for the parse-vs-analyze split ----
	bench.add(
		"unit benchmark \"js-scope-analyzer-unit\", parse 'typescript.js'",
		() => {
			parse(typescriptSource, "auto");
		}
	);
	bench.add(
		"unit benchmark \"js-scope-analyzer-unit\", parse 'three.module.js'",
		() => {
			parse(threeEsmSource, "module");
		}
	);
	bench.add(
		"unit benchmark \"js-scope-analyzer-unit\", parse 'lodash.js'",
		() => {
			parse(lodashSource, "auto");
		}
	);

	// ---- end to end, the shape the concatenation path actually pays ----
	bench.add(
		"unit benchmark \"js-scope-analyzer-unit\", parse+analyze 'typescript.js'",
		() => {
			analyzeScope(parse(typescriptSource, "auto"));
		}
	);
	bench.add(
		"unit benchmark \"js-scope-analyzer-unit\", parse+analyze 'three.module.js'",
		() => {
			analyzeScope(parse(threeEsmSource, "module"));
		}
	);
	bench.add(
		"unit benchmark \"js-scope-analyzer-unit\", parse+analyze 'lodash.js'",
		() => {
			analyzeScope(parse(lodashSource, "auto"));
		}
	);
};
