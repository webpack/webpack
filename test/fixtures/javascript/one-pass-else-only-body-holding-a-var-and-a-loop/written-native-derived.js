var one = 1;
function step() { one++; return true; }
function run(flag) {
 if (flag) return;
 else { var left = 2; while (step() && --left > 0) one += 10; }
}
run(true);
function consume(coefficient) {
 globalThis.product = function (value) { return value * coefficient; };
}
consume(one);
console.log("after");
