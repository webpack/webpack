## tokenizes: tokens

```
name[0,5] =[6,7] num[8,9] ;[9,10] with[11,15] ([16,17] name[17,18] )[18,19] {[20,21] }[21,22] end=22
```

## parses: tree

```
Program[0,22] sourceType="script"
  body[0]: ExpressionStatement[0,10]
    expression: AssignmentExpression[0,9] operator="="
      left: Identifier[0,5] name="await"
      right: Literal[8,9] value=1 raw="1"
  body[1]: WithStatement[11,22]
    object: Identifier[17,18] name="a"
    body: BlockStatement[20,22]
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (1:6)
```
