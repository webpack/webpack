import { chosen } from "./chosen";

if (chosen) {
	__webpack_public_path__ = "/from-branch/";
}

export const load = () => import("./branching-lazy");
