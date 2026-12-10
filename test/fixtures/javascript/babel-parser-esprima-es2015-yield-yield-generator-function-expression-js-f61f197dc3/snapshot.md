## tokenizes: tokens

```
function[0,8] *[9,10] name[10,11] ([11,12] )[12,13] {[13,14] var[15,18] name[19,20] =[21,22] function[23,31] name[32,37] ([37,38] )[38,39] {[39,40] }[40,41] ;[41,42] }[43,44] end=45
```

## parses: tree

```
Program[0,45] sourceType="script"
  body: FunctionDeclaration[0,44] generator
    id: Identifier[10,11] name="g"
    body: BlockStatement[13,44]
      body: VariableDeclaration[15,42] kind="var"
        declarations: VariableDeclarator[19,41]
          id: Identifier[19,20] name="y"
          init: FunctionExpression[23,41]
            id: Identifier[32,37] name="yield"
            body: BlockStatement[39,41]
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'yield' is reserved (1:32)
```
