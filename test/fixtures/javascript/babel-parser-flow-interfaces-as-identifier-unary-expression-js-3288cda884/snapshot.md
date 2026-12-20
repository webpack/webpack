## tokenizes: tokens

```
void[0,4] name[5,14] ;[14,15] end=16
```

## parses: tree

```
Program[0,16] sourceType="script"
  body: ExpressionStatement[0,15]
    expression: UnaryExpression[0,14] prefix operator="void"
      argument: Identifier[5,14] name="interface"
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'interface' is reserved (1:5)
```
