## tokenizes: tokens

```
name[0,1] =[2,3] name[4,9] ;[9,10] end=10
```

## parses: tree

```
Program[0,10] sourceType="script"
  body: ExpressionStatement[0,10]
    expression: AssignmentExpression[0,9] operator="="
      left: Identifier[0,1] name="x"
      right: Identifier[4,9] name="yield"
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'yield' is reserved (1:4)
```
