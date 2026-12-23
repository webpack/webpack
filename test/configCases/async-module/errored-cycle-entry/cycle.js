import { read } from "./cycle-back.js";

export const value = await Promise.reject(new Error("cycle failed"));
read();
