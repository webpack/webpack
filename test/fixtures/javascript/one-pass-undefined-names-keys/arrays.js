console.log("ordinary", (function () { var missing; return Object.keys({ [missing]: 1 }); })());
console.log("arrow", (() => { var missing; return Object.keys({ [missing]: 2 }); })());
console.log("empty", (function () { return []; })());
