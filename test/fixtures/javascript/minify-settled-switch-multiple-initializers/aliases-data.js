// ordinary alias annotation
var num = (function () { var value = 2; value *= 6; return value; })();
observe(num);
var one = (function () { var value = 2; value /= 2; return value; })();
observe(one);
var zero = (function () { var value = 2; value -= 2; return value; })();
observe(zero);
var text = (function (key) { switch (key) { case delete (0, "unused") < ("text" && Infinity): return "matched"; } return "missed"; })(true);
observe(text);
var nil = (function () { var value = [null]; return value[0]; })();
observe(nil);
var yes = (function () { var value = 1; value += 1; return value === 2; })();
observe(yes);
console.log("after");
