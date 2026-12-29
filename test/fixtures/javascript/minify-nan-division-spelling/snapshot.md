## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] name[12,16] .[16,17] name[17,21] ([21,22] +/-[22,23] num[23,24] )[24,25] )[25,26] ;[26,27] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body: ExpressionStatement[0,27]
    expression: CallExpression[0,26]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: CallExpression[12,25]
        callee: MemberExpression[12,21]
          object: Identifier[12,16] name="Math"
          property: Identifier[17,21] name="sqrt"
        arguments: UnaryExpression[22,24] prefix operator="-"
          argument: Literal[23,24] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
console.log(Math.sqrt(-1));
```

## prints {"mode":"minify","compress":{"toplevel":true}}: code

```
console.log(0/0);
```

## prints {"mode":"copy"}: code

```
console.log(Math.sqrt(-1));

```
