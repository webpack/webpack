## tokenizes: tokens

```
name[0,9] name[10,11] {[12,13] }[13,14] end=15
```

## parses: tree

```
Program[0,15] sourceType="script"
  body[0]: ExpressionStatement[0,9]
    expression: Identifier[0,9] name="interface"
  body[1]: ExpressionStatement[10,11]
    expression: Identifier[10,11] name="F"
  body[2]: BlockStatement[12,14]
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'interface' is reserved (1:0)
```
