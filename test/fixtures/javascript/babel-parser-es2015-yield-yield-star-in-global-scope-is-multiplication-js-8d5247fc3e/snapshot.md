## tokenizes: tokens

```
name[0,5] *[5,6] num[7,9] end=9
```

## parses: tree

```
Program[0,9] sourceType="script"
  body: ExpressionStatement[0,9]
    expression: BinaryExpression[0,9] operator="*"
      left: Identifier[0,5] name="yield"
      right: Literal[7,9] value=10 raw="10"
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'yield' is reserved (1:0)
```
