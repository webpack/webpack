function captured() {
    try {
        const value = (() => { read(); })();
        function read() { console.log(value); }
        console.log(value);
    } catch (error) {
        console.log(error.name);
    }
}
function commentedDelete() {
    var value = (() => { console.log("delete"); })();
    return delete /* keep */ value;
}
function pinned() {
    const value = (() => { console.log("eval"); })();
    return eval("value");
}
function reassigned() {
    var value = (() => { value = "during"; console.log(value); })();
    console.log(value);
    value = "after";
    console.log(value);
}
captured();
console.log(commentedDelete(), pinned());
reassigned();
const operand = { valueOf() { console.log("convert"); return 1; } };
console.log((() => {})(operand < 2));
try {
    const value = (() => {})(class extends [void 0][0] {});
    console.log(value);
} catch (error) {
    console.log(error.name);
}
try {
    const key = { toString() { console.log("key"); return "prototype"; } };
    const value = (() => {})(class { static [key]() {} });
    console.log(value);
} catch (error) {
    console.log(error.name);
}
