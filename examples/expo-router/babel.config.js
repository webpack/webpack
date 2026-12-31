"use strict";

// Read by Metro for iOS and Android; webpack.config.js has its own settings.
module.exports = (api) => {
	api.cache.using(() => process.env.NODE_ENV);
	return {
		presets: ["babel-preset-expo"],
		plugins: [require.resolve("./scripts/server-component-routes")]
	};
};
