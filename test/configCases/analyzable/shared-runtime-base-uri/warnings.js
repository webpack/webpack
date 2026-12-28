"use strict";

module.exports = [
	[
		/Entrypoint 'side' shares the runtime chunk 'runtime' with entrypoint 'bundle0', which sets its baseUri\. The value of 'side' is ignored\./,
		{ code: /^WARN_WEBPACK_CONFLICTING_ENTRY_RUNTIME_OPTIONS$/ }
	]
];
