function foo() {
  let temporary;
  return (temporary = o.f) == null
    ? void 0
    : temporary(argument());
}
foo();
