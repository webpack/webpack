function effect() { return "yes"; }
function choose(value) {
 return value != null && typeof value === "object" ? effect() : false;
}
function number(value) {
 return value != null && typeof value === "object" ? 1 : 0;
}
function returned(value) {
 if (value != null && typeof value === "object") return true;
 return false;
}
function assigned(value) {
 var result;
 if (value != null && typeof value === "object") result = true;
 else result = false;
 return result;
}
for (var value of [undefined, null, 0, false, {}, "text"]) {
 console.log(choose(value), number(value), returned(value), assigned(value));
}
