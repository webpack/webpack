export function published(argument) {}
function unused(argument) {}
export { unused as alias };
console.log(published.length, unused.length);
