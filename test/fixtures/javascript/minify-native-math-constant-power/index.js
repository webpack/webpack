console.log(Math.pow(Math.PI, Math.E - Math.LN10).toFixed(15));
console.log(Math.pow(Math.SQRT2, Math.LOG2E + Math.LN2));
console.log(Math.pow(Math.SQRT1_2, Math.LOG10E + Math.LN10));
function shadow(Math) { return Math.pow(Math.PI, Math.E); }
console.log(shadow({ PI: "p", E: "e", pow: function (a, b) { return a + b; } }));
function unknown(value) { return Math.pow(value(), Math.PI); }
console.log(unknown(function () { console.log("called"); return 2; }));
try { console.log(unknown(function () { return 1n; })); } catch (error) { console.log(error.name); }
