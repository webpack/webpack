var trace = [];
function redeclared() { try { throw 7; } catch (value) { var value = 9; trace.push(value); } trace.push(typeof value); }
function written() { try { throw 2; } catch (value) { value++; trace.push(value); } }
function pinned() { try { throw 2; } catch (value) { trace.push(eval("value")); } }
function withScope() { try { throw 8; } catch (value) { with ({ value: 11 }) { trace.push(value); } } }
function finalizer() { try { throw 1; } catch (value) { trace.push(value); } finally { trace.push("finally"); } }
function beforeThrow() { try { trace.push("before"); throw 3; } catch (value) { trace.push(value); } }
function annex() { try { throw 4; } catch (value) { function local() { return value; } trace.push(local()); } }
function captured() { try { throw 5; } catch (value) { return function () { return value; }; } }
function patterned() { try { throw { get value() { trace.push("get"); return 6; } }; } catch ({ value }) { trace.push(value); } }
function receiver() { try { throw 0; } catch (value) { trace.push(value.toString()); } }
function deleted() { try { throw 2; } catch (value) { trace.push(delete value, value); } }
function letName() { try { throw 12; } catch (let) { trace.push(let); } }
function bigint() { try { throw 1n; } catch (value) { trace.push(typeof value); } }
redeclared(); written(); pinned(); withScope(); finalizer(); beforeThrow(); annex(); trace.push(captured()()); patterned(); receiver(); deleted(); letName(); bigint();
console.log(trace.join(","));
