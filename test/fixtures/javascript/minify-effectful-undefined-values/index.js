function sequenceResult() {
    let count = 0;
    function f() {
        var b = (count = 1 + count, void (count = 1 + count));
        b && b[0];
    }
    f();
    return count;
}
function localLet() {
    let foo;
    const bar = (() => { foo = {}; })();
    foo.bar = bar;
    return foo;
}
function localVar() {
    var foo;
    var bar = (() => { foo = 1; })();
    globalThis[console.log(foo)] = bar;
}
const result = localLet();
console.log(sequenceResult(), Object.prototype.hasOwnProperty.call(result, "bar"), result.bar);
localVar();
