function unused(value) { ++value; value--; return value; }
function live(value) { var first = ++value; value--; return [first, value]; }
for (var value of [1, 1n, Symbol("x")]) {
 try { console.log(String(unused(value))); } catch (error) { console.log(error.name); }
 try { console.log(String(live(value))); } catch (error) { console.log(error.name); }
}
var record = { get x() { console.log("get"); return 1; }, set x(value) { console.log("set", value); } };
++record.x; record.x--;
(function () { "use strict"; try { ++Infinity; Infinity--; } catch (error) { console.log(error.name); } })();
