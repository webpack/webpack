## tokenizes: tokens

```
const[0,5] {[6,7] name[7,8] :[8,9] name[10,11] }[11,12] =[13,14] {[15,16] }[16,17] ;[17,18] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: VariableDeclaration[0,18] kind="const"
    declarations: VariableDeclarator[6,17]
      id: ObjectPattern[6,12]
        properties: Property[7,11] kind="init"
          key: Identifier[7,8] name="b"
          value: Identifier[10,11] name="a"
      init: ObjectExpression[15,17]
```

## prints {"mode":"beautify"}: code

```
const { b: a } = {};
```

## prints {"mode":"minify"}: code

```
const{b:a}={};
```

## prints {"mode":"copy"}: code

```
const {b: a} = {};
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    a [10,11] <- 10#1
```
