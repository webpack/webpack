## tokenizes: tokens

```
switch[0,6] ([6,7] name[7,8] )[8,9] {[9,10] case[10,14] num[15,16] :[16,17] name[17,18] ([18,19] )[19,20] ;[20,21] break[21,26] ;[26,27] case[27,31] num[32,33] :[33,34] case[34,38] num[39,40] :[40,41] default[41,48] :[48,49] name[49,50] ([50,51] )[51,52] }[52,53] switch[53,59] ([59,60] name[60,61] )[61,62] {[62,63] case[63,67] num[68,69] :[69,70] default[70,77] :[77,78] name[78,79] ([79,80] )[80,81] ;[81,82] case[82,86] num[87,88] :[88,89] name[89,90] ([90,91] )[91,92] }[92,93] switch[93,99] ([99,100] name[100,101] )[101,102] {[102,103] case[103,107] num[108,109] :[109,110] default[110,117] :[117,118] name[118,119] ([119,120] )[120,121] ;[121,122] case[122,126] name[127,128] ([128,129] )[129,130] :[130,131] name[131,132] ([132,133] )[133,134] }[134,135] switch[135,141] ([141,142] name[142,143] )[143,144] {[144,145] case[145,149] num[150,151] :[151,152] default[152,159] :[159,160] name[160,161] ([161,162] )[162,163] ;[163,164] break[164,169] ;[169,170] case[170,174] num[175,176] :[176,177] name[177,178] ([178,179] )[179,180] }[180,181] switch[181,187] ([187,188] name[188,189] )[189,190] {[190,191] case[191,195] num[196,197] :[197,198] default[198,205] :[205,206] name[206,207] ([207,208] )[208,209] ;[209,210] break[210,215] ;[215,216] case[216,220] name[221,222] :[222,223] name[223,224] ([224,225] )[225,226] }[226,227] end=227
```

## parses: tree

```
Program[0,227] sourceType="module"
  body[0]: SwitchStatement[0,53]
    discriminant: Identifier[7,8] name="x"
    cases[0]: SwitchCase[10,27]
      test: Literal[15,16] value=0 raw="0"
      consequent[0]: ExpressionStatement[17,21]
        expression: CallExpression[17,20]
          callee: Identifier[17,18] name="f"
      consequent[1]: BreakStatement[21,27]
    cases[1]: SwitchCase[27,34]
      test: Literal[32,33] value=1 raw="1"
    cases[2]: SwitchCase[34,41]
      test: Literal[39,40] value=2 raw="2"
    cases[3]: SwitchCase[41,52]
      consequent: ExpressionStatement[49,52]
        expression: CallExpression[49,52]
          callee: Identifier[49,50] name="g"
  body[1]: SwitchStatement[53,93]
    discriminant: Identifier[60,61] name="x"
    cases[0]: SwitchCase[63,70]
      test: Literal[68,69] value=1 raw="1"
    cases[1]: SwitchCase[70,82]
      consequent: ExpressionStatement[78,82]
        expression: CallExpression[78,81]
          callee: Identifier[78,79] name="g"
    cases[2]: SwitchCase[82,92]
      test: Literal[87,88] value=2 raw="2"
      consequent: ExpressionStatement[89,92]
        expression: CallExpression[89,92]
          callee: Identifier[89,90] name="h"
  body[2]: SwitchStatement[93,135]
    discriminant: Identifier[100,101] name="x"
    cases[0]: SwitchCase[103,110]
      test: Literal[108,109] value=1 raw="1"
    cases[1]: SwitchCase[110,122]
      consequent: ExpressionStatement[118,122]
        expression: CallExpression[118,121]
          callee: Identifier[118,119] name="g"
    cases[2]: SwitchCase[122,134]
      test: CallExpression[127,130]
        callee: Identifier[127,128] name="f"
      consequent: ExpressionStatement[131,134]
        expression: CallExpression[131,134]
          callee: Identifier[131,132] name="h"
  body[3]: SwitchStatement[135,181]
    discriminant: Identifier[142,143] name="x"
    cases[0]: SwitchCase[145,152]
      test: Literal[150,151] value=1 raw="1"
    cases[1]: SwitchCase[152,170]
      consequent[0]: ExpressionStatement[160,164]
        expression: CallExpression[160,163]
          callee: Identifier[160,161] name="g"
      consequent[1]: BreakStatement[164,170]
    cases[2]: SwitchCase[170,180]
      test: Literal[175,176] value=1 raw="1"
      consequent: ExpressionStatement[177,180]
        expression: CallExpression[177,180]
          callee: Identifier[177,178] name="h"
  body[4]: SwitchStatement[181,227]
    discriminant: Identifier[188,189] name="x"
    cases[0]: SwitchCase[191,198]
      test: Literal[196,197] value=1 raw="1"
    cases[1]: SwitchCase[198,216]
      consequent[0]: ExpressionStatement[206,210]
        expression: CallExpression[206,209]
          callee: Identifier[206,207] name="g"
      consequent[1]: BreakStatement[210,216]
    cases[2]: SwitchCase[216,226]
      test: Identifier[221,222] name="y"
      consequent: ExpressionStatement[223,226]
        expression: CallExpression[223,226]
          callee: Identifier[223,224] name="h"
```

## prints {"mode":"beautify"}: code

```
switch (x) {
  case 0:
    f();
    break;
  case 1:
  case 2:
  default:
    g();
}
switch (x) {
  case 1:
  default:
    g();
  case 2:
    h();
}
switch (x) {
  case 1:
  default:
    g();
  case f():
    h();
}
switch (x) {
  case 1:
  default:
    g();
    break;
  case 1:
    h();
}
switch (x) {
  case 1:
  default:
    g();
    break;
  case y:
    h();
}
```

## prints {"mode":"minify"}: code

```
switch(x){case 0:f();break;case 1:case 2:default:g()}switch(x){case 1:default:g();case 2:h()}switch(x){case 1:default:g();case f():h()}switch(x){case 1:default:g();break;case 1:h()}switch(x){case 1:default:g();break;case y:h()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x===0?f():g();x!==2&&g();h();switch(x){case 1:default:g();case f():h()}switch(x){case 1:default:g();break;case 1:h()}switch(x){case 1:default:g();break;case y:h()}
```

## prints {"mode":"copy"}: code

```
switch(x){case 0:f();break;case 1:case 2:default:g()}switch(x){case 1:default:g();case 2:h()}switch(x){case 1:default:g();case f():h()}switch(x){case 1:default:g();break;case 1:h()}switch(x){case 1:default:g();break;case y:h()}
```
