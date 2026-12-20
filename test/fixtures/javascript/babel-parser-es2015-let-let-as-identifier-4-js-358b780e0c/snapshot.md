## tokenizes: tokens

```
name[0,3] in[4,6] {[7,8] }[8,9] end=10
```

## parses: tree

```
Program[0,10] sourceType="script"
  body: ExpressionStatement[0,9]
    expression: BinaryExpression[0,9] operator="in"
      left: Identifier[0,3] name="let"
      right: ObjectExpression[7,9]
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'let' is reserved (1:0)
```
