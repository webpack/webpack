import * as self from "./self-import.js";

export const value = await Promise.reject(new Error("error in self-import"));
console.log(self.value);
