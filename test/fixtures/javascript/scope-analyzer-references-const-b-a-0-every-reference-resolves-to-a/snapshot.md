## tokenizes: tokens

```
const[0,5] {[6,7] name[7,8] :[8,9] name[10,11] =[12,13] num[14,15] }[15,16] =[17,18] {[19,20] }[20,21] ;[21,22] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: VariableDeclaration[0,22] kind="const"
    declarations: VariableDeclarator[6,21]
      id: ObjectPattern[6,16]
        properties: Property[7,15] kind="init"
          key: Identifier[7,8] name="b"
          value: AssignmentPattern[10,15]
            left: Identifier[10,11] name="a"
            right: Literal[14,15] value=0 raw="0"
      init: ObjectExpression[19,21]
```

## prints {"mode":"beautify"}: code

```
const { b: a = 0 } = {};
```

## prints {"mode":"minify"}: code

```
const{b:a=0}={};
```

## prints {"mode":"copy"}: code

```
const {b: a = 0} = {};
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    a [10,11] <- 10#1 10#1
```
