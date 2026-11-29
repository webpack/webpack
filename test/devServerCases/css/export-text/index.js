import css from "./style.css";

const app = document.getElementById("app");
// Development output wraps the text in a banner and a source map comment.
const render = () => {
	app.textContent = /color:(\w+)/.exec(css)[1];
};
render();
if (import.meta.webpackHot) import.meta.webpackHot.accept("./style.css", render);
