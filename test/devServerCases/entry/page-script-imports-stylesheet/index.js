import "./style.css";
import text from "./text.js";

const render = (value) => {
	document.getElementById("app").textContent = value;
};

render(text);

if (module.hot) {
	module.hot.accept("./text.js", () => render(text));
}
