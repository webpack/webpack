import { own } from "./member.js";

export const value = await Promise.reject(new Error("error in member-throws"));
console.log(own);
