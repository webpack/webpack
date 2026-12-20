import shared from "./shared";

let missing;
try {
	missing = require("./missing");
} catch (_err) {
	missing = undefined;
}

export default [shared, missing];
