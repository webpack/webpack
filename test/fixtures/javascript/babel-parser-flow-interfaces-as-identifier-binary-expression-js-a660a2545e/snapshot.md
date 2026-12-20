## tokenizes: tokens

```
name[0,9] +/-[10,11] num[12,13] ;[13,14] end=15
```

## parses: tree

```
Program[0,15] sourceType="script"
  body: ExpressionStatement[0,14]
    expression: BinaryExpression[0,13] operator="+"
      left: Identifier[0,9] name="interface"
      right: Literal[12,13] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'interface' is reserved (1:0)
```
