## tokenizes: tokens

```
var[0,3] name[4,5] ;[5,6] function[7,15] name[16,17] ([17,18] )[18,19] {[20,21] }[21,22] name[23,24] ;[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="script"
  body[0]: VariableDeclaration[0,6] kind="var"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
  body[1]: FunctionDeclaration[7,22]
    id: Identifier[16,17] name="a"
    body: BlockStatement[20,22]
  body[2]: ExpressionStatement[23,25]
    expression: Identifier[23,24] name="a"
```

## prints {"mode":"beautify"}: code

```
throws: Identifier 'a' has already been declared (1:16)
```
