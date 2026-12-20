import { add } from "../universal-classic-worker/wasm.wat";

import(/* webpackIgnore: true */ "worker_threads").then(({ parentPort }) => {
	parentPort.postMessage(add(20, 22));
});
