let first;
let privateValue;
export function privateTarget() { privateValue = first; }
let initialized = void 0;
export let initializedValue;
export function withInitializer() { initializedValue = initialized; }
let changed;
export let changedValue;
export function assign(next) { changed = next; }
export function withWrite() { changedValue = changed; }
let multiple;
export let one, two;
export function firstSite() { one = multiple; }
export function secondSite() { two = multiple; }
privateTarget(); withInitializer(); assign(3); withWrite(); firstSite(); secondSite();
console.log(privateValue, initializedValue, changedValue, one, two);
