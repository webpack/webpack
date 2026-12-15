function scoped(n) {
    for (; n < 3; n++) {
        if (typeof inner === "function") break;
        function inner() {}
    }
    return n;
}
function targets() {
    let count = 0;
    outer: for (let n = 0; n < 3; n++) {
        for (;;) {
            console.log("target", n);
            if (++count === 2) break outer;
            break;
        }
    }
    return count;
}
console.log(scoped(0), targets());
