/*! kept storage */ var held = (function () { var n = 2; n *= 6; return n; })();
observe(held);
var dividing = (function () { var n = 2; n *= 6; return n; })();
"use asm";
observe(dividing);
var commented = (function () { var n = 2; n *= 6; return n; })();
observe(/*! kept argument */ commented);
console.log("after");
