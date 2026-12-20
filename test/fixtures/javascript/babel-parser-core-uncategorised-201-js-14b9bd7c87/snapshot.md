## tokenizes: tokens

```
name[0,9] =[10,11] num[12,14] end=14
```

## parses: tree

```
Program[0,14] sourceType="script"
  body: ExpressionStatement[0,14]
    expression: AssignmentExpression[0,14] operator="="
      left: Identifier[0,9] name="arguments"
      right: Literal[12,14] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
throws: Assigning to arguments in strict mode (1:0)
```
