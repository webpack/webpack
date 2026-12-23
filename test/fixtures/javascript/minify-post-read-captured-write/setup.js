var savedMethods = [];
Object.defineProperty(Object.prototype, Symbol.toPrimitive, {
 configurable: true,
 value(hint) {
  if (Object.prototype.hasOwnProperty.call(this, "valueOf")) {
   console.log("convert", hint);
   savedMethods.push(this.valueOf);
   this.valueOf();
   foo = "changed during conversion";
   return 1;
  }
  return Object.prototype.toString.call(this);
 }
});
