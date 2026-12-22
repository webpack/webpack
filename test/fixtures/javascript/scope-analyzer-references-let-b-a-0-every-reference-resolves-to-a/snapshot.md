## tokenizes: tokens

```
name[0,3] {[4,5] name[5,6] :[6,7] name[8,9] =[10,11] num[12,13] }[13,14] =[15,16] {[17,18] }[18,19] ;[19,20] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: VariableDeclaration[0,20] kind="let"
    declarations: VariableDeclarator[4,19]
      id: ObjectPattern[4,14]
        properties: Property[5,13] kind="init"
          key: Identifier[5,6] name="b"
          value: AssignmentPattern[8,13]
            left: Identifier[8,9] name="a"
            right: Literal[12,13] value=0 raw="0"
      init: ObjectExpression[17,19]
```

## prints {"mode":"beautify"}: code

```
let { b: a = 0 } = {};
```

## prints {"mode":"minify"}: code

```
let{b:a=0}={};
```

## prints {"mode":"copy"}: code

```
let {b: a = 0} = {};
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    a [8,9] <- 8#1 8#1
```
