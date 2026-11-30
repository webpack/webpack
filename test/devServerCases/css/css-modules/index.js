import * as styles from "./style.module.css";

const app = document.getElementById("app");
app.textContent = "MODULES";
app.className = styles.title;
if (import.meta.webpackHot) {
	import.meta.webpackHot.accept("./style.module.css", () => {
		app.className = styles.title;
	});
}
