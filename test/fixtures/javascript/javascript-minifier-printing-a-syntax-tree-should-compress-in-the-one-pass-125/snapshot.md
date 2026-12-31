## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] switch[15,21] ([22,23] name[23,24] )[24,25] {[26,27] case[28,32] +/-[33,34] num[34,35] :[35,36] name[37,38] =[39,40] num[41,42] ;[42,43] break[44,49] ;[49,50] case[51,55] num[56,57] :[57,58] name[59,60] =[61,62] num[63,64] ;[64,65] break[66,71] ;[71,72] default[73,80] :[80,81] break[82,87] }[88,89] switch[90,96] ([97,98] name[98,99] )[99,100] {[101,102] case[103,107] num[108,109] :[109,110] name[111,112] ([112,113] )[113,114] ;[114,115] break[116,121] }[122,123] switch[124,130] ([131,132] name[132,133] )[133,134] {[135,136] default[137,144] :[144,145] break[146,151] }[152,153] switch[154,160] ([161,162] name[162,163] )[163,164] {[165,166] case[167,171] num[172,173] :[173,174] name[175,176] ([176,177] )[177,178] ;[178,179] break[180,185] ;[185,186] default[187,194] :[194,195] }[196,197] name[198,199] :[199,200] switch[201,207] ([208,209] name[209,210] )[210,211] {[212,213] case[214,218] num[219,220] :[220,221] name[222,223] ([223,224] )[224,225] ;[225,226] break[227,232] name[233,234] }[235,236] switch[237,243] ([244,245] name[245,246] )[246,247] {[248,249] case[250,254] num[255,256] :[256,257] name[258,259] ([259,260] )[260,261] ;[261,262] comment[263,271|265,269|263,265]/* break[272,277] }[278,279] var[280,283] name[284,285] =[286,287] name[288,289] ([289,290] name[290,291] )[291,292] ;[292,293] return[294,300] import[301,307] ([307,308] name[308,309] )[309,310] }[311,312] end=312
```

## parses: tree

```
Program[0,312] sourceType="module"
  body: FunctionDeclaration[0,312]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="c"
    body: BlockStatement[13,312]
      body[0]: SwitchStatement[15,89]
        discriminant: Identifier[23,24] name="c"
        cases[0]: SwitchCase[28,50]
          test: UnaryExpression[33,35] prefix operator="-"
            argument: Literal[34,35] value=1 raw="1"
          consequent[0]: ExpressionStatement[37,43]
            expression: AssignmentExpression[37,42] operator="="
              left: Identifier[37,38] name="c"
              right: Literal[41,42] value=1 raw="1"
          consequent[1]: BreakStatement[44,50]
        cases[1]: SwitchCase[51,72]
          test: Literal[56,57] value=0 raw="0"
          consequent[0]: ExpressionStatement[59,65]
            expression: AssignmentExpression[59,64] operator="="
              left: Identifier[59,60] name="c"
              right: Literal[63,64] value=2 raw="2"
          consequent[1]: BreakStatement[66,72]
        cases[2]: SwitchCase[73,87]
          consequent: BreakStatement[82,87]
      body[1]: SwitchStatement[90,123]
        discriminant: Identifier[98,99] name="c"
        cases: SwitchCase[103,121]
          test: Literal[108,109] value=1 raw="1"
          consequent[0]: ExpressionStatement[111,115]
            expression: CallExpression[111,114]
              callee: Identifier[111,112] name="x"
          consequent[1]: BreakStatement[116,121]
      body[2]: SwitchStatement[124,153]
        discriminant: Identifier[132,133] name="c"
        cases: SwitchCase[137,151]
          consequent: BreakStatement[146,151]
      body[3]: SwitchStatement[154,197]
        discriminant: Identifier[162,163] name="c"
        cases[0]: SwitchCase[167,186]
          test: Literal[172,173] value=1 raw="1"
          consequent[0]: ExpressionStatement[175,179]
            expression: CallExpression[175,178]
              callee: Identifier[175,176] name="y"
          consequent[1]: BreakStatement[180,186]
        cases[1]: SwitchCase[187,195]
      body[4]: LabeledStatement[198,236]
        label: Identifier[198,199] name="a"
        body: SwitchStatement[201,236]
          discriminant: Identifier[209,210] name="c"
          cases: SwitchCase[214,234]
            test: Literal[219,220] value=1 raw="1"
            consequent[0]: ExpressionStatement[222,226]
              expression: CallExpression[222,225]
                callee: Identifier[222,223] name="z"
            consequent[1]: BreakStatement[227,234]
              label: Identifier[233,234] name="a"
      body[5]: SwitchStatement[237,279]
        discriminant: Identifier[245,246] name="c"
        cases: SwitchCase[250,277]
          test: Literal[255,256] value=1 raw="1"
          consequent[0]: ExpressionStatement[258,262]
            expression: CallExpression[258,261]
              callee: Identifier[258,259] name="y"
          consequent[1]: BreakStatement[272,277]
      body[6]: VariableDeclaration[280,293] kind="var"
        declarations: VariableDeclarator[284,292]
          id: Identifier[284,285] name="i"
          init: CallExpression[288,292]
            callee: Identifier[288,289] name="r"
            arguments: Identifier[290,291] name="c"
      body[7]: ReturnStatement[294,310]
        argument: ImportExpression[301,310]
          source: Identifier[308,309] name="i"
```

## prints {"mode":"beautify"}: code

```
function f(c) {
  switch (c) {
    case -1:
      c = 1;
      break;
    case 0:
      c = 2;
      break;
    default:
      break;
  }
  switch (c) {
    case 1:
      x();
      break;
  }
  switch (c) {
    default:
      break;
  }
  switch (c) {
    case 1:
      y();
      break;
    default:
  }
  a: switch (c) {
    case 1:
      z();
      break a;
  }
  switch (c) {
    case 1:
      y();
      break;
  }
  var i = r(c);
  return import(i);
}
```

## prints {"mode":"minify"}: code

```
function f(c){switch(c){case-1:c=1;break;case 0:c=2;break;default:break}switch(c){case 1:x();break}switch(c){default:break}switch(c){case 1:y();break;default:}a:switch(c){case 1:z();break a}switch(c){case 1:y();break}var i=r(c);return import(i)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(c){switch(c){case-1:c=1;break;case 0:c=2}c===1&&x(),c===1&&y(),c===1&&z();switch(c){case 1:y();/*! c */break}return import(r(c))}
```

## prints {"mode":"copy"}: code

```
function f(c){ switch (c) { case -1: c = 1; break; case 0: c = 2; break; default: break } switch (c) { case 1: x(); break } switch (c) { default: break } switch (c) { case 1: y(); break; default: } a: switch (c) { case 1: z(); break a } switch (c) { case 1: y(); /*! c */ break } var i = r(c); return import(i) }
```
