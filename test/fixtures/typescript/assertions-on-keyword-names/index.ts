// `async` and `declare` are names here, asserted as any other.
(async satisfies T);
async satisfies T;
async as T;
run(async satisfies T, async as T);
const arrow = async satisfies => satisfies;
const another = async as => as;
declare as T;
(declare as T);
declare satisfies T;
declare as T, run();
