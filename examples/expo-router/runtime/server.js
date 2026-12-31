// Bundled so that Expo's renderer and the pages share one React and one route context.
import fs from "fs";
import path from "path";
import * as renderer from "@expo/router-server/build/server/render";

export * from "@expo/router-server/build/server/render";

/** The HTML file that scripts/build.js wrote for a route, if there is one. */
const getFile = ({ page }) => path.join(__dirname, "../..", `${page}.html`);

export const resolveMetadata = async (options) =>
	fs.existsSync(getFile(options.route)) ? undefined : renderer.resolveMetadata(options);

/** Sends the static page, or renders one that wasn't built. */
export const getStreamingContent = async (location, options) => {
	const file = getFile(options.route);
	return fs.existsSync(file)
		? fs.promises.readFile(file, "utf8")
		: renderer.getStreamingContent(location, options);
};
