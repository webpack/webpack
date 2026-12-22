## tokenizes: tokens

```
const[0,5] [[6,7] name[7,8] =[9,10] num[11,12] ][12,13] =[14,15] [[16,17] ][17,18] ;[18,19] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: VariableDeclaration[0,19] kind="const"
    declarations: VariableDeclarator[6,18]
      id: ArrayPattern[6,13]
        elements: AssignmentPattern[7,12]
          left: Identifier[7,8] name="a"
          right: Literal[11,12] value=1 raw="1"
      init: ArrayExpression[16,18]
```

## prints {"mode":"beautify"}: code

```
const [a = 1] = [];
```

## prints {"mode":"minify"}: code

```
const[a=1]=[];
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    a [7,8] <- 7#1 7#1
```
