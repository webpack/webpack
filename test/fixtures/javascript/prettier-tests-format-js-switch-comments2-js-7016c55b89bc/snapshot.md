## tokenizes: tokens

```
switch[0,6] ([6,7] num[7,8] )[8,9] {[9,10] default[10,17] :[17,18] comment[19,30|21,30|19,21]// }[31,32] switch[34,40] ([40,41] num[41,42] )[42,43] {[43,44] default[44,51] :[51,52] comment[53,64|55,64|53,55]// comment[65,76|67,76|65,67]// }[77,78] switch[80,86] ([86,87] num[87,88] )[88,89] {[89,90] default[90,97] :[97,98] comment[99,110|101,110|99,101]// break[111,116] ;[116,117] comment[117,129|119,129|117,119]// }[130,131] switch[133,139] ([139,140] num[140,141] )[141,142] {[142,143] default[143,150] :[150,151] comment[152,163|154,163|152,154]// comment[164,176|166,176|164,166]// break[177,182] ;[182,183] comment[183,195|185,195|183,185]// }[196,197] switch[199,205] ([205,206] num[206,207] )[207,208] {[208,209] default[209,216] :[216,217] comment[218,229|220,229|218,220]// comment[230,242|232,242|230,232]// name[243,246] ([246,247] )[247,248] ;[248,249] name[249,252] ([252,253] )[253,254] ;[254,255] comment[255,266|257,266|255,257]// break[267,272] ;[272,273] comment[273,285|275,285|273,275]// }[286,287] end=288
```

## parses: tree

```
Program[0,288] sourceType="module"
  body[0]: SwitchStatement[0,32]
    discriminant: Literal[7,8] value=1 raw="1"
    cases: SwitchCase[10,18]
  body[1]: SwitchStatement[34,78]
    discriminant: Literal[41,42] value=2 raw="2"
    cases: SwitchCase[44,52]
  body[2]: SwitchStatement[80,131]
    discriminant: Literal[87,88] value=3 raw="3"
    cases: SwitchCase[90,117]
      consequent: BreakStatement[111,117]
  body[3]: SwitchStatement[133,197]
    discriminant: Literal[140,141] value=4 raw="4"
    cases: SwitchCase[143,183]
      consequent: BreakStatement[177,183]
  body[4]: SwitchStatement[199,287]
    discriminant: Literal[206,207] value=5 raw="5"
    cases: SwitchCase[209,273]
      consequent[0]: ExpressionStatement[243,249]
        expression: CallExpression[243,248]
          callee: Identifier[243,246] name="foo"
      consequent[1]: ExpressionStatement[249,255]
        expression: CallExpression[249,254]
          callee: Identifier[249,252] name="bar"
      consequent[2]: BreakStatement[267,273]
```

## prints {"mode":"beautify"}: code

```
switch (1) {
  default:
}

switch (2) {
  default:
}

switch (3) {
  default:
    break;
}

switch (4) {
  default:
    break;
}

switch (5) {
  default:
    foo();
    bar();
    break;
}
```

## prints {"mode":"minify"}: code

```
switch(1){default:}switch(2){default:}switch(3){default:break}switch(4){default:break}switch(5){default:foo();bar();break}
```

## prints {"mode":"copy"}: code

```
switch(1){default: // comment1
}

switch(2){default: // comment2
//comment2a
}

switch(3){default: // comment3
break;// comment3a
}

switch(4){default: // comment4
// comment4a
break;// comment4b
}

switch(5){default: // comment5
// comment5a
foo();bar();//comment5b
break;// comment5c
}

```
