function guarded(n) {
    while (n++ < 4) {
        debugger;
        if (n === 2) { if (true) break; console.log("unreachable"); }
    }
    return n;
}
function leading(n) {
    outer: for (;;) {
        console.log("visit", n);
        if (++n === 3) break outer;
    }
    return n;
}
console.log(guarded(0), leading(0));
