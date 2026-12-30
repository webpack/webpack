const p = Set.prototype; p.add = 0;
try { new Set([{}]); globalThis.result = "ok"; }
catch { globalThis.result = "caught"; }
