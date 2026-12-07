import asset from "./asset.txt";
import inline from "./inline.svg";

const runtime = __webpack_runtime_id__;
const resolved = import.meta.resolve("./asset.txt");

it(`keeps the ${runtime} asset URL after rewriting an inline asset`, () => {
	const payload = Buffer.from(inline.slice(inline.indexOf(",") + 1), "base64");
	expect(payload.toString()).toBe('<svg id="rewritten"/>');
	expect(asset).toBe(`./${runtime}/asset%50.txt`);
	expect(new URL(resolved).pathname.split("/").slice(-2).join("/")).toBe(
		`${runtime}/asset%2550.txt`
	);
});
