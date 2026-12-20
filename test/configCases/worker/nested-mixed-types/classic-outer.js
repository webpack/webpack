import { relay } from "./relay";

relay("classic-outer", "outer", () =>
	new Worker(new URL("./module-middle.js", import.meta.url), { type: "module" })
);
