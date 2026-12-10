## tokenizes: tokens

```
name[0,9] ?[10,11] true[12,16] :[17,18] false[19,24] ;[24,25] end=26
```

## parses: tree

```
Program[0,26] sourceType="script"
  body: ExpressionStatement[0,25]
    expression: ConditionalExpression[0,24]
      test: Identifier[0,9] name="interface"
      consequent: Literal[12,16] value=true raw="true"
      alternate: Literal[19,24] value=false raw="false"
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'interface' is reserved (1:0)
```
