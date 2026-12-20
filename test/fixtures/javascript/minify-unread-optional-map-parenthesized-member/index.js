function reader() {
  let temporary;
  return ((temporary = component()) === null || temporary === void 0
    ? void 0
    : temporary.mode) === "EXPLICIT";
}
reader();
