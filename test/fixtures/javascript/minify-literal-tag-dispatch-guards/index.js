function classify(value) {
    return value === "loading" ? 1 : value === "error" ? 2 : 3;
}
function strings(value) {
    return value === "loading" ? "yes" : value === "error" ? "no" : "other";
}
function unequal(value) {
    return value !== "loading" ? 1 : value !== "error" ? 2 : 3;
}
var throwing = {
    valueOf: function () { throw new Error("unexpected conversion"); },
    toString: function () { throw new Error("unexpected conversion"); }
};
var values = ["loading", "error", "other", null, undefined, 0, false, throwing, Symbol("s")];
console.log(values.map(classify).join(","));
console.log(values.map(strings).join(","));
console.log(values.map(unequal).join(","));
function callbacks(value) {
    return value === "loading" ? first() : value === "error" ? second() : last();
}
function first() { return 1; }
function second() { return 2; }
function last() { return 3; }
console.log(values.map(callbacks).join(","));
