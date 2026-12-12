import fs from "fs";

it("should keep the map of a copy another one stands for", () => {
	const a = new URL("./style.css?a", import.meta.url);
	const b = new URL("./style.css?b", import.meta.url);
	expect(a.pathname).toBe(b.pathname);

	const maps = fs.readdirSync(__dirname).filter((file) => file.endsWith(".map"));
	expect(maps.some((file) => file.endsWith(".first.map"))).toBe(false);
	expect(maps.some((file) => file.endsWith(".second.map"))).toBe(true);
	expect(maps.some((file) => file.endsWith(".third.map"))).toBe(true);
});
