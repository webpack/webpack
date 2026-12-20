const context = import.meta.webpackContext("!!changer!../../../ctx-local", {
	recursive: false,
	regExp: /marker\.js$/
});
export default context.keys().map((key) => context(key));
