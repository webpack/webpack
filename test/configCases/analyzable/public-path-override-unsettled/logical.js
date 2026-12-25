import { chosen } from "./chosen";

chosen && (__webpack_public_path__ = "/from-logical/");

export const load = () => import("./logical-lazy");
