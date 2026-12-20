import fs from "fs";
import "./c.js";
import { fromX } from "./x.js";

// Each async module's list of awaited modules, as the cycle members it requires.
const getWaitedPeers = () => {
	const call = "__webpack_handle_async_dependencies__" + "([";
	const require = /__webpack_require__\([^)]*"(\.\/\w+\.js)"\)/g;
	const result = [];
	for (const line of fs.readFileSync(__filename, "utf8").split("\n")) {
		if (!line.includes(call)) continue;
		const peers = [];
		let match;
		while ((match = require.exec(line))) peers.push(match[1]);
		if (peers.length > 0) result.push(peers);
	}
	return result;
};

it("should regenerate an importer's waits when a rebuild grows its cycle", () => {
	expect(fromX).toBe("at");
	// In step 1 `b.js` imports `c.js`, so `c.js` joins the cycle of `a.js` and
	// `b.js`: this module and `x.js`, both unchanged, must wait for it as well.
	expect(getWaitedPeers()).toEqual(
		WATCH_STEP === "0"
			? [["./b.js"], ["./b.js"]]
			: [
					["./a.js", "./b.js"],
					["./b.js", "./c.js"]
				]
	);
});
