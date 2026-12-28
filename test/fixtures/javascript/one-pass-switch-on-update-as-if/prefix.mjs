function prefix(value) {
 switch (--value) { case 1: console.log("case"); return "hit"; }
 return "miss";
}
function fallback(value) {
 switch (--value) { case 1: return "hit"; default: console.log("default"); }
 return "miss";
}
console.log(prefix(2), prefix(5), fallback(2), fallback(5));
