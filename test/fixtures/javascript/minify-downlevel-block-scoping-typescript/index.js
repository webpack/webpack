// _shared/downlevel/block-scoping.js compiled by TypeScript 5.9.3, target es5.
var calls = [];
var _loop_1 = function (i, n) {
    if (i === 1)
        return "continue";
    var j = i * 2;
    calls.push(function () { return [i, j++, j].join(); });
};
for (var i = 0, n = 3; i < n; i++) {
    _loop_1(i, n);
}
{
    var calls_1 = "inner";
    {
        var calls_2 = "deep";
        console.log(calls_2);
    }
    console.log(calls_1);
}
var find = function () { var _loop_3 = function (i) {
    var read = function () { return i; };
    if (read() === 3)
        return { value: read };
}; for (var i = 0; i < 5; i++) {
    var state_1 = _loop_3(i);
    if (typeof state_1 === "object")
        return state_1.value;
} };
switch (1) {
    case 1: {
        var x_1 = "case";
        console.log(x_1);
    }
    default:
        var x = "default";
        console.log(x);
}
var loop = 0;
var _loop_2 = function () {
    var fresh;
    var k = loop++;
    if (k)
        fresh = k;
    calls.push(function () { return String(fresh); });
};
while (loop < 3) {
    _loop_2();
}
console.log(calls.map(function (call) { return call(); }).join("|"), find()());
try {
    throw 1;
}
catch (e) {
    var f = e;
    {
        var e_1 = 2;
        console.log(e_1, f);
    }
}
