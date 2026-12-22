## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] num[10,11] ;[11,12] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: VariableDeclaration[0,12] kind="const"
    declarations: VariableDeclarator[6,11]
      id: Identifier[6,7] name="a"
      init: Literal[10,11] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
const a = 0;
```

## prints {"mode":"minify"}: code

```
const a=0;
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    a [6,7] <- 6#1
```
