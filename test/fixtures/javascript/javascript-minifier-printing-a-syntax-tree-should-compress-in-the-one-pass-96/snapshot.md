## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] with[15,19] ([20,21] name[21,22] )[22,23] {[24,25] }[25,26] }[27,28] function[29,37] name[38,39] ([39,40] )[40,41] {[41,42] var[43,46] name[47,48] =[49,50] name[51,52] ;[52,53] }[54,55] end=55
```

## parses: tree

```
Program[0,55] sourceType="script"
  body[0]: FunctionDeclaration[0,28]
    id: Identifier[9,10] name="w"
    params: Identifier[11,12] name="o"
    body: BlockStatement[13,28]
      body: WithStatement[15,26]
        object: Identifier[21,22] name="o"
        body: BlockStatement[24,26]
  body[1]: FunctionDeclaration[29,55]
    id: Identifier[38,39] name="f"
    body: BlockStatement[41,55]
      body: VariableDeclaration[43,53] kind="var"
        declarations: VariableDeclarator[47,52]
          id: Identifier[47,48] name="a"
          init: Identifier[51,52] name="b"
```

## prints {"mode":"beautify"}: code

```
throws: 'with' in strict mode (1:15)
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function w(n){with(n);}function f(){b}
```
