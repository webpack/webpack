## tokenizes: tokens

```
switch[0,6] ([6,7] name[7,10] )[10,11] {[11,12] case[12,16] string[16,21|17,20]="bar" :[21,22] name[22,25] ([25,26] )[26,27] ;[27,28] break[28,33] ;[33,34] case[34,38] string[38,43|39,42]="moo" :[43,44] case[44,48] name[49,52] :[52,53] case[53,57] string[57,62|58,61]="baz" :[62,63] break[63,68] }[68,69] switch[69,75] ([75,76] name[76,77] )[77,78] {[78,79] case[79,83] num[84,85] :[85,86] name[86,87] ([87,88] )[88,89] ;[89,90] break[90,95] ;[95,96] case[96,100] num[101,102] :[102,103] name[103,104] ([104,105] )[105,106] ;[106,107] break[107,112] ;[112,113] case[113,117] num[118,119] :[119,120] }[120,121] switch[121,127] ([127,128] name[128,129] )[129,130] {[130,131] case[131,135] num[136,137] :[137,138] name[138,139] ([139,140] )[140,141] ;[141,142] break[142,147] ;[147,148] default[148,155] :[155,156] break[156,161] ;[161,162] case[162,166] name[167,168] ([168,169] )[169,170] :[170,171] }[171,172] switch[172,178] ([178,179] name[179,180] )[180,181] {[181,182] case[182,186] num[187,188] :[188,189] name[189,190] ([190,191] )[191,192] ;[192,193] break[193,198] ;[198,199] comment[199,207|201,205|199,201]/* case[207,211] name[212,213] ([213,214] )[214,215] :[215,216] }[216,217] end=217
```

## parses: tree

```
Program[0,217] sourceType="module"
  body[0]: SwitchStatement[0,69]
    discriminant: Identifier[7,10] name="foo"
    cases[0]: SwitchCase[12,34]
      test: Literal[16,21] value="bar" raw="\"bar\""
      consequent[0]: ExpressionStatement[22,28]
        expression: CallExpression[22,27]
          callee: Identifier[22,25] name="bar"
      consequent[1]: BreakStatement[28,34]
    cases[1]: SwitchCase[34,44]
      test: Literal[38,43] value="moo" raw="\"moo\""
    cases[2]: SwitchCase[44,53]
      test: Identifier[49,52] name="moo"
    cases[3]: SwitchCase[53,68]
      test: Literal[57,62] value="baz" raw="\"baz\""
      consequent: BreakStatement[63,68]
  body[1]: SwitchStatement[69,121]
    discriminant: Identifier[76,77] name="a"
    cases[0]: SwitchCase[79,96]
      test: Literal[84,85] value=1 raw="1"
      consequent[0]: ExpressionStatement[86,90]
        expression: CallExpression[86,89]
          callee: Identifier[86,87] name="b"
      consequent[1]: BreakStatement[90,96]
    cases[1]: SwitchCase[96,113]
      test: Literal[101,102] value=2 raw="2"
      consequent[0]: ExpressionStatement[103,107]
        expression: CallExpression[103,106]
          callee: Identifier[103,104] name="c"
      consequent[1]: BreakStatement[107,113]
    cases[2]: SwitchCase[113,120]
      test: Literal[118,119] value=3 raw="3"
  body[2]: SwitchStatement[121,172]
    discriminant: Identifier[128,129] name="a"
    cases[0]: SwitchCase[131,148]
      test: Literal[136,137] value=1 raw="1"
      consequent[0]: ExpressionStatement[138,142]
        expression: CallExpression[138,141]
          callee: Identifier[138,139] name="b"
      consequent[1]: BreakStatement[142,148]
    cases[1]: SwitchCase[148,162]
      consequent: BreakStatement[156,162]
    cases[2]: SwitchCase[162,171]
      test: CallExpression[167,170]
        callee: Identifier[167,168] name="g"
  body[3]: SwitchStatement[172,217]
    discriminant: Identifier[179,180] name="a"
    cases[0]: SwitchCase[182,199]
      test: Literal[187,188] value=1 raw="1"
      consequent[0]: ExpressionStatement[189,193]
        expression: CallExpression[189,192]
          callee: Identifier[189,190] name="b"
      consequent[1]: BreakStatement[193,199]
    cases[1]: SwitchCase[207,216]
      test: CallExpression[212,215]
        callee: Identifier[212,213] name="g"
```

## prints {"mode":"beautify"}: code

```
switch (foo) {
  case "bar":
    bar();
    break;
  case "moo":
  case moo:
  case "baz":
    break;
}
switch (a) {
  case 1:
    b();
    break;
  case 2:
    c();
    break;
  case 3:
}
switch (a) {
  case 1:
    b();
    break;
  default:
    break;
  case g():
}
switch (a) {
  case 1:
    b();
    break;
  case g():
}
```

## prints {"mode":"minify"}: code

```
switch(foo){case"bar":bar();break;case"moo":case moo:case"baz":break}switch(a){case 1:b();break;case 2:c();break;case 3:}switch(a){case 1:b();break;default:break;case g():}switch(a){case 1:b();break;case g():}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
switch(foo){case"bar":bar();case"moo":case moo:}switch(a){case 1:b();break;case 2:c()}switch(a){case 1:b();default:case g():}switch(a){case 1:b();break;/*! c */case g():}
```

## prints {"mode":"copy"}: code

```
switch(foo){case"bar":bar();break;case"moo":case moo:case"baz":break}switch(a){case 1:b();break;case 2:c();break;case 3:}switch(a){case 1:b();break;default:break;case g():}switch(a){case 1:b();break;/*! c */case g():}
```
