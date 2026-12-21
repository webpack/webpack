var events = [];
function read(value, name) { events.push(name); return value; }
function nested(prefix, left, right, next) {
 var result = "miss";
 if (read(prefix, "prefix") || !(read(left, "left") && read(right, "right"))) {
  if (read(next, "next")) result = "hit";
 }
 return result;
}
console.log(nested(false, true, true, true), events.join(","));
events.length = 0;
console.log(nested(false, false, true, true), events.join(","));
events.length = 0;
console.log(nested(false, true, false, false), events.join(","));
events.length = 0;
console.log(nested({ valueOf: function () { throw new Error("must not coerce"); } }, false, false, true), events.join(","));
function used(prefix, left, right) {
 return (prefix || !(left && right)) && "selected";
}
console.log(used("prefix", true, true), used(false, true, true), used(false, false, true));
var count = 0;
var object = { get value() { count += 1; if (count === 2) throw new Error("second getter"); return true; } };
try {
 if (false || !(object.value && object.value)) {
  if (true) console.log("not reached");
 }
} catch (error) { console.log(count, error.message); }
