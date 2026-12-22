## tokenizes: tokens

```
name[0,3] name[4,5] ;[5,6] for[7,10] ([11,12] name[12,13] in[14,16] [[17,18] ][18,19] )[19,20] ;[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body[0]: VariableDeclaration[0,6] kind="let"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
  body[1]: ForInStatement[7,21]
    left: Identifier[12,13] name="a"
    right: ArrayExpression[17,19]
    body: EmptyStatement[20,21]
```

## prints {"mode":"beautify"}: code

```
let a;
for (a in []) ;
```

## prints {"mode":"minify"}: code

```
let a;for(a in[]);
```

## prints {"mode":"copy"}: code

```
let a; for (a in []);
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    a [4,5] <- 12#1
```
