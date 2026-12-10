## tokenizes: tokens

```
while[0,5] ([6,7] num[7,8] )[8,9] name[10,13] instanceof[14,24] name[25,28] end=29
```

## parses: tree

```
Program[0,29] sourceType="script"
  body: WhileStatement[0,28]
    test: Literal[7,8] value=0 raw="0"
    body: ExpressionStatement[10,28]
      expression: BinaryExpression[10,28] operator="instanceof"
        left: Identifier[10,13] name="let"
        right: Identifier[25,28] name="Foo"
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'let' is reserved (1:10)
```
