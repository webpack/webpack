import { call, config, list } from "./state";

const { a: { b: [c = call("nested")] = [] } = {} } = config;
