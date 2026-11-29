import { message } from "./message.js";

const render = (text) => {
	document.getElementById("app").textContent = text;
};
render(message);
if (import.meta.webpackHot) {
	import.meta.webpackHot.accept("./message.js", () => render(message));
}
