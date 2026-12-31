## tokenizes: tokens

```
switch[0,6] ([6,7] name[7,8] )[8,9] {[9,10] default[10,17] :[17,18] name[18,19] ([19,20] )[20,21] ;[21,22] case[22,26] num[27,28] :[28,29] break[29,34] }[34,35] switch[35,41] ([41,42] name[42,43] )[43,44] {[44,45] case[45,49] num[50,51] :[51,52] break[52,57] ;[57,58] default[58,65] :[65,66] name[66,67] ([67,68] )[68,69] ;[69,70] case[70,74] num[75,76] :[76,77] }[77,78] switch[78,84] ([84,85] name[85,86] )[86,87] {[87,88] default[88,95] :[95,96] name[96,97] ([97,98] )[98,99] ;[99,100] break[100,105] ;[105,106] case[106,110] num[111,112] :[112,113] }[113,114] end=114
```

## parses: tree

```
Program[0,114] sourceType="module"
  body[0]: SwitchStatement[0,35]
    discriminant: Identifier[7,8] name="a"
    cases[0]: SwitchCase[10,22]
      consequent: ExpressionStatement[18,22]
        expression: CallExpression[18,21]
          callee: Identifier[18,19] name="b"
    cases[1]: SwitchCase[22,34]
      test: Literal[27,28] value=0 raw="0"
      consequent: BreakStatement[29,34]
  body[1]: SwitchStatement[35,78]
    discriminant: Identifier[42,43] name="a"
    cases[0]: SwitchCase[45,58]
      test: Literal[50,51] value=0 raw="0"
      consequent: BreakStatement[52,58]
    cases[1]: SwitchCase[58,70]
      consequent: ExpressionStatement[66,70]
        expression: CallExpression[66,69]
          callee: Identifier[66,67] name="b"
    cases[2]: SwitchCase[70,77]
      test: Literal[75,76] value=1 raw="1"
  body[2]: SwitchStatement[78,114]
    discriminant: Identifier[85,86] name="a"
    cases[0]: SwitchCase[88,106]
      consequent[0]: ExpressionStatement[96,100]
        expression: CallExpression[96,99]
          callee: Identifier[96,97] name="b"
      consequent[1]: BreakStatement[100,106]
    cases[1]: SwitchCase[106,113]
      test: Literal[111,112] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
switch (a) {
  default:
    b();
  case 0:
    break;
}
switch (a) {
  case 0:
    break;
  default:
    b();
  case 1:
}
switch (a) {
  default:
    b();
    break;
  case 1:
}
```

## prints {"mode":"minify"}: code

```
switch(a){default:b();case 0:break}switch(a){case 0:break;default:b();case 1:}switch(a){default:b();break;case 1:}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
a!==0&&b();switch(a){case 0:break;default:b();case 1:}a===1||b();
```

## prints {"mode":"copy"}: code

```
switch(a){default:b();case 0:break}switch(a){case 0:break;default:b();case 1:}switch(a){default:b();break;case 1:}
```
