function strictOwner(log) {
  "use strict";
  log("strict", this === undefined);
  function inner() { return this; }
  log("receiver", inner() === undefined);
}
strictOwner(console.log);
strictOwner(console.log);
function duplicates(log) {
  log("before", which());
  function which() { return 1; }
  log("between", which());
  function which() { return 2; }
  log("after", which());
}
duplicates(console.log);
duplicates(console.log);
function separated(log) {
  log("first");
  let value = 1;
  function inner() { return value; }
  log("last", inner());
}
separated(console.log);
separated(console.log);
function comments(log) {
  log("before comment");
  /*! retained function */
  function inner() { return 3; }
  log("after comment", inner());
}
comments(console.log);
comments(console.log);
function generatorOwner(log) {
  log("before generator");
  function* inner() { yield 4; }
  log("after generator", inner().next().value);
}
generatorOwner(console.log);
generatorOwner(console.log);
