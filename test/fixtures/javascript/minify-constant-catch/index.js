function f(n) {
 !(function () { try { throw 0; } catch (n) { var a = 1; console.log(n, a); } })();
}
f(); console.log(f.length);
function primitives(value) {
 try { throw null; } catch (caught) { console.log(caught, typeof caught, arguments.length); }
 try { throw false; } catch (caught) { console.log(caught, typeof caught); }
 try { throw "x"; } catch (caught) { console.log(caught, typeof caught); }
}
primitives(7);

try { throw 3; } catch (caught) { console.log(caught); }
