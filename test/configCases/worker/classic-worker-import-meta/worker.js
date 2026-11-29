import { env } from "./env";
import { url } from "./kept";
import { foo } from "./preserved";

self.postMessage([foo, url, env]);
