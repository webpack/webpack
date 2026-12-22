## tokenizes: tokens

```
name[0,3] name[4,5] ;[5,6] name[7,10] [[11,12] name[12,13] ][13,14] =[15,16] name[17,18] ;[18,19] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body[0]: VariableDeclaration[0,6] kind="let"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
  body[1]: VariableDeclaration[7,19] kind="let"
    declarations: VariableDeclarator[11,18]
      id: ArrayPattern[11,14]
        elements: Identifier[12,13] name="b"
      init: Identifier[17,18] name="a"
```

## prints {"mode":"beautify"}: code

```
let a;
let [b] = a;
```

## prints {"mode":"minify"}: code

```
let a;let[b]=a;
```

## prints {"mode":"copy"}: code

```
let a; let [b] = a;
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    a [4,5] <- 17#1
    b [12,13] <- 12#1
```
