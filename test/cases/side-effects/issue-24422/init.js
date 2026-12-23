import { config, useDefaultPort, useComputedKey, useDefaultArray } from "./state.js";
const { port = useDefaultPort() } = config;
const { [useComputedKey()]: computed } = config;
const [arrayValue = useDefaultArray()] = [];
