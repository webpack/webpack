console.log(typeof outside);
for (let i = 0; i < 1; i++) {
  if (typeof outside === "function") break;
  function outside() {}
}
console.log(typeof outside);
{
  function changed() {}
  changed = 1;
  console.log(typeof changed === "function");
}
{
  function evaluated() {}
  eval("evaluated = 1");
  console.log(typeof evaluated === "function");
}
{
  function outer() {}
  try {
    { if (typeof outer === "function") console.log("wrong"); let outer; }
  } catch (error) { console.log(error.name); }
}
function defaults(value = typeof hidden) { function hidden() {} return value; }
console.log(defaults());
