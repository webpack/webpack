## tokenizes: tokens

```
var[0,3] name[4,5] ;[5,6] var[7,10] name[11,12] ;[12,13] name[14,15] ;[15,16] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body[0]: VariableDeclaration[0,6] kind="var"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
  body[1]: VariableDeclaration[7,13] kind="var"
    declarations: VariableDeclarator[11,12]
      id: Identifier[11,12] name="a"
  body[2]: ExpressionStatement[14,16]
    expression: Identifier[14,15] name="a"
```

## prints {"mode":"beautify"}: code

```
var a;
var a;
a;
```

## prints {"mode":"minify"}: code

```
var a;var a;a;
```

## prints {"mode":"copy"}: code

```
var a; var a; a;
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    a [4,5] [11,12] <- 14#1
```
