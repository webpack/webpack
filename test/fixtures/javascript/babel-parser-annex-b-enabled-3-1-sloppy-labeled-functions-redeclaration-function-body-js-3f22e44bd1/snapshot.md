## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] name[15,16] :[16,17] function[18,26] name[27,28] ([28,29] )[29,30] {[31,32] }[32,33] name[34,37] name[38,39] ;[39,40] }[41,42] end=43
```

## parses: tree

```
Program[0,43] sourceType="script"
  body: FunctionDeclaration[0,42]
    id: Identifier[9,10] name="g"
    body: BlockStatement[13,42]
      body[0]: LabeledStatement[15,33]
        label: Identifier[15,16] name="l"
        body: FunctionDeclaration[18,33]
          id: Identifier[27,28] name="f"
          body: BlockStatement[31,33]
      body[1]: VariableDeclaration[34,40] kind="let"
        declarations: VariableDeclarator[38,39]
          id: Identifier[38,39] name="f"
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (1:18)
```
