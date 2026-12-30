## tokenizes: tokens

```
switch[0,6] ([7,8] num[8,9] )[9,10] {[11,12] case[13,17] num[18,19] :[19,20] case[21,25] num[26,27] :[27,28] {[29,30] break[31,36] ;[36,37] }[38,39] case[40,44] num[45,46] :[46,47] default[48,55] :[55,56] name[57,58] ([58,59] )[59,60] ;[60,61] }[62,63] switch[64,70] ([71,72] num[72,73] )[73,74] {[75,76] case[77,81] num[82,83] :[83,84] name[85,86] ([86,87] )[87,88] ;[88,89] {[90,91] break[92,97] ;[97,98] }[99,100] default[101,108] :[108,109] name[110,111] ([111,112] )[112,113] ;[113,114] }[115,116] end=117
```

## parses: tree

```
Program[0,117] sourceType="module"
  body[0]: SwitchStatement[0,63]
    discriminant: Literal[8,9] value=1 raw="1"
    cases[0]: SwitchCase[13,20]
      test: Literal[18,19] value=1 raw="1"
    cases[1]: SwitchCase[21,39]
      test: Literal[26,27] value=2 raw="2"
      consequent: BlockStatement[29,39]
        body: BreakStatement[31,37]
    cases[2]: SwitchCase[40,47]
      test: Literal[45,46] value=3 raw="3"
    cases[3]: SwitchCase[48,61]
      consequent: ExpressionStatement[57,61]
        expression: CallExpression[57,60]
          callee: Identifier[57,58] name="b"
  body[1]: SwitchStatement[64,116]
    discriminant: Literal[72,73] value=1 raw="1"
    cases[0]: SwitchCase[77,100]
      test: Literal[82,83] value=1 raw="1"
      consequent[0]: ExpressionStatement[85,89]
        expression: CallExpression[85,88]
          callee: Identifier[85,86] name="x"
      consequent[1]: BlockStatement[90,100]
        body: BreakStatement[92,98]
    cases[1]: SwitchCase[101,114]
      consequent: ExpressionStatement[110,114]
        expression: CallExpression[110,113]
          callee: Identifier[110,111] name="b"
```

## prints {"mode":"beautify"}: code

```
switch (1) {
  case 1:
  case 2: {
    break;
  }
  case 3:
  default:
    b();
}
switch (1) {
  case 1:
    x();
    {
      break;
    }
  default:
    b();
}
```

## prints {"mode":"minify"}: code

```
switch(1){case 1:case 2:{break}case 3:default:b()}switch(1){case 1:x();{break}default:b()}
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false}: code

```
x();
```

## prints {"mode":"copy"}: code

```
switch (1) { case 1: case 2: { break; } case 3: default: b(); }
switch (1) { case 1: x(); { break; } default: b(); }

```
