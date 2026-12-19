// An importer may read what a store on an exported class sets.
export class Several {}
Several.displayName = "Several";
Several.extra = 2;
export class One {}
One.displayName = "One";
// Nothing outside reads a class kept local, so its stores go.
class Local {}
Local.displayName = "Local";
Local.extra = 1;
console.log("loaded");
