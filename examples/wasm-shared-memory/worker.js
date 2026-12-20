import { set } from "./counter.wasm";

set(42);
self.postMessage("done");
