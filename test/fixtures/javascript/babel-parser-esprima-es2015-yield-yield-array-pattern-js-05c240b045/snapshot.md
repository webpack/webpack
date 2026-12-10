## tokenizes: tokens

```
([0,1] [[1,2] name[2,7] ][7,8] =[9,10] name[11,12] )[12,13] end=14
```

## parses: tree

```
Program[0,14] sourceType="script"
  body: ExpressionStatement[0,13]
    expression: AssignmentExpression[1,12] operator="="
      left: ArrayPattern[1,8]
        elements: Identifier[2,7] name="yield"
      right: Identifier[11,12] name="x"
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'yield' is reserved (1:2)
```
