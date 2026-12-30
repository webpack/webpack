Object.defineProperty(Map.prototype, "set", { get() { throw new Error("get"); } });
try { new Map([]); globalThis.result = "ok"; }
catch { globalThis.result = "caught"; }
