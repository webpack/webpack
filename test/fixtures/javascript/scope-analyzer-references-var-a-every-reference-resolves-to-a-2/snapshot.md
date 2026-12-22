## tokenizes: tokens

```
var[0,3] {[4,5] name[5,6] }[6,7] =[8,9] {[10,11] }[11,12] ;[12,13] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: ObjectPattern[4,7]
        properties: Property[5,6] shorthand kind="init"
          key: Identifier[5,6] name="a"
          value: Identifier[5,6] name="a"
      init: ObjectExpression[10,12]
```

## prints {"mode":"beautify"}: code

```
var { a } = {};
```

## prints {"mode":"minify"}: code

```
var{a}={};
```

## prints {"mode":"copy"}: code

```
var {a} = {};
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    a [5,6] <- 5#1
shorthands: 5
```
