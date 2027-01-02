"use strict";

// What the JavaScript parser calls back while it runs, which may run it again.

const { parse } = require("../../../../tooling/ironclad/js-parser-entry");

const source = "/* one */ const a = [1, 2, ...b, `x${c /* two */}y`]; // three\nfunction f({ a, b: [c] }, ...d) { switch (a) { case 1: /* four */ break; default: for (let i = 0, j; ;) { /* five */ } } }\nclass A { static { let x; /* six */ } m(/* seven */) { return (q, /* eight */ r) => q; } }";
const inner = "let z = [1, /* in */ 2]; class B { static { y; } } (a, b) => ({ c: [d, e] });";
exports.comments = () => { const seen = []; const n = parse(source, 0, { ecmaVersion: 2024, onComment: (isBlock, text) => { seen.push(text, parse(inner, 0, { ecmaVersion: 2024 })); } }); return [n, seen]; };
exports.deep = () => { const seen = []; const go = (depth) => parse(source, 0, { ecmaVersion: 2024, onComment: (isBlock, text, start, end, startLoc, endLoc) => { seen.push(`${depth}${text}`, startLoc, endLoc); if (depth < 2) seen.push(go(depth + 1)); } }); return [go(0), seen.length, seen]; };
exports.array = () => { const list = []; const n = parse(source, 0, { ecmaVersion: 2024, onComment: list, ranges: true, locations: true }); return [n, list]; };
exports.locations = () => { const list = []; const n = parse("/* a */\n b // c", 0, { ecmaVersion: 2024, locations: true, onComment: (isBlock, text, start, end, from, to) => { list.push(from.line, from.column, to.line, to.column, parse(inner, 0, {ecmaVersion: 2024})); } }); return [n, list]; };
exports.tokens = () => { const seen = []; const n = parse("a + [b, c]", 0, { ecmaVersion: 2024, onToken: (token) => { seen.push(token.start, token.end, parse(inner, 0, { ecmaVersion: 2024 })); } }); return [n, seen]; };
exports.errors = () => { const seen = []; const n = parse("let a; let a; /* x */ let b; let b;", 0, { ecmaVersion: 2024, parseError: (input, code, start) => { seen.push(code, start, parse(inner, 0, { ecmaVersion: 2024 })); } }); return [n, seen]; };
exports.thrown = () => { const seen = []; try { parse(source, 0, { ecmaVersion: 2024, onComment: (isBlock, text) => { try { parse("let let = ", 0, { ecmaVersion: 2024 }); } catch (err) { seen.push(err.name, err.message); } if (text === " five ") throw new RangeError("mine"); } }); } catch (err) { seen.push(err.message); } return [seen, parse(inner, 0, { ecmaVersion: 2024 })]; };
