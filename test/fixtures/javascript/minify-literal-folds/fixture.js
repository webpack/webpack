"use strict";

// Each program and the one-pass minify of it, with mangling off.
module.exports.cases = [
	{
		source: "+(1n || 2);",
		code: "+1n;"
	},
	{
		source:
			"function f(arr) { return [].concat(arr, arr.pop()).concat(1) }",
		code: "function f(arr){return[].concat(arr,arr.pop(),1)}"
	},
	{
		source:
			"function defaultFirst(a = 1, b) {} function plain(a, b) {} console.log(defaultFirst.length, plain.length);",
		code: "function defaultFirst(){}function plain(a,b){}console.log(0,2);"
	},
	{
		source:
			'f([][-1]);f([][1]);f([x(), 2, y()][-1]);f([].invalid);f([]["invalid"]);f([].push);f([x(), 1].push);f([x(), 1].push());',
		code: 'f([][-1]),f([][1]),f((x(),void y())),f(void 0),f(void 0),f([].push),f([x()].push),f([x(),1].push());'
	},
	{
		source:
			"f({a: foo(), b: 5}.__proto__);f({a: foo(), b: bar()}.invalid);",
		code: "f((foo(),{}.__proto__)),f((foo(),void bar()));"
	},
	{
		source: "a-0;",
		code: "a-0;"
	},
	{
		source: 'x = "abcde".replaceAll("bcd","c");',
		code: 'x="abcde".replaceAll("bcd","c");'
	},
	{
		source: "function f(x, y){return [1].concat(x).concat(y)}",
		code: "function f(x,y){return[1].concat(x).concat(y)}"
	},
	{
		source: "f((x-4)+1);",
		code: "f(x-4+1);"
	}
];

module.exports.moduleCases = [
	{
		source:
			"const SIZE = 4; const SIZE_SHIFT = 2; const START_OFFSET = 0; const TYPE_OFFSET = 1; export let start = buffer[(index << SIZE_SHIFT) + START_OFFSET]; export let previousType = buffer[(index << SIZE_SHIFT) - SIZE + TYPE_OFFSET];",
		code: "export let start=buffer[index<<2];export let previousType=buffer[(index<<2)-3];"
	}
];
