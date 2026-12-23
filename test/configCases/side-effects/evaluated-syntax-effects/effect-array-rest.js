import { call, config, list } from "./state";

const [, ...[first = call("array rest")]] = list;
