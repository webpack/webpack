import shared from "./shared";

export { shared };
export const load = () => import(/* webpackChunkName: "b" */ "./b");
