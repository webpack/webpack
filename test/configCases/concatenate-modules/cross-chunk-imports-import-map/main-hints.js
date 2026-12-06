__webpack_public_path__ = __webpack_public_path__;

export * from "./main";
export const prefetch = () =>
	import(/* webpackChunkName: "a", webpackPrefetch: true */ "./a");
