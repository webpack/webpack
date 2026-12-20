## tokenizes: tokens

```
{[0,1] for[4,7] ([8,9] name[9,14] name[15,17] [[18,19] name[19,21] ][21,22] )[22,23] ;[23,24] }[25,26] end=27
```

## parses: tree

```
Program[0,27] sourceType="script"
  body: BlockStatement[0,26]
    body: ForOfStatement[4,24]
      left: Identifier[9,14] name="await"
      right: ArrayExpression[18,22]
        elements: Identifier[19,21] name="of"
      body: EmptyStatement[23,24]
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (2:20)
```
