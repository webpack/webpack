## tokenizes: tokens

```
name[0,4] ([4,5] name[5,12] ([12,13] )[13,14] ==/!=/===/!==[15,18] true[19,23] )[23,24] ;[24,25] name[26,30] ([30,31] null[31,35] ==/!=/===/!==[36,39] name[40,47] ([47,48] )[48,49] )[49,50] ;[50,51] end=52
```

## parses: tree

```
Program[0,52] sourceType="module"
  body[0]: ExpressionStatement[0,25]
    expression: CallExpression[0,24]
      callee: Identifier[0,4] name="test"
      arguments: BinaryExpression[5,23] operator="==="
        left: CallExpression[5,14]
          callee: Identifier[5,12] name="unknown"
        right: Literal[19,23] value=true raw="true"
  body[1]: ExpressionStatement[26,51]
    expression: CallExpression[26,50]
      callee: Identifier[26,30] name="test"
      arguments: BinaryExpression[31,49] operator="!=="
        left: Literal[31,35] raw="null"
        right: CallExpression[40,49]
          callee: Identifier[40,47] name="unknown"
```

## prints {"mode":"beautify"}: code

```
test(unknown() === true);
test(null !== unknown());
```

## prints {"mode":"minify"}: code

```
test(unknown()===true);test(null!==unknown());
```

## prints {"mode":"copy"}: code

```
test(unknown() === true);
test(null !== unknown());

```
