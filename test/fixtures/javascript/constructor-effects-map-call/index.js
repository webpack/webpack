Map.prototype.set = function () { throw new Error("call"); };
try { new Map([[{}, 1]]); globalThis.result = "ok"; }
catch { globalThis.result = "caught"; }
