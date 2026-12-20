## tokenizes: tokens

```
with[0,4] ([5,6] name[6,7] )[7,8] {[9,10] name[11,12] ;[12,13] var[14,17] name[18,19] ;[19,20] }[21,22] name[23,24] ;[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="script"
  body[0]: WithStatement[0,22]
    object: Identifier[6,7] name="o"
    body: BlockStatement[9,22]
      body[0]: ExpressionStatement[11,13]
        expression: Identifier[11,12] name="x"
      body[1]: VariableDeclaration[14,20] kind="var"
        declarations: VariableDeclarator[18,19]
          id: Identifier[18,19] name="y"
  body[1]: ExpressionStatement[23,25]
    expression: Identifier[23,24] name="y"
```

## prints {"mode":"beautify"}: code

```
throws: 'with' in strict mode (1:0)
```
