"use strict";

// Each program and the one-pass minify of it, with mangling off.
module.exports.cases = [
	{
		source: "(class extends Foo {});",
		code: "Foo;"
	},
	{
		source: "(class extends /a/ {});",
		code: "(class extends(/a/){});"
	},
	{
		source: "(class extends 1 {});",
		code: "(class extends(1){});"
	},
	{
		source: "(class extends null {});",
		code: ""
	},
	{
		source:
			"someFunction(function f(){ (class Dead extends Unknown { m(){ Dead.x } }); return 0 })",
		code: "someFunction(function(){return Unknown,0});"
	},
	{
		source: "var x = /* @__PURE__ */ (() => { foo() })();",
		code: "var x=void 0;"
	},
	{
		source: "var x = /* @__PURE__ */ (() => 1)(); use(x);",
		code: "var x=1;use(x);"
	},
	{
		source: "/* @__PURE__ */ (() => { foo() })();",
		code: ""
	},
	{
		source: "a:{break a;var x=1}x=2",
		code: "var x;x=2;"
	},
	{
		source: "function f(e){try{if(e)throw 1}finally{return 2}return 2}",
		code: "function f(e){try{if(e)throw 1}finally{return 2}}"
	},
	{
		source: "function f(){ var [] = arguments }",
		code: "function f(){arguments}"
	},
	{
		source: "export function f(){ var [] = arguments }",
		code: "export function f(){arguments}"
	},
	{
		source: "var [] = x;",
		code: "var[]=x;"
	},
	{
		source: "fetch;",
		code: ""
	},
	{
		source: "function f(){for(;0;)try{}catch(e){var e=1}return e}",
		code: "function f(){var e;return e}"
	},
	{
		source: "while(false){var x=1}x",
		code: "var x;"
	},
	{
		source: "function f(){if(x)return; x=3; return; }",
		code: "function f(){x||(x=3)}"
	},
	{
		source: "a: do { if (x) continue a; y(); } while (z)",
		code: "do{x||y()}while(z);"
	},
	{
		source: "function f(){if(x)return;y()}",
		code: "function f(){x||y()}"
	},
	{
		source: "[...arguments];",
		code: "[...arguments];"
	},
	{
		source: "decodeURI(10n);",
		code: "decodeURI(10n);"
	}
];
