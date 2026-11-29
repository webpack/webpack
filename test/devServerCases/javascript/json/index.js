import data from "./data.json";

const render = () => {
	document.getElementById("app").textContent = data.message;
};
render();
if (import.meta.webpackHot) import.meta.webpackHot.accept("./data.json", render);
