import { foo } from "./preserved";
import { url } from "./kept";

self.postMessage([foo, url]);
