## tokenizes: tokens

```
name[0,3] +/-[4,5] num[6,7] end=8
```

## parses: tree

```
Program[0,8] sourceType="script"
  body: ExpressionStatement[0,7]
    expression: BinaryExpression[0,7] operator="+"
      left: Identifier[0,3] name="let"
      right: Literal[6,7] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'let' is reserved (1:0)
```
