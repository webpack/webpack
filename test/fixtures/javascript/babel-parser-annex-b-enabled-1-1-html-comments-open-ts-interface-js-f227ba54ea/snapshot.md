## tokenizes: tokens

```
name[0,9] comment[10,16|14,16|10,14]<!-- name[17,18] {[19,20] }[20,21] end=22
```

## parses: tree

```
Program[0,22] sourceType="script"
  body[0]: ExpressionStatement[0,9]
    expression: Identifier[0,9] name="interface"
  body[1]: ExpressionStatement[17,18]
    expression: Identifier[17,18] name="F"
  body[2]: BlockStatement[19,21]
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'interface' is reserved (1:0)
```
