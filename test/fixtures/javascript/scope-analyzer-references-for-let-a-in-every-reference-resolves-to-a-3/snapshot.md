## tokenizes: tokens

```
for[0,3] ([4,5] name[5,8] {[9,10] name[10,11] }[11,12] in[13,15] [[16,17] ][17,18] )[18,19] ;[19,20] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: ForInStatement[0,20]
    left: VariableDeclaration[5,12] kind="let"
      declarations: VariableDeclarator[9,12]
        id: ObjectPattern[9,12]
          properties: Property[10,11] shorthand kind="init"
            key: Identifier[10,11] name="a"
            value: Identifier[10,11] name="a"
    right: ArrayExpression[16,18]
    body: EmptyStatement[19,20]
```

## prints {"mode":"beautify"}: code

```
for (let { a } in []) ;
```

## prints {"mode":"minify"}: code

```
for(let{a}in[]);
```

## prints {"mode":"copy"}: code

```
for (let {a} in []);
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    #2 for ForInStatement@0
      a [10,11] <- 10#2
shorthands: 10
```
