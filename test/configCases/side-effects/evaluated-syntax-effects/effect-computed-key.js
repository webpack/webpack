import { call, config, list } from "./state";

const { [call("computed key")]: value } = config;
