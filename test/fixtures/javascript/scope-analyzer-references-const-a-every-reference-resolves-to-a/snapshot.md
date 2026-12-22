## tokenizes: tokens

```
const[0,5] [[6,7] name[7,8] ][8,9] =[10,11] [[12,13] ][13,14] ;[14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: VariableDeclaration[0,15] kind="const"
    declarations: VariableDeclarator[6,14]
      id: ArrayPattern[6,9]
        elements: Identifier[7,8] name="a"
      init: ArrayExpression[12,14]
```

## prints {"mode":"beautify"}: code

```
const [a] = [];
```

## prints {"mode":"minify"}: code

```
const[a]=[];
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    a [7,8] <- 7#1
```
