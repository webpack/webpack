## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] var[15,18] name[19,20] ;[20,21] name[22,23] =[24,25] name[26,27] ([27,28] )[28,29] ;[29,30] switch[31,37] ([38,39] name[39,40] )[40,41] {[42,43] }[43,44] name[45,46] =[47,48] name[49,50] ([50,51] )[51,52] ;[52,53] name[54,55] ?[56,57] num[58,59] :[60,61] num[62,63] ;[63,64] name[65,66] =[67,68] name[69,70] ([70,71] )[71,72] ;[72,73] name[74,75] ([75,76] ...[76,79] name[79,80] )[80,81] ;[81,82] name[83,84] =[85,86] name[87,88] ([88,89] )[89,90] ;[90,91] delete[92,98] name[99,100] .[100,101] name[101,102] ;[102,103] name[104,105] =[106,107] name[108,109] ([109,110] )[110,111] ;[111,112] ([113,114] name[114,115] ,[115,116] num[117,118] )[118,119] ;[119,120] name[121,122] =[123,124] name[125,126] ([126,127] )[127,128] ;[128,129] ([130,131] {[131,132] name[133,134] :[134,135] name[136,137] }[138,139] )[139,140] ;[140,141] name[142,143] =[144,145] name[146,147] ([147,148] )[148,149] ;[149,150] ([151,152] {[152,153] [[154,155] name[155,156] ][156,157] :[157,158] name[159,160] }[161,162] )[162,163] ;[163,164] name[165,166] =[167,168] name[169,170] ([170,171] )[171,172] ;[172,173] ([174,175] {[175,176] name[177,178] }[179,180] )[180,181] ;[181,182] name[183,184] =[185,186] name[187,188] ([188,189] )[189,190] ;[190,191] new[192,195] name[196,197] ([197,198] name[198,199] )[199,200] ;[200,201] name[202,203] =[204,205] name[206,207] ([207,208] )[208,209] ;[209,210] new[211,214] name[215,216] ([216,217] ...[217,220] name[220,221] )[221,222] ;[222,223] name[224,225] =[226,227] name[228,229] ([229,230] )[230,231] ;[231,232] new[233,236] name[237,238] ([238,239] name[239,240] )[240,241] ;[241,242] name[243,244] =[245,246] name[247,248] ([248,249] )[249,250] ;[250,251] [[252,253] ...[253,256] name[256,257] ][257,258] ;[258,259] name[260,261] =[262,263] name[264,265] ([265,266] )[266,267] ;[267,268] `[269,270] template[270,270] ${[270,272] name[272,273] }[273,274] template[274,274] `[274,275] ;[275,276] name[277,278] =[279,280] name[281,282] ([282,283] )[283,284] ;[284,285] +/-[286,287] name[287,288] ;[288,289] return[290,296] name[297,298] }[299,300] end=300
```

## parses: tree

```
Program[0,300] sourceType="module"
  body: FunctionDeclaration[0,300]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="H"
    body: BlockStatement[13,300]
      body[0]: VariableDeclaration[15,21] kind="var"
        declarations: VariableDeclarator[19,20]
          id: Identifier[19,20] name="x"
      body[1]: ExpressionStatement[22,30]
        expression: AssignmentExpression[22,29] operator="="
          left: Identifier[22,23] name="x"
          right: CallExpression[26,29]
            callee: Identifier[26,27] name="g"
      body[2]: SwitchStatement[31,44]
        discriminant: Identifier[39,40] name="x"
      body[3]: ExpressionStatement[45,53]
        expression: AssignmentExpression[45,52] operator="="
          left: Identifier[45,46] name="x"
          right: CallExpression[49,52]
            callee: Identifier[49,50] name="g"
      body[4]: ExpressionStatement[54,64]
        expression: ConditionalExpression[54,63]
          test: Identifier[54,55] name="x"
          consequent: Literal[58,59] value=1 raw="1"
          alternate: Literal[62,63] value=2 raw="2"
      body[5]: ExpressionStatement[65,73]
        expression: AssignmentExpression[65,72] operator="="
          left: Identifier[65,66] name="x"
          right: CallExpression[69,72]
            callee: Identifier[69,70] name="g"
      body[6]: ExpressionStatement[74,82]
        expression: CallExpression[74,81]
          callee: Identifier[74,75] name="h"
          arguments: SpreadElement[76,80]
            argument: Identifier[79,80] name="x"
      body[7]: ExpressionStatement[83,91]
        expression: AssignmentExpression[83,90] operator="="
          left: Identifier[83,84] name="x"
          right: CallExpression[87,90]
            callee: Identifier[87,88] name="g"
      body[8]: ExpressionStatement[92,103]
        expression: UnaryExpression[92,102] prefix operator="delete"
          argument: MemberExpression[99,102]
            object: Identifier[99,100] name="x"
            property: Identifier[101,102] name="y"
      body[9]: ExpressionStatement[104,112]
        expression: AssignmentExpression[104,111] operator="="
          left: Identifier[104,105] name="x"
          right: CallExpression[108,111]
            callee: Identifier[108,109] name="g"
      body[10]: ExpressionStatement[113,120]
        expression: SequenceExpression[114,118]
          expressions[0]: Identifier[114,115] name="x"
          expressions[1]: Literal[117,118] value=1 raw="1"
      body[11]: ExpressionStatement[121,129]
        expression: AssignmentExpression[121,128] operator="="
          left: Identifier[121,122] name="x"
          right: CallExpression[125,128]
            callee: Identifier[125,126] name="g"
      body[12]: ExpressionStatement[130,141]
        expression: ObjectExpression[131,139]
          properties: Property[133,137] kind="init"
            key: Identifier[133,134] name="k"
            value: Identifier[136,137] name="x"
      body[13]: ExpressionStatement[142,150]
        expression: AssignmentExpression[142,149] operator="="
          left: Identifier[142,143] name="x"
          right: CallExpression[146,149]
            callee: Identifier[146,147] name="g"
      body[14]: ExpressionStatement[151,164]
        expression: ObjectExpression[152,162]
          properties: Property[154,160] computed kind="init"
            key: Identifier[155,156] name="k"
            value: Identifier[159,160] name="x"
      body[15]: ExpressionStatement[165,173]
        expression: AssignmentExpression[165,172] operator="="
          left: Identifier[165,166] name="x"
          right: CallExpression[169,172]
            callee: Identifier[169,170] name="g"
      body[16]: ExpressionStatement[174,182]
        expression: ObjectExpression[175,180]
          properties: Property[177,178] shorthand kind="init"
            key: Identifier[177,178] name="x"
            value: Identifier[177,178] name="x"
      body[17]: ExpressionStatement[183,191]
        expression: AssignmentExpression[183,190] operator="="
          left: Identifier[183,184] name="x"
          right: CallExpression[187,190]
            callee: Identifier[187,188] name="g"
      body[18]: ExpressionStatement[192,201]
        expression: NewExpression[192,200]
          callee: Identifier[196,197] name="H"
          arguments: Identifier[198,199] name="x"
      body[19]: ExpressionStatement[202,210]
        expression: AssignmentExpression[202,209] operator="="
          left: Identifier[202,203] name="x"
          right: CallExpression[206,209]
            callee: Identifier[206,207] name="g"
      body[20]: ExpressionStatement[211,223]
        expression: NewExpression[211,222]
          callee: Identifier[215,216] name="H"
          arguments: SpreadElement[217,221]
            argument: Identifier[220,221] name="x"
      body[21]: ExpressionStatement[224,232]
        expression: AssignmentExpression[224,231] operator="="
          left: Identifier[224,225] name="x"
          right: CallExpression[228,231]
            callee: Identifier[228,229] name="g"
      body[22]: ExpressionStatement[233,242]
        expression: NewExpression[233,241]
          callee: Identifier[237,238] name="U"
          arguments: Identifier[239,240] name="x"
      body[23]: ExpressionStatement[243,251]
        expression: AssignmentExpression[243,250] operator="="
          left: Identifier[243,244] name="x"
          right: CallExpression[247,250]
            callee: Identifier[247,248] name="g"
      body[24]: ExpressionStatement[252,259]
        expression: ArrayExpression[252,258]
          elements: SpreadElement[253,257]
            argument: Identifier[256,257] name="x"
      body[25]: ExpressionStatement[260,268]
        expression: AssignmentExpression[260,267] operator="="
          left: Identifier[260,261] name="x"
          right: CallExpression[264,267]
            callee: Identifier[264,265] name="g"
      body[26]: ExpressionStatement[269,276]
        expression: TemplateLiteral[269,275]
          quasis[0]: TemplateElement[270,270] value={"raw":"","cooked":""}
          quasis[1]: TemplateElement[274,274] value={"raw":"","cooked":""} tail
          expressions: Identifier[272,273] name="x"
      body[27]: ExpressionStatement[277,285]
        expression: AssignmentExpression[277,284] operator="="
          left: Identifier[277,278] name="x"
          right: CallExpression[281,284]
            callee: Identifier[281,282] name="g"
      body[28]: ExpressionStatement[286,289]
        expression: UnaryExpression[286,288] prefix operator="-"
          argument: Identifier[287,288] name="x"
      body[29]: ReturnStatement[290,298]
        argument: Identifier[297,298] name="x"
