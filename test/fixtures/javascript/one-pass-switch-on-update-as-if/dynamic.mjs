function observed(value) {
 var saved = arguments;
 switch (--value) { case 1: return eval("saved[0]"); }
 return "miss";
}
function captured(value) {
 switch (--value) { case 1: return () => value; }
 return () => "miss";
}
console.log(observed(2), observed(5), captured(2)(), captured(5)());
