## tokenizes: tokens

```
name[0,1] comment[2,10|5,10|2,5]--> name[11,12] ;[12,13] end=13
```

## parses: tree

```
Program[0,13] sourceType="script"
  body[0]: ExpressionStatement[0,1]
    expression: Identifier[0,1] name="a"
  body[1]: ExpressionStatement[11,13]
    expression: Identifier[11,12] name="b"
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (2:2)
```
