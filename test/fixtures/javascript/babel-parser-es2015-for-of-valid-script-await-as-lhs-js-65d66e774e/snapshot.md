## tokenizes: tokens

```
for[0,3] ([4,5] name[5,10] name[11,13] [[14,15] ][15,16] )[16,17] ;[17,18] for[19,22] ([23,24] name[24,29] name[30,32] [[33,34] num[34,35] ][35,36] )[36,37] ;[37,38] end=39
```

## parses: tree

```
Program[0,39] sourceType="script"
  body[0]: ForOfStatement[0,18]
    left: Identifier[5,10] name="await"
    right: ArrayExpression[14,16]
    body: EmptyStatement[17,18]
  body[1]: ForOfStatement[19,38]
    left: Identifier[24,29] name="await"
    right: ArrayExpression[33,36]
      elements: Literal[34,35] value=0 raw="0"
    body: EmptyStatement[37,38]
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (1:15)
```
