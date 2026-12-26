import shared from "./shared.js";
import text from "./text.js";

const render = (value) => {
	document.getElementById("app").textContent = `${shared} ${value}`;
};

render(text);

if (module.hot) {
	module.hot.accept("./text.js", () => render(text));
}
