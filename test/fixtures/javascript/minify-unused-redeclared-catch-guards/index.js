var trace = [];
function mark(value) { trace.push(value); return value; }
function read() {
 try { throw 7; } catch (error) {
  var error = mark(2);
  return error;
 }
}
function pinned() {
 try { throw 7; } catch (error) {
  var error = mark(3);
  return eval("error");
 }
}
var error = "outside";
function outside() {
 try { throw 7; } catch (error) { var error = mark(4); }
 return error;
}
function assigned() {
 try { throw 7; } catch (error) {
  var error;
  error = mark(5);
  return error;
 }
}
function nested() {
 try { throw 7; } catch (error) {
  var error = mark(6);
  try { throw 8; } catch (error) { return error; }
 }
}
function commented() {
 try { throw 7; } catch (/*! keep binding */ error) { var error = mark(9); }
}
try {
 throw { [Symbol.iterator]() { trace.push("iterator"); return [1].values(); } };
} catch ([unused]) { trace.push("pattern"); }
console.log(read(), pinned(), outside(), error, assigned(), nested(), commented());
console.log(trace.join(","));
