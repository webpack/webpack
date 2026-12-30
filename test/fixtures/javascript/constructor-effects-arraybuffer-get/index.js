try { new ArrayBuffer(4, { get maxByteLength() { throw new Error("get"); } }); globalThis.result = "ok"; }
catch (error) { globalThis.result = error.name; }
