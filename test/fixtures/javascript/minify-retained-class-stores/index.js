// A later script may read what a store on a retained class sets.
class Several {}
Several.displayName = "Several";
Several.extra = 2;
class One {}
One.displayName = "One";
// Nothing outside reads a class not retained, so its stores go.
class Local {}
Local.displayName = "Local";
Local.extra = 1;
