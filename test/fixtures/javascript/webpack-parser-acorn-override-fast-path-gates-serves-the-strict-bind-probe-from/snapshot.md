## tokenizes: tokens

```
name[0,4] =[5,6] num[7,8] ;[8,9] end=9
```

## parses: tree

```
Program[0,9] sourceType="script"
  body: ExpressionStatement[0,9]
    expression: AssignmentExpression[0,8] operator="="
      left: Identifier[0,4] name="eval"
      right: Literal[7,8] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
throws: Assigning to eval in strict mode (1:0)
```
