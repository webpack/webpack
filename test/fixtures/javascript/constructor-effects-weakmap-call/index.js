WeakMap.prototype.set = function () { throw new Error("call"); };
try { new WeakMap([[{}, 1]]); globalThis.result = "ok"; }
catch { globalThis.result = "caught"; }
