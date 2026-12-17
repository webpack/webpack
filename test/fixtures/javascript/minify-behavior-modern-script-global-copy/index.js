// A module parse refuses this HTML comment, so the file stays a script.
<!--
var leaked = 1;
function read(object) { return object.leaked; }
var copy = Object.assign({}, this);
var spread = { ...this };
console.log(copy.leaked, spread.leaked, read(globalThis));
console.log(Reflect.apply(read, null, [this]));
console.log(Object.keys(read).length >= 0, JSON.stringify(this).indexOf("\"leaked\"") !== -1);
