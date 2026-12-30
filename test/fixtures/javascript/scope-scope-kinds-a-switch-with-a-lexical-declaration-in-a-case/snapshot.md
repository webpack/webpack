## tokenizes: tokens

```
switch[0,6] ([7,8] name[8,9] )[9,10] {[11,12] case[13,17] name[18,19] :[19,20] name[21,24] name[25,26] =[27,28] num[29,30] ;[30,31] name[32,33] ;[33,34] break[35,40] ;[40,41] default[42,49] :[49,50] name[51,52] ;[52,53] }[54,55] end=55
```

## parses: tree

```
Program[0,55] sourceType="module"
  body: SwitchStatement[0,55]
    discriminant: Identifier[8,9] name="a"
    cases[0]: SwitchCase[13,41]
      test: Identifier[18,19] name="b"
      consequent[0]: VariableDeclaration[21,31] kind="let"
        declarations: VariableDeclarator[25,30]
          id: Identifier[25,26] name="c"
          init: Literal[29,30] value=1 raw="1"
      consequent[1]: ExpressionStatement[32,34]
        expression: Identifier[32,33] name="c"
      consequent[2]: BreakStatement[35,41]
    cases[1]: SwitchCase[42,53]
      consequent: ExpressionStatement[51,53]
        expression: Identifier[51,52] name="d"
```

## prints {"mode":"beautify"}: code

```
switch (a) {
  case b:
    let c = 1;
    c;
    break;
  default:
    d;
}
```

## prints {"mode":"minify"}: code

```
switch(a){case b:let c=1;c;break;default:d}
```

## prints {"mode":"copy"}: code

```
switch (a) { case b: let c = 1; c; break; default: d; }
```
