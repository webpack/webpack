import page from "./page.html";

export const url = /src="?([^"\s>]+)/.exec(page)[1];
export const resolved = /url\("?([^)"]+)/.exec(page)[1];
