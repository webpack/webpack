## tokenizes: tokens

```
comment[0,7|2,5|0,2]/* comment[8,13|11,13|8,11]--> name[14,15] =[16,17] num[18,19] ;[19,20] end=20
```

## parses: tree

```
Program[0,20] sourceType="script"
  body: ExpressionStatement[14,20]
    expression: AssignmentExpression[14,19] operator="="
      left: Identifier[14,15] name="x"
      right: Literal[18,19] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (1:10)
```
