var trace = [];
function test(value) { trace.push("test"); return value; }
function left() { trace.push("left"); return 1; }
function right() { trace.push("right"); return 2; }
for (var value of [true, false]) {
 console.log(test(value) ? [1] : [2]);
 console.log(test(value) ? [left()] : [right()]);
 console.log(test(value) ? [,] : [2]);
 console.log(test(value) ? [1, 2] : [3, 4]);
 console.log(test(value) ? [/a/] : [/b/]);
}
console.log(trace.join(","));
