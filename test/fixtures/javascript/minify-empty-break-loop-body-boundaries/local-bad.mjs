function scoped(n) {
    for (; n < 3; n++) {
        if (typeof inner === "function") break;
        function inner() {}
    }
    return n;
}
console.log("positive", scoped(0));
var bad=0;bad();
