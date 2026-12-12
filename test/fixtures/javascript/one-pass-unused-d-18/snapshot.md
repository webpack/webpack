## tokenizes: tokens

```
name[0,6] .[6,7] name[7,21] ([21,22] name[22,27] .[27,28] name[28,37] ,[37,38] name[39,40] )[40,41] ;[41,42] [[43,44] ][44,45] instanceof[46,56] name[57,61] ;[61,62] name[63,68] ([68,69] )[69,70] ;[70,71] end=72
```

## parses: tree

```
Program[0,72] sourceType="module"
  body[0]: ExpressionStatement[0,42]
    expression: CallExpression[0,41]
      callee: MemberExpression[0,21]
        object: Identifier[0,6] name="Object"
        property: Identifier[7,21] name="setPrototypeOf"
      arguments[0]: MemberExpression[22,37]
        object: Identifier[22,27] name="Array"
        property: Identifier[28,37] name="prototype"
      arguments[1]: Identifier[39,40] name="p"
  body[1]: ExpressionStatement[43,62]
    expression: BinaryExpression[43,61] operator="instanceof"
      left: ArrayExpression[43,45]
      right: Identifier[57,61] name="Date"
  body[2]: ExpressionStatement[63,71]
    expression: CallExpression[63,70]
      callee: Identifier[63,68] name="after"
```

## prints {"mode":"beautify"}: code

```
Object.setPrototypeOf(Array.prototype, p);
[] instanceof Date;
after();
```

## prints {"mode":"minify"}: code

```
Object.setPrototypeOf(Array.prototype,p);[]instanceof Date;after();
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false}: code

```
Object.setPrototypeOf(Array.prototype,p),[]instanceof Date,after();
```

## prints {"mode":"copy"}: code

```
Object.setPrototypeOf(Array.prototype, p);
[] instanceof Date;
after();

```
