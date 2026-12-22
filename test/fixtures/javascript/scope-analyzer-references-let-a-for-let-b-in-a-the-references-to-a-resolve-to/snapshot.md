## tokenizes: tokens

```
name[0,3] name[4,5] ;[5,6] for[7,10] ([11,12] name[12,15] name[16,17] in[18,20] name[21,22] )[22,23] ;[23,24] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body[0]: VariableDeclaration[0,6] kind="let"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
  body[1]: ForInStatement[7,24]
    left: VariableDeclaration[12,17] kind="let"
      declarations: VariableDeclarator[16,17]
        id: Identifier[16,17] name="b"
    right: Identifier[21,22] name="a"
    body: EmptyStatement[23,24]
```

## prints {"mode":"beautify"}: code

```
let a;
for (let b in a) ;
```

## prints {"mode":"minify"}: code

```
let a;for(let b in a);
```

## prints {"mode":"copy"}: code

```
let a; for (let b in a);
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    a [4,5] <- 21#2
    #2 for ForInStatement@7
      b [16,17] <- 16#2
```
