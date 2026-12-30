Object.defineProperty(WeakSet.prototype, "add", { get() { throw new Error("get"); } });
try { new WeakSet([]); globalThis.result = "ok"; }
catch { globalThis.result = "caught"; }
