## tokenizes: tokens

```
name[0,3] name[4,5] ;[5,6] name[7,10] name[11,12] =[13,14] name[15,16] ;[16,17] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body[0]: VariableDeclaration[0,6] kind="let"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
  body[1]: VariableDeclaration[7,17] kind="let"
    declarations: VariableDeclarator[11,16]
      id: Identifier[11,12] name="b"
      init: Identifier[15,16] name="a"
```

## prints {"mode":"beautify"}: code

```
let a;
let b = a;
```

## prints {"mode":"minify"}: code

```
let a;let b=a;
```

## prints {"mode":"copy"}: code

```
let a; let b = a;
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    a [4,5] <- 15#1
    b [11,12] <- 11#1
```
