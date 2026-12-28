function scoped(n) {
    for (; n < 3; n++) {
        if (typeof inner === "function") break;
        function inner() {}
    }
    return n;
}
console.log("positive", scoped(0));
function outer(handler){function inner(value){return handler(value)}return inner(1)}console.log(outer(0));
