import { relay } from "./relay";

relay("classic-middle", "middle", () =>
	new Worker(new URL("./module-inner.js", import.meta.url), { type: "module" })
);
