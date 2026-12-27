console.frame = function (value) { for (;;) { break; continue; } value = 2; return arguments[0]; };
console.log("frame", console.frame(1));
outer: { for (;;) { break outer; } console.log("skipped"); }
console.log("outer done");
for (var index = 0; index < 2; index++) { for (;;) { break; continue; } }
console.log("nested", index);
try { for (;;) { throw value; let value; } } catch (error) { console.log("tdz", error.constructor === ReferenceError, error.name); }
try { for (;;) { throw { get message() { console.log("message getter"); return "authored loop message"; } }; } } catch (error) { console.log(error.message); }
