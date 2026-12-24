const trace = [];
function forward(value) { trace.push(typeof value); return true; }
function allowed(value) {
 return value != "first" && value != "second" && forward(value);
}
function strictAllowed(value) {
 return value !== "first" && value !== "second" && forward(value);
}
function alreadyFirst(value) {
 return "first" != value && "second" != value && forward(value);
}
function commented(value) {
 return value /* keep comparison */ != "first" && value != "second";
}
const changing = { count: 0, valueOf() {
 trace.push("coerce" + this.count);
 return this.count++ === 0 ? "other" : "second";
} };
console.log(allowed(changing), changing.count, strictAllowed(changing), alreadyFirst("other"), commented("first"));
function wrapper(value) {
 function nested(item) { return item != "first" && item != "second"; }
 return nested(value);
}
console.log(wrapper("other"), trace.join(","));
