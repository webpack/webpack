import shared from "./shared";

export { shared };
export const load = () => import(/* webpackChunkName: "c" */ "./c");
