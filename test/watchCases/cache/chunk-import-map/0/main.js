import { lib } from "./lib";

console.log(lib());
import(/* webpackChunkName: "a" */ "./a");
import(/* webpackChunkName: "b" */ "./b");
