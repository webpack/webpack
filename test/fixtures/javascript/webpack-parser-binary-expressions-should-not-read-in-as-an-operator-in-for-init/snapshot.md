## tokenizes: tokens

```
for[0,3] ([4,5] var[5,8] name[9,10] =[11,12] string[13,16|14,15]="a" in[17,19] name[20,21] )[21,22] break[23,28] ;[28,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="script"
  body: ForInStatement[0,29]
    left: VariableDeclaration[5,16] kind="var"
      declarations: VariableDeclarator[9,16]
        id: Identifier[9,10] name="x"
        init: Literal[13,16] value="a" raw="\"a\""
    right: Identifier[20,21] name="b"
    body: BreakStatement[23,29]
```

## prints {"mode":"beautify"}: code

```
throws: for-in loop variable declaration may not have an initializer (1:5)
```
