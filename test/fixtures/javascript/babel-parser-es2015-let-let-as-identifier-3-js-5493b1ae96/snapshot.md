## tokenizes: tokens

```
name[0,3] instanceof[4,14] name[15,18] end=19
```

## parses: tree

```
Program[0,19] sourceType="script"
  body: ExpressionStatement[0,18]
    expression: BinaryExpression[0,18] operator="instanceof"
      left: Identifier[0,3] name="let"
      right: Identifier[15,18] name="Foo"
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'let' is reserved (1:0)
```
