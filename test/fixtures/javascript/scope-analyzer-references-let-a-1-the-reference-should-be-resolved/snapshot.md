## tokenizes: tokens

```
name[0,3] [[4,5] name[5,6] ][6,7] =[8,9] [[10,11] num[11,12] ][12,13] ;[13,14] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: VariableDeclaration[0,14] kind="let"
    declarations: VariableDeclarator[4,13]
      id: ArrayPattern[4,7]
        elements: Identifier[5,6] name="a"
      init: ArrayExpression[10,13]
        elements: Literal[11,12] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
let [a] = [1];
```

## prints {"mode":"minify"}: code

```
let[a]=[1];
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    a [5,6] <- 5#1
```
