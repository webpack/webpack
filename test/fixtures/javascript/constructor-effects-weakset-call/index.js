WeakSet.prototype.add = function () { throw new Error("call"); };
try { new WeakSet([{}]); globalThis.result = "ok"; }
catch { globalThis.result = "caught"; }
