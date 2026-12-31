## tokenizes: tokens

```
switch[0,6] ([7,8] name[8,9] )[9,10] {[11,12] case[13,17] num[18,19] :[19,20] name[21,22] ;[22,23] break[24,29] ;[29,30] default[31,38] :[38,39] name[40,41] ;[41,42] case[43,47] num[48,49] :[49,50] }[51,52] end=52
```

## parses: tree

```
Program[0,52] sourceType="module"
  body: SwitchStatement[0,52]
    discriminant: Identifier[8,9] name="a"
    cases[0]: SwitchCase[13,30]
      test: Literal[18,19] value=1 raw="1"
      consequent[0]: ExpressionStatement[21,23]
        expression: Identifier[21,22] name="b"
      consequent[1]: BreakStatement[24,30]
    cases[1]: SwitchCase[31,42]
      consequent: ExpressionStatement[40,42]
        expression: Identifier[40,41] name="c"
    cases[2]: SwitchCase[43,50]
      test: Literal[48,49] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
switch (a) {
  case 1:
    b;
    break;
  default:
    c;
  case 2:
}
```

## prints {"mode":"minify"}: code

```
switch(a){case 1:b;break;default:c;case 2:}
```

## prints {"mode":"copy"}: code

```
switch (a) { case 1: b; break; default: c; case 2: }
```
