import { relay } from "./relay";

relay("module-middle", "middle", () =>
	new Worker(new URL("./classic-inner.js", import.meta.url), { type: "classic" })
);
