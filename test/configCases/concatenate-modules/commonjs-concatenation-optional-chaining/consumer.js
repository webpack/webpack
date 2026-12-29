export const member = () => require("./values")?.value;

export const nested = () => require("./values").object?.value;

export const missing = () => require("./values").nothing?.value;
