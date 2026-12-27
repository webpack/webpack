function empty(flag) {
	return flag ? void 5 : void 0;
}
export function capture() {
	return empty(0);
}
console.log(empty(1), capture());
