// A module parse refuses this HTML comment, so the file stays a script.
<!--
const spelled = 1;
console.log(spelled);
eval("console.log(spelled)");
