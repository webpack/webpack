## tokenizes: tokens

```
name[0,3] {[4,5] name[5,6] }[6,7] =[8,9] {[10,11] name[11,12] :[12,13] num[14,15] }[15,16] ;[16,17] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: VariableDeclaration[0,17] kind="let"
    declarations: VariableDeclarator[4,16]
      id: ObjectPattern[4,7]
        properties: Property[5,6] shorthand kind="init"
          key: Identifier[5,6] name="a"
          value: Identifier[5,6] name="a"
      init: ObjectExpression[10,16]
        properties: Property[11,15] kind="init"
          key: Identifier[11,12] name="a"
          value: Literal[14,15] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
let { a } = { a: 1 };
```

## prints {"mode":"minify"}: code

```
let{a}={a:1};
```

## prints {"mode":"copy"}: code

```
let {a} = {a: 1};
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    a [5,6] <- 5#1
shorthands: 5
```
