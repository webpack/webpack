globalThis.crossChunkInitEffects.push("declarations");

// a function declaration stays at the top level, so it runs before its line
export const early = hoisted();

export function hoisted() {
	return "hoisted";
}

// no semicolon: the next declaration must not continue this one
export let count = 0
export const increment = () => ++count;

export class Point {
	constructor(x) {
		this.x = x;
	}

	get double() {
		return new Point(this.x * 2);
	}
}

// a class or function declaration ends its statement without a semicolon
let separated = 0
export class Empty {}
[1, 2].forEach((n) => {
	separated += n;
})
export function last() {
	return "last";
}
[3].forEach((n) => {
	separated += n;
});
// automatic semicolon insertion ends this declaration
var unterminated
[4].forEach((n) => {
	separated += n;
});
if (unterminated === undefined) var unset = "unset";
else unset = "set";
export { separated, unset };

export const {
	a,
	b: [c]
} = { a: "a", b: ["c"] };

let total = 0;
for (var index = 0; index < 3; index++) total += index;

if (globalThis.crossChunkInitEffects) {
	// a block's `const` stays in the block, its `var` reaches the module scope
	const suffix = "ed";
	var nested = `nest${suffix}`;
}

for (var key in { only: 1 }) total += key.length;

export { index, total, nested, key };

// a `var` under any statement reaches the module scope, one in a function doesn't
let loops = "";
while (!loops) var whileVar = (loops = "w");
do var doVar = "d";
while (!loops);
labeled: {
	var labeledVar = "l";
	break labeled;
}
try {
	var tryVar = "t";
	throw new Error("c");
} catch (error) {
	var catchVar = error.message;
} finally {
	var finallyVar = "f";
}
switch (loops) {
	case "w":
		var caseVar = "s";
}
function inner() {
	var scoped = "i";
	return scoped;
}

export const statements = () =>
	[whileVar, doVar, labeledVar, tryVar, catchVar, finallyVar, caseVar, inner()].join("");
