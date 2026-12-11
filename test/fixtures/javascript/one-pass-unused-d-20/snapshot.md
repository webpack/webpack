## tokenizes: tokens

```
name[0,10] .[10,11] name[11,17] .[17,18] name[18,32] ([32,33] name[33,38] .[38,39] name[39,48] ,[48,49] name[50,51] )[51,52] ;[52,53] [[54,55] ][55,56] instanceof[57,67] name[68,72] ;[72,73] name[74,79] ([79,80] )[80,81] ;[81,82] end=83
```

## parses: tree

```
Program[0,83] sourceType="module"
  body[0]: ExpressionStatement[0,53]
    expression: CallExpression[0,52]
      callee: MemberExpression[0,32]
        object: MemberExpression[0,17]
          object: Identifier[0,10] name="globalThis"
          property: Identifier[11,17] name="Object"
        property: Identifier[18,32] name="setPrototypeOf"
      arguments[0]: MemberExpression[33,48]
        object: Identifier[33,38] name="Array"
        property: Identifier[39,48] name="prototype"
      arguments[1]: Identifier[50,51] name="p"
  body[1]: ExpressionStatement[54,73]
    expression: BinaryExpression[54,72] operator="instanceof"
      left: ArrayExpression[54,56]
      right: Identifier[68,72] name="Date"
  body[2]: ExpressionStatement[74,82]
    expression: CallExpression[74,81]
      callee: Identifier[74,79] name="after"
```

## prints {"mode":"beautify"}: code

```
globalThis.Object.setPrototypeOf(Array.prototype, p);
[] instanceof Date;
after();
```

## prints {"mode":"minify"}: code

```
globalThis.Object.setPrototypeOf(Array.prototype,p);[]instanceof Date;after();
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false}: code

```
globalThis.Object.setPrototypeOf(Array.prototype,p),[]instanceof Date,after();
```

## prints {"mode":"copy"}: code

```
globalThis.Object.setPrototypeOf(Array.prototype, p);
[] instanceof Date;
after();

```
