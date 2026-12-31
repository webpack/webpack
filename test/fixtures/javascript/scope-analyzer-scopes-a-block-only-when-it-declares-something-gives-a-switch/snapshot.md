## tokenizes: tokens

```
switch[0,6] ([7,8] name[8,9] )[9,10] {[11,12] case[13,17] num[18,19] :[19,20] name[21,24] name[25,26] ;[26,27] name[28,29] ;[29,30] }[31,32] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: SwitchStatement[0,32]
    discriminant: Identifier[8,9] name="x"
    cases: SwitchCase[13,30]
      test: Literal[18,19] value=1 raw="1"
      consequent[0]: VariableDeclaration[21,27] kind="let"
        declarations: VariableDeclarator[25,26]
          id: Identifier[25,26] name="a"
      consequent[1]: ExpressionStatement[28,30]
        expression: Identifier[28,29] name="a"
```

## prints {"mode":"beautify"}: code

```
switch (x) {
  case 1:
    let a;
    a;
}
```

## prints {"mode":"minify"}: code

```
switch(x){case 1:let a;a}
```

## prints {"mode":"copy"}: code

```
switch (x) { case 1: let a; a; }
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    #2 switch SwitchStatement@0
      a [25,26] <- 28#2
free: x 8#1
```
