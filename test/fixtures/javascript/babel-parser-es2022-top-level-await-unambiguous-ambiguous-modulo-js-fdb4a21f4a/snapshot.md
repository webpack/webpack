## tokenizes: tokens

```
name[0,5] %[6,7] name[7,8] ([8,9] num[9,10] )[10,11] end=11
```

## parses: tree

```
Program[0,11] sourceType="script"
  body: ExpressionStatement[0,11]
    expression: BinaryExpression[0,11] operator="%"
      left: Identifier[0,5] name="await"
      right: CallExpression[7,11]
        callee: Identifier[7,8] name="x"
        arguments: Literal[9,10] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (1:6)
```
