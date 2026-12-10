## tokenizes: tokens

```
for[0,3] ([4,5] var[5,8] name[9,10] =[11,12] name[13,14] =[15,16] name[17,18] in[19,21] name[22,23] )[23,24] ;[24,25] end=26
```

## parses: tree

```
Program[0,26] sourceType="script"
  body: ForInStatement[0,25]
    left: VariableDeclaration[5,18] kind="var"
      declarations: VariableDeclarator[9,18]
        id: Identifier[9,10] name="x"
        init: AssignmentExpression[13,18] operator="="
          left: Identifier[13,14] name="y"
          right: Identifier[17,18] name="z"
    right: Identifier[22,23] name="q"
    body: EmptyStatement[24,25]
```

## prints {"mode":"beautify"}: code

```
throws: for-in loop variable declaration may not have an initializer (1:5)
```
