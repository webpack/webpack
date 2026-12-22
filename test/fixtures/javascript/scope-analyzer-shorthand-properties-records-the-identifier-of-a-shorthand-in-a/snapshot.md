## tokenizes: tokens

```
const[0,5] {[6,7] name[8,9] ,[9,10] name[11,12] :[12,13] name[14,15] }[16,17] =[18,19] name[20,21] ;[21,22] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: VariableDeclaration[0,22] kind="const"
    declarations: VariableDeclarator[6,21]
      id: ObjectPattern[6,17]
        properties[0]: Property[8,9] shorthand kind="init"
          key: Identifier[8,9] name="a"
          value: Identifier[8,9] name="a"
        properties[1]: Property[11,15] kind="init"
          key: Identifier[11,12] name="b"
          value: Identifier[14,15] name="c"
      init: Identifier[20,21] name="x"
```

## prints {"mode":"beautify"}: code

```
const { a, b: c } = x;
```

## prints {"mode":"minify"}: code

```
const{a,b:c}=x;
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    a [8,9] <- 8#1
    c [14,15] <- 14#1
free: x 20#1
shorthands: 8
```
