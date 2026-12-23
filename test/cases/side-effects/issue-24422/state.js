export const config = {};
export const state = { port: "not set", key: "none", array: "none" };
export function useDefaultPort() {
	state.port = 8080;
	return state.port;
}
export function useComputedKey() {
	state.key = "computed";
	return "key";
}
export function useDefaultArray() {
	state.array = 8081;
	return state.array;
}
