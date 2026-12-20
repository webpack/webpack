"use strict";

module.exports = [
	[
		/^SyncModuleIdsPlugin: Unable to restore id '7' from '.*module-ids\.json' as it's already used\.$/,
		{ code: /^ERR_WEBPACK_RESTORED_MODULE_ID_CONFLICT$/ }
	]
];
