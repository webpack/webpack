import { read } from "./direct-back.js";

export const value = await Promise.reject(new Error("direct entry failed"));
read();
