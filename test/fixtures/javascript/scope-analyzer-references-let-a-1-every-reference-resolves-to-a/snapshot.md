## tokenizes: tokens

```
name[0,3] [[4,5] name[5,6] =[7,8] num[9,10] ][10,11] =[12,13] [[14,15] ][15,16] ;[16,17] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: VariableDeclaration[0,17] kind="let"
    declarations: VariableDeclarator[4,16]
      id: ArrayPattern[4,11]
        elements: AssignmentPattern[5,10]
          left: Identifier[5,6] name="a"
          right: Literal[9,10] value=1 raw="1"
      init: ArrayExpression[14,16]
```

## prints {"mode":"beautify"}: code

```
let [a = 1] = [];
```

## prints {"mode":"minify"}: code

```
let[a=1]=[];
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    a [5,6] <- 5#1 5#1
```
