## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] var[15,18] name[19,20] ;[20,21] with[22,26] ([27,28] name[28,29] )[29,30] {[31,32] var[33,36] name[37,38] =[39,40] name[41,45] ,[45,46] name[47,48] =[49,50] name[51,52] ;[52,53] }[54,55] }[56,57] end=57
```

## parses: tree

```
Program[0,57] sourceType="script"
  body: FunctionDeclaration[0,57]
    id: Identifier[9,10] name="w"
    params: Identifier[11,12] name="o"
    body: BlockStatement[13,57]
      body[0]: VariableDeclaration[15,21] kind="var"
        declarations: VariableDeclarator[19,20]
          id: Identifier[19,20] name="q"
      body[1]: WithStatement[22,55]
        object: Identifier[28,29] name="o"
        body: BlockStatement[31,55]
          body: VariableDeclaration[33,53] kind="var"
            declarations[0]: VariableDeclarator[37,45]
              id: Identifier[37,38] name="m"
              init: Identifier[41,45] name="Math"
            declarations[1]: VariableDeclarator[47,52]
              id: Identifier[47,48] name="r"
              init: Identifier[51,52] name="q"
```

## prints {"mode":"beautify"}: code

```
throws: 'with' in strict mode (1:22)
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function w(a){var q;with(a)var m=Math,r=q}
```
