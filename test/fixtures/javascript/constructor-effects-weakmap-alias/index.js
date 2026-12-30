const p = WeakMap.prototype; p.set = 0;
try { new WeakMap([[{}, 1]]); globalThis.result = "ok"; }
catch { globalThis.result = "caught"; }
