console.capture("first", (function () { var first; return Object.keys({ [first]: 1 }); })());
console.capture("second", (function () { var second; return Object.keys({ [second]: 2 }); })());
console.report();
