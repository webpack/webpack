import { chosen } from "./chosen";

const picked = chosen ? (__webpack_public_path__ = "/from-conditional/") : "";

export const load = () => import("./conditional-lazy");
export { picked };
