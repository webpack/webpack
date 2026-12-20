import url from "./note.txt";

const render = () => {
	document.getElementById("app").textContent = atob(url.split(",")[1]).trim();
};
render();
if (import.meta.webpackHot) import.meta.webpackHot.accept("./note.txt", render);
