## tokenizes: tokens

```
name[0,3] name[4,5] ;[5,6] for[7,10] ([11,12] {[12,13] name[13,14] =[15,16] num[17,18] }[18,19] in[20,22] [[23,24] ][24,25] )[25,26] ;[26,27] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body[0]: VariableDeclaration[0,6] kind="let"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
  body[1]: ForInStatement[7,27]
    left: ObjectPattern[12,19]
      properties: Property[13,18] shorthand kind="init"
        key: Identifier[13,14] name="a"
        value: AssignmentPattern[13,18]
          left: Identifier[13,14] name="a"
          right: Literal[17,18] value=0 raw="0"
    right: ArrayExpression[23,25]
    body: EmptyStatement[26,27]
```

## prints {"mode":"beautify"}: code

```
let a;
for ({ a = 0 } in []) ;
```

## prints {"mode":"minify"}: code

```
let a;for({a=0}in[]);
```

## prints {"mode":"copy"}: code

```
let a; for ({a = 0} in []);
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    a [4,5] <- 13#1 13#1
shorthands: 13
```
