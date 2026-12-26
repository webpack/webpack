import { getLogger } from "webpack/lib/logging/runtime";
import text from "./text.js";

// Bundles webpack's own `Logger` for the page; a node built-in it requires
// fails the build. `time` reads its clock.
const logger = getLogger("case");

const render = (value) => {
	logger.time("render");
	document.getElementById("app").textContent = value;
	logger.timeEnd("render");
};

render(text);

if (module.hot) {
	module.hot.accept("./text.js", () => render(text));
}
