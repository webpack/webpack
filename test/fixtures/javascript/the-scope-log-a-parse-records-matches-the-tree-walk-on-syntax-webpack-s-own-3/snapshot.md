## tokenizes: tokens

```
with[0,4] ([5,6] name[6,7] )[7,8] {[9,10] name[11,12] ;[12,13] }[14,15] do[16,18] name[19,20] ;[20,21] while[22,27] ([28,29] name[29,30] )[30,31] end=31
```

## parses: tree

```
Program[0,31] sourceType="script"
  body[0]: WithStatement[0,15]
    object: Identifier[6,7] name="o"
    body: BlockStatement[9,15]
      body: ExpressionStatement[11,13]
        expression: Identifier[11,12] name="x"
  body[1]: DoWhileStatement[16,31]
    body: ExpressionStatement[19,21]
      expression: Identifier[19,20] name="y"
    test: Identifier[29,30] name="z"
```

## prints {"mode":"beautify"}: code

```
throws: 'with' in strict mode (1:0)
```
