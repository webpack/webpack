## tokenizes: tokens

```
name[0,3] name[4,5] ;[5,6] for[7,10] ([11,12] name[12,15] [[16,17] name[17,18] =[19,20] name[21,22] ][22,23] in[24,26] [[27,28] ][28,29] )[29,30] ;[30,31] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body[0]: VariableDeclaration[0,6] kind="let"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
  body[1]: ForInStatement[7,31]
    left: VariableDeclaration[12,23] kind="let"
      declarations: VariableDeclarator[16,23]
        id: ArrayPattern[16,23]
          elements: AssignmentPattern[17,22]
            left: Identifier[17,18] name="b"
            right: Identifier[21,22] name="a"
    right: ArrayExpression[27,29]
    body: EmptyStatement[30,31]
```

## prints {"mode":"beautify"}: code

```
let a;
for (let [b = a] in []) ;
```

## prints {"mode":"minify"}: code

```
let a;for(let[b=a]in[]);
```

## prints {"mode":"copy"}: code

```
let a; for (let [b = a] in []);
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    a [4,5] <- 21#2
    #2 for ForInStatement@7
      b [17,18] <- 17#2 17#2
```
