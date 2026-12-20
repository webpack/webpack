import source wasm from "./wasm.wat";

self.postMessage(new WebAssembly.Instance(wasm).exports.add(20, 22));
