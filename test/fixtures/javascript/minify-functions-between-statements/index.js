console.log("a");
function between() { return "between"; }
console.log(between(), 1);
console.log("b");
function reassigned() { return "declared"; }
reassigned = () => "set";
console.log(reassigned());
!function () { console.log("in place"); }();
function after() { return "after"; }
console.log(after());
"text";
function last() { return "last"; }
console.log(last());
