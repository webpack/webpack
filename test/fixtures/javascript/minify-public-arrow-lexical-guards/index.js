let mutable = 1;
const read = () => mutable;
console.log(read(), read.name, read.length);
mutable = 2;
console.log(read());
{ let mutable = 99; console.log(read(), mutable); }
function callInAnotherScope() { let mutable = 88; return read(); }
console.log(callInAnotherScope());
var trace = [];
console.log(read(trace.push("extra")), trace.join(","));
try { new read(); } catch (error) { console.log(error.name); }
const early = () => later;
try { console.log(early()); } catch (error) { console.log(error.name); }
let later = 7;
console.log(early());
const withDefault = (value = trace.push("default")) => mutable;
console.log(withDefault(), trace.join(","));
const record = { get value() { trace.push("get"); return 8; } };
const member = () => record.value;
console.log(member(), trace.join(","));
