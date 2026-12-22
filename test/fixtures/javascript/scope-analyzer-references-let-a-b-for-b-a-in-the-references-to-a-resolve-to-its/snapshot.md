## tokenizes: tokens

```
name[0,3] name[4,5] ,[5,6] name[6,7] ;[7,8] for[9,12] ([13,14] [[14,15] name[15,16] =[17,18] name[19,20] ][20,21] in[22,24] [[25,26] ][26,27] )[27,28] ;[28,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body[0]: VariableDeclaration[0,8] kind="let"
    declarations[0]: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
    declarations[1]: VariableDeclarator[6,7]
      id: Identifier[6,7] name="b"
  body[1]: ForInStatement[9,29]
    left: ArrayPattern[14,21]
      elements: AssignmentPattern[15,20]
        left: Identifier[15,16] name="b"
        right: Identifier[19,20] name="a"
    right: ArrayExpression[25,27]
    body: EmptyStatement[28,29]
```

## prints {"mode":"beautify"}: code

```
let a, b;
for ([b = a] in []) ;
```

## prints {"mode":"minify"}: code

```
let a,b;for([b=a]in[]);
```

## prints {"mode":"copy"}: code

```
let a,b; for ([b = a] in []);
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    a [4,5] <- 19#1
    b [6,7] <- 15#1 15#1
```
