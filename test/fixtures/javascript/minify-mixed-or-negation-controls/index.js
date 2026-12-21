function direct(prefix, left, right) {
 return prefix || !(left && right);
}
function commented(prefix, left, right, next) {
 if (prefix || /* keep grouped negation */ !(left && right)) {
  if (next) console.log("commented");
 }
}
function alternate(prefix, left, right, next) {
 if (prefix || !(left && right)) {
  if (next) console.log("yes"); else console.log("no");
 }
}
function opposite(prefix, left, right, next) {
 return (prefix && !(left || right)) || next;
}
var object = {};
console.log(direct(object, true, true) === object, direct(false, true, true));
commented(false, false, true, true);
alternate(false, false, true, false);
console.log(opposite(true, false, false, "other"), opposite(true, true, false, "other"));
