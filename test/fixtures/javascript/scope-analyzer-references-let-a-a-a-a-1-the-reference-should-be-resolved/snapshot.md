## tokenizes: tokens

```
name[0,3] {[4,5] name[5,6] :[6,7] {[8,9] name[9,10] }[10,11] }[11,12] =[13,14] {[15,16] name[16,17] :[17,18] {[19,20] name[20,21] :[21,22] num[23,24] }[24,25] }[25,26] ;[26,27] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: VariableDeclaration[0,27] kind="let"
    declarations: VariableDeclarator[4,26]
      id: ObjectPattern[4,12]
        properties: Property[5,11] kind="init"
          key: Identifier[5,6] name="a"
          value: ObjectPattern[8,11]
            properties: Property[9,10] shorthand kind="init"
              key: Identifier[9,10] name="a"
              value: Identifier[9,10] name="a"
      init: ObjectExpression[15,26]
        properties: Property[16,25] kind="init"
          key: Identifier[16,17] name="a"
          value: ObjectExpression[19,25]
            properties: Property[20,24] kind="init"
              key: Identifier[20,21] name="a"
              value: Literal[23,24] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
let { a: { a } } = { a: { a: 1 } };
```

## prints {"mode":"minify"}: code

```
let{a:{a}}={a:{a:1}};
```

## prints {"mode":"copy"}: code

```
let {a: {a}} = {a: {a: 1}};
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    a [9,10] <- 9#1
shorthands: 9
```
