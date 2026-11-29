import sheet from "./style.css";

document.adoptedStyleSheets = [sheet];
document.getElementById("app").textContent = "SHEET";
if (import.meta.webpackHot) {
	import.meta.webpackHot.accept("./style.css", () => {
		document.adoptedStyleSheets = [sheet];
	});
}
