const alpha=undefined;
console.log(alpha),console.log(alpha);
try { console.log(early); } catch(error) { console.log(error.name); }
const early=undefined;
console.log(early);
function nested() { return late; }
try { console.log(nested()); } catch(error) { console.log(error.name); }
const late=undefined;
console.log(late);
(function(undefined) { const shadowed=undefined;console.log(shadowed),console.log(shadowed); })(7);
let mutable=undefined;
function change(value) { console.log(value); mutable=7; }
change(mutable),change(mutable);
