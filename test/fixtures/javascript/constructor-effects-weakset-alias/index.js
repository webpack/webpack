const p = WeakSet.prototype; p.add = 0;
try { new WeakSet([{}]); globalThis.result = "ok"; }
catch { globalThis.result = "caught"; }
