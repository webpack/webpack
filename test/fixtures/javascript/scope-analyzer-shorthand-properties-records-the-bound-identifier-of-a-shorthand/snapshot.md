## tokenizes: tokens

```
const[0,5] {[6,7] name[8,9] =[10,11] num[12,13] }[14,15] =[16,17] name[18,19] ;[19,20] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: VariableDeclaration[0,20] kind="const"
    declarations: VariableDeclarator[6,19]
      id: ObjectPattern[6,15]
        properties: Property[8,13] shorthand kind="init"
          key: Identifier[8,9] name="a"
          value: AssignmentPattern[8,13]
            left: Identifier[8,9] name="a"
            right: Literal[12,13] value=1 raw="1"
      init: Identifier[18,19] name="x"
```

## prints {"mode":"beautify"}: code

```
const { a = 1 } = x;
```

## prints {"mode":"minify"}: code

```
const{a=1}=x;
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    a [8,9] <- 8#1 8#1
free: x 18#1
shorthands: 8
```
