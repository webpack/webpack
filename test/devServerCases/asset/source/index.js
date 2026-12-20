import note from "./note.txt";

const render = () => {
	document.getElementById("app").textContent = note.trim();
};
render();
if (import.meta.webpackHot) import.meta.webpackHot.accept("./note.txt", render);
