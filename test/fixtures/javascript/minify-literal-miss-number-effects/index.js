var trace = [];
function side() { trace.push("item"); return 2; }
function key() { trace.push("key"); return "absent"; }
console.log([side()].missing + 1, [1][(trace.push("computed"), "absent")] + 1);
console.log([1][key()] + 1, [1].__proto__ === Array.prototype);
var proto = { valueOf: function () { trace.push("proto"); return 5; } };
console.log(({ __proto__: proto }).__proto__ + 1);
Array.prototype.present = 7;
console.log([1].present + 1);
delete Array.prototype.present;
console.log(trace.join(","));
