import page from "./page.html";

export const url = /src="([^"]+)"/.exec(page)[1];
export const resolved = /url\(([^)]+)\)/.exec(page)[1];
