## tokenizes: tokens

```
name[0,3] {[4,5] name[5,6] :[6,7] name[8,9] }[9,10] =[11,12] {[13,14] }[14,15] ;[15,16] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: VariableDeclaration[0,16] kind="let"
    declarations: VariableDeclarator[4,15]
      id: ObjectPattern[4,10]
        properties: Property[5,9] kind="init"
          key: Identifier[5,6] name="b"
          value: Identifier[8,9] name="a"
      init: ObjectExpression[13,15]
```

## prints {"mode":"beautify"}: code

```
let { b: a } = {};
```

## prints {"mode":"minify"}: code

```
let{b:a}={};
```

## prints {"mode":"copy"}: code

```
let {b: a} = {};
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    a [8,9] <- 8#1
```