```

## prints {"mode":"beautify"}: code

```
function f(H) {
  var x;
  x = g();
  switch (x) {}
  x = g();
  x ? 1 : 2;
  x = g();
  h(...x);
  x = g();
  delete x.y;
  x = g();
  x, 1;
  x = g();
  ({ k: x });
  x = g();
  ({ [k]: x });
  x = g();
  ({ x: x });
  x = g();
  new H(x);
  x = g();
  new H(...x);
  x = g();
  new U(x);
  x = g();
  [...x];
  x = g();
  `${x}`;
  x = g();
  -x;
  return x;
}
```

## prints {"mode":"minify"}: code

```
function f(H){var x;x=g();switch(x){}x=g();x?1:2;x=g();h(...x);x=g();delete x.y;x=g();x,1;x=g();({k:x});x=g();({[k]:x});x=g();({x:x});x=g();new H(x);x=g();new H(...x);x=g();new U(x);x=g();[...x];x=g();`${x}`;x=g();-x;return x}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(x){var e=g();return e=g(),e=g(),h(...e),e=g(),delete e.y,e=g(),e=g(),e=g(),{[k]:e},e=g(),new x(e=g()),new x(...e=g()),e=g(),new U(e),[...e=g()],`${e=g()}`,-(e=g()),e}
```

## prints {"mode":"copy"}: code

```
function f(H){ var x; x = g(); switch (x) {} x = g(); x ? 1 : 2; x = g(); h(...x); x = g(); delete x.y; x = g(); (x, 1); x = g(); ({ k: x }); x = g(); ({ [k]: x }); x = g(); ({ x }); x = g(); new H(x); x = g(); new H(...x); x = g(); new U(x); x = g(); [...x]; x = g(); `${x}`; x = g(); -x; return x }
```
