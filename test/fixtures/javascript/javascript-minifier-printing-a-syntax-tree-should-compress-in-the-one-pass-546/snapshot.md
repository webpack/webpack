## tokenizes: tokens

```
switch[0,6] ([6,7] name[7,8] ([8,9] )[9,10] )[10,11] {[11,12] }[12,13] switch[13,19] ([19,20] name[20,21] )[21,22] {[22,23] default[23,30] :[30,31] break[31,36] }[36,37] switch[37,43] ([43,44] name[44,45] )[45,46] {[46,47] case[47,51] num[52,53] :[53,54] name[54,55] ([55,56] )[56,57] ;[57,58] case[58,62] num[63,64] :[64,65] case[65,69] num[70,71] :[71,72] }[72,73] switch[73,79] ([79,80] name[80,81] )[81,82] {[82,83] case[83,87] num[88,89] :[89,90] name[90,91] ([91,92] )[92,93] ;[93,94] break[94,99] ;[99,100] case[100,104] num[105,106] :[106,107] break[107,112] }[112,113] switch[113,119] ([119,120] name[120,121] )[121,122] {[122,123] case[123,127] name[128,129] ([129,130] )[130,131] :[131,132] }[132,133] switch[133,139] ([139,140] name[140,141] )[141,142] {[142,143] default[143,150] :[150,151] name[151,152] ([152,153] )[153,154] }[154,155] switch[155,161] ([161,162] name[162,163] )[163,164] {[164,165] case[165,169] num[170,171] :[171,172] name[172,173] ([173,174] )[174,175] ;[175,176] break[176,181] ;[181,182] case[182,186] num[187,188] :[188,189] name[189,190] ([190,191] )[191,192] ;[192,193] case[193,197] num[198,199] :[199,200] }[200,201] if[201,203] ([203,204] name[204,205] )[205,206] switch[206,212] ([212,213] name[213,214] )[214,215] {[215,216] case[216,220] num[221,222] :[222,223] }[223,224] else[224,228] name[229,230] ([230,231] )[231,232] ;[232,233] function[233,241] name[242,243] ([243,244] name[244,245] )[245,246] {[246,247] switch[247,253] ([253,254] name[254,255] )[255,256] {[256,257] case[257,261] num[262,263] :[263,264] }[264,265] name[265,266] ([266,267] )[267,268] }[268,269] switch[269,275] ([275,276] name[276,277] )[277,278] {[278,279] case[279,283] num[284,285] :[285,286] comment[286,294|288,292|286,288]/* }[294,295] end=295
```

## parses: tree

