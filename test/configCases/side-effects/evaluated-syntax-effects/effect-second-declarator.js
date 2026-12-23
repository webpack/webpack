import { call, config, list } from "./state";

const plain = 1,
	{ port = call("second declarator") } = config;
