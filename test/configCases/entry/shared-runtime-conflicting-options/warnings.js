"use strict";

module.exports = [
	[
		/Entrypoint 'b' shares the runtime chunk 'shared' with entrypoint 'a', which sets its baseUri, publicPath, chunkLoading and wasmLoading/,
		{ code: /^WARN_WEBPACK_CONFLICTING_ENTRY_RUNTIME_OPTIONS$/ }
	],
	[
		/Entrypoint 'd' shares the runtime chunk 'shared' with entrypoint 'a', which sets its publicPath/,
		{ code: /^WARN_WEBPACK_CONFLICTING_ENTRY_RUNTIME_OPTIONS$/ }
	],
	[
		/Entrypoint 'f' shares the runtime chunk 'other' with entrypoint 'e', which sets its baseUri/,
		{ code: /^WARN_WEBPACK_CONFLICTING_ENTRY_RUNTIME_OPTIONS$/ }
	]
];
