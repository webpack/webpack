## tokenizes: tokens

```
name[0,3] %[4,5] name[5,8] ;[8,9] end=10
```

## parses: tree

```
Program[0,10] sourceType="script"
  body: ExpressionStatement[0,9]
    expression: BinaryExpression[0,8] operator="%"
      left: Identifier[0,3] name="let"
      right: Identifier[5,8] name="LHS"
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'let' is reserved (1:0)
```
