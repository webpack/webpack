const p = Map.prototype; p.set = 0;
try { new Map([[{}, 1]]); globalThis.result = "ok"; }
catch { globalThis.result = "caught"; }
