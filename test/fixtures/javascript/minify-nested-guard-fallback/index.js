function select(a, b) {
    if (a) {
        if (b()) return a.value;
    }
    return null;
}
function check() { console.log("check"); return true; }
console.log(select(null, check), select({value: 3}, check));
