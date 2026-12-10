## tokenizes: tokens

```
name[0,1] =[2,3] num[4,5] ;[5,6] comment[9,20|12,20|9,12]--> end=20
```

## parses: tree

```
Program[0,20] sourceType="script"
  body: ExpressionStatement[0,6]
    expression: AssignmentExpression[0,5] operator="="
      left: Identifier[0,1] name="x"
      right: Literal[4,5] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (2:4)
```
