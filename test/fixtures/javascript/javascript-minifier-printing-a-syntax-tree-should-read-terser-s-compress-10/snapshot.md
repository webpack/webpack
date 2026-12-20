## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] .[11,12] name[12,16] ([16,17] name[17,24] ,[24,25] name[25,26] )[26,27] ;[27,28] name[28,35] .[35,36] name[36,39] .[39,40] name[40,45] ([45,46] name[46,53] ,[53,54] name[54,55] )[55,56] ;[56,57] name[57,58] ([58,59] )[59,60] ;[60,61] end=61
```

## parses: tree

```
Program[0,61] sourceType="module"
  body[0]: ExpressionStatement[0,28]
    expression: CallExpression[0,27]
      callee: MemberExpression[0,16]
        object: MemberExpression[0,11]
          object: Identifier[0,7] name="console"
          property: Identifier[8,11] name="log"
        property: Identifier[12,16] name="call"
      arguments[0]: Identifier[17,24] name="console"
      arguments[1]: Identifier[25,26] name="a"
  body[1]: ExpressionStatement[28,57]
    expression: CallExpression[28,56]
      callee: MemberExpression[28,45]
        object: MemberExpression[28,39]
          object: Identifier[28,35] name="console"
          property: Identifier[36,39] name="log"
        property: Identifier[40,45] name="apply"
      arguments[0]: Identifier[46,53] name="console"
      arguments[1]: Identifier[54,55] name="b"
  body[2]: ExpressionStatement[57,61]
    expression: CallExpression[57,60]
      callee: Identifier[57,58] name="g"
```

## prints {"mode":"beautify"}: code

```
console.log.call(console, a);
console.log.apply(console, b);
g();
```

## prints {"mode":"minify"}: code

```
console.log.call(console,a);console.log.apply(console,b);g();
```

## prints {"mode":"minify","compress":{"drop_console":true},"mangle":false}: code

```
g();
```

## prints {"mode":"copy"}: code

```
console.log.call(console,a);console.log.apply(console,b);g();
```
