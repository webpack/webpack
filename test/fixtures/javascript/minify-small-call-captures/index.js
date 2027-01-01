let value = 7;
function read() { return value; }
function nested(value) { return [read(), value]; }
function present(input) { return typeof input !== "undefined"; }
console.log(read(), nested(9), present(void 0), present({}));
