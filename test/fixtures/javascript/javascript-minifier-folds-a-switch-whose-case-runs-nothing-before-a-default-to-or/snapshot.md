## tokenizes: tokens

```
switch[0,6] ([7,8] name[8,9] )[9,10] {[11,12] case[13,17] num[18,19] :[19,20] break[21,26] ;[26,27] default[28,35] :[35,36] name[37,38] ([38,39] )[39,40] ;[40,41] }[42,43] switch[44,50] ([51,52] name[52,53] )[53,54] {[55,56] case[57,61] string[62,65|63,64]="a" :[65,66] break[67,72] ;[72,73] name[74,77] ([77,78] )[78,79] ;[79,80] default[81,88] :[88,89] name[90,91] ([91,92] )[92,93] ;[93,94] }[95,96] switch[97,103] ([104,105] name[105,106] )[106,107] {[108,109] case[110,114] num[115,116] :[116,117] break[118,123] ;[123,124] default[125,132] :[132,133] name[134,135] =[136,137] name[138,139] ([139,140] )[140,141] ;[141,142] }[143,144] switch[145,151] ([152,153] name[153,154] )[154,155] {[156,157] case[158,162] num[163,164] :[164,165] break[166,171] ;[171,172] default[173,180] :[180,181] name[182,183] ([183,184] )[184,185] ,[185,186] name[187,188] ([188,189] )[189,190] ;[190,191] }[192,193] switch[194,200] ([201,202] {[202,203] }[203,204] .[204,205] name[205,206] )[206,207] {[208,209] case[210,214] num[215,216] :[216,217] break[218,223] ;[223,224] default[225,232] :[232,233] name[234,235] ([235,236] )[236,237] ;[237,238] }[239,240] switch[241,247] ([248,249] name[249,250] )[250,251] {[252,253] case[254,258] num[259,260] :[260,261] name[262,265] name[266,267] =[268,269] name[270,271] ([271,272] )[272,273] ;[273,274] break[275,280] ;[280,281] default[282,289] :[289,290] name[291,292] =[293,294] name[295,296] ([296,297] )[297,298] ;[298,299] }[300,301] end=302
```

## parses: tree

```
Program[0,302] sourceType="module"
  body[0]: SwitchStatement[0,43]
    discriminant: Identifier[8,9] name="x"
    cases[0]: SwitchCase[13,27]
      test: Literal[18,19] value=1 raw="1"
      consequent: BreakStatement[21,27]
    cases[1]: SwitchCase[28,41]
      consequent: ExpressionStatement[37,41]
        expression: CallExpression[37,40]
          callee: Identifier[37,38] name="b"
  body[1]: SwitchStatement[44,96]
    discriminant: Identifier[52,53] name="x"
    cases[0]: SwitchCase[57,80]
      test: Literal[62,65] value="a" raw="\"a\""
      consequent[0]: BreakStatement[67,73]
      consequent[1]: ExpressionStatement[74,80]
        expression: CallExpression[74,79]
          callee: Identifier[74,77] name="bar"
    cases[1]: SwitchCase[81,94]
      consequent: ExpressionStatement[90,94]
        expression: CallExpression[90,93]
          callee: Identifier[90,91] name="b"
  body[2]: SwitchStatement[97,144]
    discriminant: Identifier[105,106] name="x"
    cases[0]: SwitchCase[110,124]
      test: Literal[115,116] value=1 raw="1"
      consequent: BreakStatement[118,124]
    cases[1]: SwitchCase[125,142]
      consequent: ExpressionStatement[134,142]
        expression: AssignmentExpression[134,141] operator="="
          left: Identifier[134,135] name="y"
          right: CallExpression[138,141]
            callee: Identifier[138,139] name="b"
  body[3]: SwitchStatement[145,193]
    discriminant: Identifier[153,154] name="x"
    cases[0]: SwitchCase[158,172]
      test: Literal[163,164] value=1 raw="1"
      consequent: BreakStatement[166,172]
    cases[1]: SwitchCase[173,191]
      consequent: ExpressionStatement[182,191]
        expression: SequenceExpression[182,190]
          expressions[0]: CallExpression[182,185]
            callee: Identifier[182,183] name="b"
          expressions[1]: CallExpression[187,190]
            callee: Identifier[187,188] name="c"
  body[4]: SwitchStatement[194,240]
    discriminant: MemberExpression[202,206]
      object: ObjectExpression[202,204]
      property: Identifier[205,206] name="a"
    cases[0]: SwitchCase[210,224]
      test: Literal[215,216] value=1 raw="1"
      consequent: BreakStatement[218,224]
    cases[1]: SwitchCase[225,238]
      consequent: ExpressionStatement[234,238]
        expression: CallExpression[234,237]
          callee: Identifier[234,235] name="b"
  body[5]: SwitchStatement[241,301]
    discriminant: Identifier[249,250] name="x"
    cases[0]: SwitchCase[254,281]
      test: Literal[259,260] value=1 raw="1"
      consequent[0]: VariableDeclaration[262,274] kind="let"
        declarations: VariableDeclarator[266,273]
          id: Identifier[266,267] name="y"
          init: CallExpression[270,273]
            callee: Identifier[270,271] name="a"
      consequent[1]: BreakStatement[275,281]
    cases[1]: SwitchCase[282,299]
      consequent: ExpressionStatement[291,299]
        expression: AssignmentExpression[291,298] operator="="
          left: Identifier[291,292] name="y"
          right: CallExpression[295,298]
            callee: Identifier[295,296] name="b"
```

## prints {"mode":"beautify"}: code

```
switch (x) {
  case 1:
    break;
  default:
    b();
}
switch (x) {
  case "a":
    break;
    bar();
  default:
    b();
}
switch (x) {
  case 1:
    break;
  default:
    y = b();
}
switch (x) {
  case 1:
    break;
  default:
    b(), c();
}
switch ({}.a) {
  case 1:
    break;
  default:
    b();
}
switch (x) {
  case 1:
    let y = a();
    break;
  default:
    y = b();
}
```

## prints {"mode":"minify"}: code

```
switch(x){case 1:break;default:b()}switch(x){case"a":break;bar();default:b()}switch(x){case 1:break;default:y=b()}switch(x){case 1:break;default:b(),c()}switch({}.a){case 1:break;default:b()}switch(x){case 1:let y=a();break;default:y=b()}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
if(x!==1&&b(),x!=="a"&&b(),x!==1)y=b();if(x!==1)b(),c();b();switch(x){case 1:let y=a();break;default:y=b()}
```

## prints {"mode":"copy"}: code

```
switch (x) { case 1: break; default: b(); }
switch (x) { case "a": break; bar(); default: b(); }
switch (x) { case 1: break; default: y = b(); }
switch (x) { case 1: break; default: b(), c(); }
switch ({}.a) { case 1: break; default: b(); }
switch (x) { case 1: let y = a(); break; default: y = b(); }

```
