"use strict";

/**
 * @returns {string} functions reading a function once in a `do...while` loop whose test is a regexp of 32768 groups, one past what V8 compiles, or `null`
 */
const source = () => {
	const loop = (test) =>
		`var p,i=0,h=function(){};do{var c=h;console.log(p===c);p=c;if(++i>1)break}while(${test})`;
	return `function f(){${loop(`/${"()".repeat(32768)}/`)}}function g(){${loop("null")}}`;
};

module.exports = { source };
