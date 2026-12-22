## tokenizes: tokens

```
name[0,3] name[4,5] ;[5,6] name[7,10] [[11,12] name[12,13] =[14,15] name[16,17] ][17,18] =[19,20] [[21,22] ][22,23] ;[23,24] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body[0]: VariableDeclaration[0,6] kind="let"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
  body[1]: VariableDeclaration[7,24] kind="let"
    declarations: VariableDeclarator[11,23]
      id: ArrayPattern[11,18]
        elements: AssignmentPattern[12,17]
          left: Identifier[12,13] name="b"
          right: Identifier[16,17] name="a"
      init: ArrayExpression[21,23]
```

## prints {"mode":"beautify"}: code

```
let a;
let [b = a] = [];
```

## prints {"mode":"minify"}: code

```
let a;let[b=a]=[];
```

## prints {"mode":"copy"}: code

```
let a; let [b = a] = [];
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    a [4,5] <- 16#1
    b [12,13] <- 12#1 12#1
```
