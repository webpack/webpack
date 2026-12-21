## tokenizes: tokens

```
name[0,3] name[4,5] ,[5,6] name[6,7] ;[7,8] for[9,12] ([13,14] name[14,15] in[16,18] name[19,20] )[20,21] ;[21,22] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body[0]: VariableDeclaration[0,8] kind="let"
    declarations[0]: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
    declarations[1]: VariableDeclarator[6,7]
      id: Identifier[6,7] name="b"
  body[1]: ForInStatement[9,22]
    left: Identifier[14,15] name="b"
    right: Identifier[19,20] name="a"
    body: EmptyStatement[21,22]
```

## prints {"mode":"beautify"}: code

```
let a, b;
for (b in a) ;
```

## prints {"mode":"minify"}: code

```
let a,b;for(b in a);
```

## prints {"mode":"copy"}: code

```
let a,b; for (b in a);
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    a [4,5] <- 19#1
    b [6,7] <- 14#1
```
