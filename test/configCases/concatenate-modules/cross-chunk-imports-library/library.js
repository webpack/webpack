// shared.js sits in the library's entry chunk, which a lazy page imports
import { name } from "./shared.js";

export { value, mutate } from "./store.js";
export const loadPage = () => import(/* webpackChunkName: "page" */ "./page.js");
export const own = () => name();
