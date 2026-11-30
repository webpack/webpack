import html from "./page.html";

const render = () => {
	document.getElementById("app").textContent = /<p>(.*)<\/p>/.exec(html)[1];
};
render();
if (import.meta.webpackHot) import.meta.webpackHot.accept("./page.html", render);
