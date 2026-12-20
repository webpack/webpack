export const result = new Promise(resolve => {
	require(SPECIAL_DEPS, function (exports, req) {
		resolve([exports, typeof req]);
	});
});
