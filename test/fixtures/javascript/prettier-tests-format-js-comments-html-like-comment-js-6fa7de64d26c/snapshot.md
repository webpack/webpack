## tokenizes: tokens

```
comment[0,4|4,4|0,4]<!-- name[5,10] ([10,11] num[11,12] )[12,13] comment[14,17|17,17|14,17]--> end=17
```

## parses: tree

```
Program[0,17] sourceType="script"
  body: ExpressionStatement[5,13]
    expression: CallExpression[5,13]
      callee: Identifier[5,10] name="alert"
      arguments: Literal[11,12] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (1:0)
```
