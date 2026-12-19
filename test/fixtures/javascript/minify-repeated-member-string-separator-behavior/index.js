globalThis.inspect = { same(first, second) { console.log(first, second); } };
globalThis.mark = function () { console.log("mark"); return "different"; };
inspect.same("a", "a");
inspect.same("b", "b");
inspect.same(mark(), "different");
inspect.same("a", "b");
