function nested() {
    try {} catch (a) {
        try { throw 2; } catch (a) { var a = 3; }
        a = 4;
    }
    return a;
}
try {} catch (e) {
    try {} catch (e) { var e = "inner"; console.log(e); }
}
console.log(nested(), e === undefined);
