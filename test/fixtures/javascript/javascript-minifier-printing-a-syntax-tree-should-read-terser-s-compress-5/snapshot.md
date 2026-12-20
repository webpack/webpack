## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] num[12,13] )[13,14] ;[14,15] name[15,22] .[22,23] name[23,27] ([27,28] num[28,29] )[29,30] ;[30,31] name[31,32] ([32,33] )[33,34] ;[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body[0]: ExpressionStatement[0,15]
    expression: CallExpression[0,14]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: Literal[12,13] value=1 raw="1"
  body[1]: ExpressionStatement[15,31]
    expression: CallExpression[15,30]
      callee: MemberExpression[15,27]
        object: Identifier[15,22] name="console"
        property: Identifier[23,27] name="warn"
      arguments: Literal[28,29] value=2 raw="2"
  body[2]: ExpressionStatement[31,35]
    expression: CallExpression[31,34]
      callee: Identifier[31,32] name="g"
```

## prints {"mode":"beautify"}: code

```
console.log(1);
console.warn(2);
g();
```

## prints {"mode":"minify"}: code

```
console.log(1);console.warn(2);g();
```

## prints {"mode":"minify","compress":{"drop_console":["log"]},"mangle":false}: code

```
console.warn(2),g();
```

## prints {"mode":"copy"}: code

```
console.log(1);console.warn(2);g();
```
