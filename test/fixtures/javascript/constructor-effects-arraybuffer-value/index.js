try { new ArrayBuffer(4, { maxByteLength: { valueOf() { throw new Error("value"); } } }); globalThis.result = "ok"; }
catch (error) { globalThis.result = error.name; }
