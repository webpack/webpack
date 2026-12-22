## tokenizes: tokens

```
for[0,3] ([4,5] name[5,8] [[9,10] name[10,11] =[12,13] num[14,15] ][15,16] in[17,19] [[20,21] ][21,22] )[22,23] ;[23,24] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: ForInStatement[0,24]
    left: VariableDeclaration[5,16] kind="let"
      declarations: VariableDeclarator[9,16]
        id: ArrayPattern[9,16]
          elements: AssignmentPattern[10,15]
            left: Identifier[10,11] name="a"
            right: Literal[14,15] value=0 raw="0"
    right: ArrayExpression[20,22]
    body: EmptyStatement[23,24]
```

## prints {"mode":"beautify"}: code

```
for (let [a = 0] in []) ;
```

## prints {"mode":"minify"}: code

```
for(let[a=0]in[]);
```

## prints {"mode":"copy"}: code

```
for (let [a = 0] in []);
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    #2 for ForInStatement@0
      a [10,11] <- 10#2 10#2
```
