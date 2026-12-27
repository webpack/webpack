for (;;) { break; continue; }
/*! retained string */ "use strict";
console.log("mapped", (function (value) { value = 2; return arguments[0]; })(1));
for (;;) { break; continue; }
/*! retained asm string */ "use asm";
console.log("strings done");
