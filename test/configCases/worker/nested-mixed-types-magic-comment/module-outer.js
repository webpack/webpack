import { relay } from "./relay";

relay("module-outer", "outer", () =>
	new Worker(/* webpackClassicWorker: "preserve" */ new URL("./classic-middle.js", import.meta.url), { type: "classic" })
);
