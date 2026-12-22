## tokenizes: tokens

```
name[0,3] void[4,8] num[9,10] ;[10,11] end=12
```

## parses: tree

```
Program[0,12] sourceType="script"
  body[0]: ExpressionStatement[0,3]
    expression: Identifier[0,3] name="let"
  body[1]: ExpressionStatement[4,11]
    expression: UnaryExpression[4,10] prefix operator="void"
      argument: Literal[9,10] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'let' is reserved (1:0)
```
