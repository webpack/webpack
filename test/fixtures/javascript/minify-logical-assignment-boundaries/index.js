function scoped(flag) {
    if (flag) { console.log(typeof item); let item = 1; console.log(item); }
}
function assigned(flag) {
    const target = {};
    const key = { toString() { console.log("key"); return "value"; } };
    if (flag) target[key] = (console.log("right"), 3);
    console.log(target.value);
}
function sequence(flag) {
    if (flag) { console.log("first"); console.log("second"); }
}
function heritage(flag) {
    let value;
    if (flag) value = class extends [void 0][0] {};
    return value;
}
for (const flag of [false, true]) {
    try { scoped(flag); } catch (error) { console.log(error.name); }
    assigned(flag);
    sequence(flag);
    try { console.log(heritage(flag)); } catch (error) { console.log(error.name); }
}
