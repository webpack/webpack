var events = [];
for (events.push("init"); (events.push("test"), true); events.push("update")) { break; continue; }
console.log("head", events.join(","));
for (let local = (events.push("let"), 1); (events.push("read" + local), true); events.push("unused")) { break; continue; }
console.log("lexical", events.join(","));
try { for (1n * 1;;) { break; continue; } } catch (error) { console.log("product", error.constructor === TypeError, error.message); }
