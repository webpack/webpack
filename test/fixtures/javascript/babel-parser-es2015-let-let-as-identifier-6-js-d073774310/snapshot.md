## tokenizes: tokens

```
while[0,5] ([6,7] num[7,8] )[8,9] name[10,13] name[14,17] end=18
```

## parses: tree

```
Program[0,18] sourceType="script"
  body[0]: WhileStatement[0,13]
    test: Literal[7,8] value=0 raw="0"
    body: ExpressionStatement[10,13]
      expression: Identifier[10,13] name="let"
  body[1]: ExpressionStatement[14,17]
    expression: Identifier[14,17] name="foo"
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'let' is reserved (1:10)
```
