// an ES module injected through the `additionalEntries` hook
import { increment } from "./dep.js";

self.__INJECTED_WORKER_ENTRY__ = increment(self.__INJECTED_WORKER_ENTRY__);

export const injected = true;
