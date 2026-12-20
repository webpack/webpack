function live() {
    try { throw 1; } catch (a) { var a = 3; console.log(a); }
    return a;
}
function initialized() {
    var value = "before";
    try {} catch (error) {
        try { throw 2; } catch (value) { var value = 99; }
    }
    return value;
}
function pinned() {
    var a = 1;
    try {} catch (a) { try {} catch (a) { var a = 3; } }
    return eval("a");
}
function patterned() {
    try {} catch ({value}) { var other = value; }
    return other;
}
function surviving() {
    try { throw 0; } catch (y) {
        while (0) { try {} catch (y) { var y; } }
        y = 2;
        console.log(y);
    }
    return y;
}
try {} catch (name) { try {} catch (name) { var untouchedGlobal; } }
console.log(live(), initialized(), pinned(), patterned(), surviving());
console.log(Object.prototype.hasOwnProperty.call(globalThis, "untouchedGlobal"));
