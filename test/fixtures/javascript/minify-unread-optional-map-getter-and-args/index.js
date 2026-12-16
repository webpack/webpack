function foo() {
  let temporary;
  return (temporary = receiver.getter) == null
    ? void 0
    : temporary(firstArg(), secondArg());
}
foo();
