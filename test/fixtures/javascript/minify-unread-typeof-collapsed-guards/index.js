function kept(value) {
 var result = typeof value === "function" ? value() : value;
 console.log(result);
 return "stirng" == typeof result && console.log("unreachable");
}
function escaped(value) {
 var result = typeof value === "function" ? value() : value;
 function read() { return result; }
 console.log(read());
 return "stirng" == typeof result;
}
function pinned(value) {
 var result = typeof value === "function" ? value() : value;
 console.log(eval("result"));
 return "stirng" == typeof result;
}
console.log(kept(4), kept(function () { return 7; }));
console.log(escaped(5), escaped(function () { return 8; }));
console.log(pinned(6), pinned(function () { return 9; }));
console.log(typeof missing);
