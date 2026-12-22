## tokenizes: tokens

```
for[0,3] ([4,5] var[5,8] name[9,10] =[11,12] name[13,14] in[15,17] name[18,19] )[19,20] ;[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="script"
  body: ForInStatement[0,21]
    left: VariableDeclaration[5,14] kind="var"
      declarations: VariableDeclarator[9,14]
        id: Identifier[9,10] name="a"
        init: Identifier[13,14] name="b"
    right: Identifier[18,19] name="c"
    body: EmptyStatement[20,21]
```

## prints {"mode":"beautify"}: code

```
throws: for-in loop variable declaration may not have an initializer (1:5)
```

## parses {"entry":"analyzeScope","options":{"sourceType":"script"}}: scopes

```
#0 global Program@0
  #1 module Program@0
    a [9,10] <- 9#1 9#1
free: b 13#1, c 18#1
```
