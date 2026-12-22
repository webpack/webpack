## tokenizes: tokens

```
name[0,3] name[4,5] ;[5,6] for[7,10] ([11,12] {[12,13] name[13,14] }[14,15] in[16,18] [[19,20] ][20,21] )[21,22] ;[22,23] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body[0]: VariableDeclaration[0,6] kind="let"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
  body[1]: ForInStatement[7,23]
    left: ObjectPattern[12,15]
      properties: Property[13,14] shorthand kind="init"
        key: Identifier[13,14] name="a"
        value: Identifier[13,14] name="a"
    right: ArrayExpression[19,21]
    body: EmptyStatement[22,23]
```

## prints {"mode":"beautify"}: code

```
let a;
for ({ a } in []) ;
```

## prints {"mode":"minify"}: code

```
let a;for({a}in[]);
```

## prints {"mode":"copy"}: code

```
let a; for ({a} in []);
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    a [4,5] <- 13#1
shorthands: 13
```
