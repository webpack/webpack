## tokenizes: tokens

```
comment[0,9|4,9|0,4]<!-- name[10,11] ++/--[12,14] </>/<=/>=[14,15] name[16,17] comment[18,27|21,27|18,21]--> comment[28,31|31,31|28,31]--> end=31
```

## parses: tree

```
Program[0,31] sourceType="script"
  body: ExpressionStatement[10,17]
    expression: BinaryExpression[10,17] operator=">"
      left: UpdateExpression[10,14] operator="--"
        argument: Identifier[10,11] name="a"
      right: Identifier[16,17] name="b"
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (1:0)
```
