try { new ArrayBuffer(4, { maxByteLength: -1 }); globalThis.result = "ok"; }
catch (error) { globalThis.result = error.name; }
