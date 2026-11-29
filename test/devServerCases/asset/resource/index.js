import url from "./note.txt";

const render = (href) => {
	fetch(href)
		.then((response) => response.text())
		.then((body) => {
			document.getElementById("app").textContent = body.trim();
		});
};
render(url);
if (import.meta.webpackHot) import.meta.webpackHot.accept("./note.txt", () => render(url));
