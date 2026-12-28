"use strict";

module.exports = [
	[
		/Entrypoint 'b' shares the runtime chunk 'shared' with entrypoint 'a', which sets its baseUri, publicPath, chunkLoading and wasmLoading\. The values of 'b' are ignored\./,
		{ code: /^WARN_WEBPACK_CONFLICTING_ENTRY_RUNTIME_OPTIONS$/ }
	],
	[
		/Entrypoint 'd' shares the runtime chunk 'shared' with entrypoint 'a', which sets its publicPath\. The value of 'd' is ignored\./,
		{ code: /^WARN_WEBPACK_CONFLICTING_ENTRY_RUNTIME_OPTIONS$/ }
	],
	[
		/Entrypoint 'f' shares the runtime chunk 'other' with entrypoint 'e', which sets its baseUri\. The value of 'f' is ignored\./,
		{ code: /^WARN_WEBPACK_CONFLICTING_ENTRY_RUNTIME_OPTIONS$/ }
	]
];
