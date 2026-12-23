import { own } from "./provided.js";

export const value = await Promise.reject(new Error("error in provided-peer"));
console.log(own);
