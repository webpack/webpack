Object.defineProperty(Set.prototype, "add", { get() { throw new Error("get"); } });
try { new Set([]); globalThis.result = "ok"; }
catch { globalThis.result = "caught"; }
