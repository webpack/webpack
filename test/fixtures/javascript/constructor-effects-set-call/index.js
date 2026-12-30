Set.prototype.add = function () { throw new Error("call"); };
try { new Set([{}]); globalThis.result = "ok"; }
catch { globalThis.result = "caught"; }
