## tokenizes: tokens

```
for[0,3] ([4,5] var[5,8] name[9,10] in[11,13] [[14,15] ][15,16] )[16,17] ;[17,18] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ForInStatement[0,18]
    left: VariableDeclaration[5,10] kind="var"
      declarations: VariableDeclarator[9,10]
        id: Identifier[9,10] name="a"
    right: ArrayExpression[14,16]
    body: EmptyStatement[17,18]
```

## prints {"mode":"beautify"}: code

```
for (var a in []) ;
```

## prints {"mode":"minify"}: code

```
for(var a in[]);
```

## prints {"mode":"copy"}: code

```
for (var a in []);
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    a [9,10] <- 9#1
```
