import css from "./style.css";

export const url = /url\(([^)]+)\)/.exec(css)[1];
export const resolved = url;
