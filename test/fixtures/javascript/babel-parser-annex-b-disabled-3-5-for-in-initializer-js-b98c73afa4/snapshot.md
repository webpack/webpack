## tokenizes: tokens

```
for[0,3] ([4,5] var[5,8] name[9,10] =[11,12] num[13,14] in[15,17] {[18,19] }[19,20] )[20,21] ;[21,22] end=23
```

## parses: tree

```
Program[0,23] sourceType="script"
  body: ForInStatement[0,22]
    left: VariableDeclaration[5,14] kind="var"
      declarations: VariableDeclarator[9,14]
        id: Identifier[9,10] name="x"
        init: Literal[13,14] value=0 raw="0"
    right: ObjectExpression[18,20]
    body: EmptyStatement[21,22]
```

## prints {"mode":"beautify"}: code

```
throws: for-in loop variable declaration may not have an initializer (1:5)
```
