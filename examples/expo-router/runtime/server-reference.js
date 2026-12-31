// Replaces "react-server-dom-webpack/client" in the server build. Server functions that
// a page calls while it renders run in this process instead of through a request.
const path = require("path");
const client = require("react-server-dom-webpack/client.node");
const clientFiles = require("./client-files");

const load = (file) => {
	// Every server bundle is somewhere below dist/server/_expo.
	const root = __dirname.slice(0, __dirname.lastIndexOf(`${path.sep}_expo`));
	return __non_webpack_require__(path.join(root, file));
};

/** Points the module ids of the client build at the same files in this build. */
const getConsumerManifest = () => {
	const moduleMap = {};
	for (const [file, { id }] of Object.entries(load("client-references.json"))) {
		if (clientFiles[file]) {
			moduleMap[id] = { "*": { id: clientFiles[file].id, chunks: [], name: "*" } };
		}
	}
	return { moduleMap, serverModuleMap: null, moduleLoading: { prefix: "/", crossOrigin: null } };
};

const createServerReference = (id) => (...args) => {
	const { renderAction } = load("_expo/functions/_flight/[...rsc].js");
	const payload = client
		.encodeReply(args)
		.then((body) => renderAction(id, body))
		.then((stream) => new Response(stream).text());
	const result = payload
		.then((text) =>
			client.createFromReadableStream(new Response(text).body, {
				serverConsumerManifest: getConsumerManifest()
			})
		)
		.then((elements) => elements._value);
	// `ServerComponent` sends it along with the page.
	return Object.assign(result, { payload });
};

module.exports = { ...client, createServerReference };
