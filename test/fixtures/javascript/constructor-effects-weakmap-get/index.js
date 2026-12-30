Object.defineProperty(WeakMap.prototype, "set", { get() { throw new Error("get"); } });
try { new WeakMap([]); globalThis.result = "ok"; }
catch { globalThis.result = "caught"; }
