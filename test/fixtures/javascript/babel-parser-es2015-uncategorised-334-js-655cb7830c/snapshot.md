## tokenizes: tokens

```
[[0,1] ...[1,4] name[4,8] ][8,9] =[10,11] name[12,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="script"
  body: ExpressionStatement[0,15]
    expression: AssignmentExpression[0,15] operator="="
      left: ArrayPattern[0,9]
        elements: RestElement[1,8]
          argument: Identifier[4,8] name="eval"
      right: Identifier[12,15] name="arr"
```

## prints {"mode":"beautify"}: code

```
throws: Assigning to eval in strict mode (1:4)
```
