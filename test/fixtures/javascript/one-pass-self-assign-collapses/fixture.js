"use strict";

/** @typedef {import("../../../../lib/javascript/syntax-parser").JavascriptProcessOptions & { mode: "minify" }} Options */
/** @typedef {{ first: string, next: string, plain: string, renamed: string, renamePlain: string }} Phases */
/** @typedef {{ input: string, file: string, sourceType: "script" | "module", options: Options, label: string, sourceEquivalent: boolean, unchanged: boolean, control: Phases }} Profile */

/**
 * Keeps a committed final compound write separate from remaining real writes.
 * @param {Parameters<import("../../../helpers/fixture").Check>[0]} _result the print, unused here
 * @param {import("../../../helpers/fixture").CheckContext} context the written source
 * @returns {{ profiles: number, actualScript: number, actualModule: number, recovered: boolean }} the exercised checks
 */
module.exports.returnedWriteData = (_result, context) => {
  const fs = require("fs");
  const os = require("os");
  const path = require("path");
  const { execFileSync } = require("child_process");
  const {
    TraceMap,
    decodedMappings,
    originalPositionFor,
  } = require("@jridgewell/trace-mapping");
  const syntax = require("webpack").javascript.syntax;
  const processor = new syntax.SourceProcessor()
    .use(syntax.compressionPlugin)
    .use(syntax.manglePlugin);
  /** @type {Options} */
  const canonical = {
    mode: "minify",
    sourceType: "module",
    module: true,
    compress: {},
    mangle: true,
  };
  const first = processor.process(context.source, canonical).code;
  if (
    // Its functions declaring one `var` unwrap where printed again.
    processor.process(first, { ...canonical, mangle: false }).code.length >
      first.length ||
    !first.includes("(),4,function()")
  ) {
    throw new Error(
      "the committed compound write still needs a compression pass",
    );
  }
  const temporary = fs.mkdtempSync(
    path.join(os.tmpdir(), "webpack-returned-write-"),
  );
  /** @type {Map<string, string>} */
  const native = new Map();
  /** @type {Profile[]} */
  const profiles = JSON.parse(
    fs.readFileSync(path.join(__dirname, "profiles.json"), "utf8"),
  );
  let actualScript = 0;
  let actualModule = 0;
  /**
   * Runs written inputs and every print in the actual requested native goal.
   * @param {string} code the input or print
   * @param {"script" | "module"} goal the real source goal
   * @returns {string} the exact native receipt, including authored output
   */
  const execute = (code, goal) => {
    const key = `${goal}\0${code}`;
    const found = native.get(key);
    if (found !== undefined) return found;
    const file = path.join(
      temporary,
      `${native.size}.${goal === "module" ? "mjs" : "js"}`,
    );
    fs.writeFileSync(file, code);
    const transcript = execFileSync(
      process.execPath,
      [
        path.join(
          __dirname,
          "../javascript-minifier-mangling-a-syntax-tree-should-not-read-an-outer-name-where/owned-native.cjs",
        ),
        file,
        goal,
      ],
      { encoding: "utf8", timeout: 5000 },
    );
    /** @type {{ goal: string, namespace: string[] | null, threw: { name: string } | null, probe: { strict: boolean, arguments: boolean } }} */
    const answer = JSON.parse(transcript);
    if (
      answer.goal !== goal ||
      (goal === "module" &&
        (!answer.probe.strict ||
          !answer.probe.arguments ||
          (answer.threw === null && !Array.isArray(answer.namespace))))
    ) {
      throw new Error(`returned write did not execute as ${goal}`);
    }
    native.set(key, transcript);
    return transcript;
  };
  try {
    for (const profile of profiles) {
      const source = fs.readFileSync(
        path.join(__dirname, profile.file),
        "utf8",
      );
      const options = {
        ...profile.options,
        mode: /** @type {const} */ ("minify"),
      };
      const initial = processor.process(source, options).code;
      /** @type {Phases} */
      const phases = {
        first: initial,
        next: processor.process(initial, { ...options, mangle: false }).code,
        plain: processor.process(initial, {
          ...options,
          compress: false,
          mangle: false,
        }).code,
        renamed: processor.process(initial, {
          ...options,
          compress: false,
          mangle: true,
        }).code,
        renamePlain: "",
      };
      phases.renamePlain = processor.process(phases.renamed, {
        ...options,
        compress: false,
        mangle: false,
      }).code;
      if (
        profile.unchanged &&
        JSON.stringify(phases) !== JSON.stringify(profile.control)
      ) {
        throw new Error(
          `${profile.input} changed a retained owner as ${profile.sourceType}`,
        );
      }
      const prefix = profile.input.startsWith("unknown")
        ? fs.readFileSync(path.join(__dirname, "native-setup.mjs"), "utf8")
        : "";
      const sourceReceipt = execute(prefix + source, profile.sourceType);
      for (const phase of /** @type {const} */ ([
        "first",
        "next",
        "plain",
        "renamed",
        "renamePlain",
      ])) {
        // Reflected callbacks already have phase-dependent baseline prints.
        // Keep those exact phase oracles; no authored output is normalized.
        const expected = profile.sourceEquivalent
          ? sourceReceipt
          : execute(prefix + profile.control[phase], profile.sourceType);
        if (execute(prefix + phases[phase], profile.sourceType) !== expected) {
          throw new Error(
            `${profile.input} changed ${phase} output as ${profile.sourceType}`,
          );
        }
      }
      if (
        !profile.unchanged &&
        phases.next.length > phases.first.length
      ) {
        throw new Error(
          "a qualified Module compound write still needs compression",
        );
      }
      const mapped = processor.process(source, {
        ...options,
        source: profile.file,
        content: source,
      });
      if (mapped.code !== initial || mapped.map.sourcesContent[0] !== source) {
        throw new Error("mapping changed a returned write print");
      }
      const generated = mapped.code.split("\n");
      const original = source.split("\n");
      const trace = new TraceMap(mapped.map);
      for (const [line, segments] of decodedMappings(trace).entries()) {
        for (const segment of segments) {
          if (
            line >= generated.length ||
            segment[0] < 0 ||
            segment[0] > generated[line].length
          ) {
            throw new Error("returned write has an invalid generated mapping");
          }
          if (segment.length === 1) continue;
          const [, index, sourceLine, column] = segment;
          if (
            index < 0 ||
            index >= trace.sources.length ||
            sourceLine < 0 ||
            sourceLine >= original.length ||
            column < 0 ||
            column > original[sourceLine].length
          ) {
            throw new Error("returned write has an invalid original mapping");
          }
        }
      }
      if (profile.sourceType === "script") actualScript++;
      else actualModule++;
    }
    const mapped = processor.process(context.source, {
      ...canonical,
      source: "index.js",
      content: context.source,
    });
    const parsed = syntax.parser.parseProgram(mapped.code, 0, {
      sourceType: "module",
    });
    const tree =
      typeof parsed === "number"
        ? syntax.parser.toEstreeObject(parsed)
        : parsed;
    const literal = tree.body[0].expression.arguments[3];
    const position = originalPositionFor(new TraceMap(mapped.map), {
      line: 1,
      column: literal.start,
    });
    const offset = context.source.indexOf("compound(1)");
    const before = context.source.slice(0, offset);
    if (
      mapped.code.slice(literal.start, literal.end) !== "4" ||
      position.source !== "index.js" ||
      position.line !== before.split("\n").length ||
      position.column !== offset - before.lastIndexOf("\n") - 1
    ) {
      throw new Error("the scalar lost its original compound call mapping");
    }
    let failedCounter = false;
    try {
      processor.process(context.source, {
        ...canonical,
        mangle: {
          nthIdentifier: {
            get() {
              throw new Error("owned counter failure");
            },
            reset() {},
            consider() {},
            sort() {},
          },
        },
      });
    } catch (error) {
      failedCounter =
        error instanceof Error && error.message === "owned counter failure";
    }
    if (
      !failedCounter ||
      processor.process(context.source, canonical).code !== first
    ) {
      throw new Error("returned write state survived a failed name counter");
    }
    let failedParse = false;
    try {
      processor.process(
        fs.readFileSync(path.join(__dirname, "invalid.mjs"), "utf8"),
        canonical,
      );
    } catch (error) {
      failedParse = error instanceof Error && error.name === "SyntaxError";
    }
    if (
      !failedParse ||
      processor.process(context.source, canonical).code !== first
    ) {
      throw new Error("returned write state survived a failed parse");
    }
    return {
      profiles: profiles.length,
      actualScript,
      actualModule,
      recovered: true,
    };
  } finally {
    fs.rmSync(temporary, { recursive: true, force: true });
  }
};
