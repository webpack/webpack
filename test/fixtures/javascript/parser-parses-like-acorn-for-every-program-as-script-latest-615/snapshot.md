## tokenizes: tokens

```
name[0,1] =[2,3] name[4,5] comment[6,11|9,11|6,9]--> end=11
```

## parses: tree

```
Program[0,11] sourceType="script"
  body: ExpressionStatement[0,5]
    expression: AssignmentExpression[0,5] operator="="
      left: Identifier[0,1] name="x"
      right: Identifier[4,5] name="a"
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (2:2)
```