```
Program[0,295] sourceType="module"
  body[0]: SwitchStatement[0,13]
    discriminant: CallExpression[7,10]
      callee: Identifier[7,8] name="a"
  body[1]: SwitchStatement[13,37]
    discriminant: Identifier[20,21] name="a"
    cases: SwitchCase[23,36]
      consequent: BreakStatement[31,36]
  body[2]: SwitchStatement[37,73]
    discriminant: Identifier[44,45] name="a"
    cases[0]: SwitchCase[47,58]
      test: Literal[52,53] value=3 raw="3"
      consequent: ExpressionStatement[54,58]
        expression: CallExpression[54,57]
          callee: Identifier[54,55] name="b"
    cases[1]: SwitchCase[58,65]
      test: Literal[63,64] value=2 raw="2"
    cases[2]: SwitchCase[65,72]
      test: Literal[70,71] value=1 raw="1"
  body[3]: SwitchStatement[73,113]
    discriminant: Identifier[80,81] name="a"
    cases[0]: SwitchCase[83,100]
      test: Literal[88,89] value=3 raw="3"
      consequent[0]: ExpressionStatement[90,94]
        expression: CallExpression[90,93]
          callee: Identifier[90,91] name="b"
      consequent[1]: BreakStatement[94,100]
    cases[1]: SwitchCase[100,112]
      test: Literal[105,106] value=2 raw="2"
      consequent: BreakStatement[107,112]
  body[4]: SwitchStatement[113,133]
    discriminant: Identifier[120,121] name="a"
    cases: SwitchCase[123,132]
      test: CallExpression[128,131]
        callee: Identifier[128,129] name="f"
  body[5]: SwitchStatement[133,155]
    discriminant: Identifier[140,141] name="a"
    cases: SwitchCase[143,154]
      consequent: ExpressionStatement[151,154]
        expression: CallExpression[151,154]
          callee: Identifier[151,152] name="b"
  body[6]: SwitchStatement[155,201]
    discriminant: Identifier[162,163] name="a"
    cases[0]: SwitchCase[165,182]
      test: Literal[170,171] value=1 raw="1"
      consequent[0]: ExpressionStatement[172,176]
        expression: CallExpression[172,175]
          callee: Identifier[172,173] name="b"
      consequent[1]: BreakStatement[176,182]
    cases[1]: SwitchCase[182,193]
      test: Literal[187,188] value=2 raw="2"
      consequent: ExpressionStatement[189,193]
        expression: CallExpression[189,192]
          callee: Identifier[189,190] name="c"
    cases[2]: SwitchCase[193,200]
      test: Literal[198,199] value=3 raw="3"
  body[7]: IfStatement[201,233]
    test: Identifier[204,205] name="x"
    consequent: SwitchStatement[206,224]
      discriminant: Identifier[213,214] name="y"
      cases: SwitchCase[216,223]
        test: Literal[221,222] value=1 raw="1"
    alternate: ExpressionStatement[229,233]
      expression: CallExpression[229,232]
        callee: Identifier[229,230] name="z"
  body[8]: FunctionDeclaration[233,269]
    id: Identifier[242,243] name="f"
    params: Identifier[244,245] name="e"
    body: BlockStatement[246,269]
      body[0]: SwitchStatement[247,265]
        discriminant: Identifier[254,255] name="e"
        cases: SwitchCase[257,264]
          test: Literal[262,263] value=2 raw="2"
      body[1]: ExpressionStatement[265,268]
        expression: CallExpression[265,268]
          callee: Identifier[265,266] name="g"
  body[9]: SwitchStatement[269,295]
    discriminant: Identifier[276,277] name="a"
    cases: SwitchCase[279,286]
      test: Literal[284,285] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
switch (a()) {}
switch (a) {
  default:
    break;
}
switch (a) {
  case 3:
    b();
  case 2:
  case 1:
}
switch (a) {
  case 3:
    b();
    break;
  case 2:
    break;
}
switch (a) {
  case f():
}
switch (a) {
  default:
    b();
}
switch (a) {
  case 1:
    b();
    break;
  case 2:
    c();
  case 3:
}
if (x) switch (y) {
  case 1:
} else z();
function f(e) {
  switch (e) {
    case 2:
  }
  g();
}
switch (a) {
  case 1:
}
```

## prints {"mode":"minify"}: code

```
switch(a()){}switch(a){default:break}switch(a){case 3:b();case 2:case 1:}switch(a){case 3:b();break;case 2:break}switch(a){case f():}switch(a){default:b()}switch(a){case 1:b();break;case 2:c();case 3:}if(x)switch(y){case 1:}else z();function f(e){switch(e){case 2:}g()}switch(a){case 1:}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
a(),a,a===3&&b(),a===3&&b(),a,f(),a,b();switch(a){case 1:b();break;case 2:c()}x?y:z();function f(a){g()}switch(a){case 1:/*! k */}
```

## prints {"mode":"copy"}: code

```
switch(a()){}switch(a){default:break}switch(a){case 3:b();case 2:case 1:}switch(a){case 3:b();break;case 2:break}switch(a){case f():}switch(a){default:b()}switch(a){case 1:b();break;case 2:c();case 3:}if(x)switch(y){case 1:}else z();function f(e){switch(e){case 2:}g()}switch(a){case 1:/*! k */}
```
