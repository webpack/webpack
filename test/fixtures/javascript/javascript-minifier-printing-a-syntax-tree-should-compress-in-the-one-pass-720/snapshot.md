## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[14,15] switch[16,22] ([23,24] name[24,25] )[25,26] {[27,28] case[29,33] name[34,35] :[35,36] {[37,38] name[39,42] {[43,44] name[45,49] }[50,51] =[52,53] name[54,55] ;[55,56] name[57,61] ([61,62] name[62,66] )[66,67] ;[67,68] }[69,70] }[71,72] }[73,74] function[75,83] name[84,85] ([85,86] name[86,87] )[87,88] {[89,90] switch[91,97] ([98,99] name[99,100] )[100,101] {[102,103] case[104,108] name[109,110] :[110,111] {[112,113] function[114,122] name[123,124] ([124,125] )[125,126] {[127,128] }[128,129] name[130,134] ([134,135] name[135,136] )[136,137] ;[137,138] }[139,140] }[141,142] }[143,144] function[145,153] name[154,155] ([155,156] name[156,157] ,[157,158] name[159,160] )[160,161] {[162,163] switch[164,170] ([171,172] name[172,173] )[173,174] {[175,176] case[177,181] name[182,183] :[183,184] {[185,186] name[187,190] name[191,192] =[193,194] name[195,196] ;[196,197] name[198,202] ([202,203] name[203,204] )[204,205] ;[205,206] }[207,208] break[209,214] ;[214,215] default[216,223] :[223,224] name[225,226] ([226,227] )[227,228] ;[228,229] }[230,231] }[232,233] function[234,242] name[243,244] ([244,245] name[245,246] )[246,247] {[248,249] switch[250,256] ([257,258] name[258,259] )[259,260] {[261,262] case[263,267] name[268,269] :[269,270] {[271,272] name[273,277] ([277,278] name[278,279] )[279,280] ;[280,281] }[282,283] }[284,285] }[286,287] function[288,296] name[297,298] ([298,299] name[299,300] )[300,301] {[302,303] switch[304,310] ([311,312] name[312,313] )[313,314] {[315,316] case[317,321] name[322,323] :[323,324] {[325,326] name[327,330] name[331,332] =[333,334] name[335,336] ([336,337] )[337,338] ;[338,339] name[340,341] ([341,342] name[342,343] ,[343,344] name[345,346] )[346,347] ;[347,348] break[349,354] ;[354,355] }[356,357] }[358,359] }[360,361] function[362,370] name[371,372] ([372,373] name[373,374] )[374,375] {[376,377] switch[378,384] ([385,386] name[386,387] )[387,388] {[389,390] case[391,395] name[396,397] :[397,398] {[399,400] name[401,402] ([402,403] )[403,404] ;[404,405] name[406,407] ([407,408] )[408,409] ;[409,410] break[411,416] ;[416,417] }[418,419] }[420,421] return[422,428] num[429,430] ;[430,431] }[432,433] function[434,442] name[443,444] ([444,445] name[445,446] )[446,447] {[448,449] switch[450,456] ([457,458] name[458,459] )[459,460] {[461,462] case[463,467] name[468,469] :[469,470] {[471,472] break[473,478] ;[478,479] }[480,481] }[482,483] }[484,485] function[486,494] name[495,496] ([496,497] name[497,498] )[498,499] {[500,501] switch[502,508] ([509,510] name[510,511] )[511,512] {[513,514] case[515,519] name[520,521] :[521,522] {[523,524] if[525,527] ([528,529] name[529,530] )[530,531] break[532,537] ;[537,538] name[539,540] ([540,541] )[541,542] ;[542,543] break[544,549] ;[549,550] }[551,552] }[553,554] }[555,556] function[557,565] name[566,567] ([567,568] name[568,569] )[569,570] {[571,572] switch[573,579] ([580,581] name[581,582] )[582,583] {[584,585] case[586,590] name[591,592] :[592,593] {[594,595] name[596,597] ([597,598] )[598,599] ;[599,600] break[601,606] ;[606,607] }[608,609] default[610,617] :[617,618] name[619,620] ([620,621] )[621,622] ;[622,623] }[624,625] }[626,627] end=628
```

## parses: tree

```
Program[0,628] sourceType="module"
  body[0]: FunctionDeclaration[0,74]
    id: Identifier[9,10] name="a"
    params: Identifier[11,12] name="v"
    body: BlockStatement[14,74]
      body: SwitchStatement[16,72]
        discriminant: Identifier[24,25] name="v"
        cases: SwitchCase[29,70]
          test: Identifier[34,35] name="E"
          consequent: BlockStatement[37,70]
            body[0]: VariableDeclaration[39,56] kind="let"
              declarations: VariableDeclarator[43,55]
                id: ObjectPattern[43,51]
                  properties: Property[45,49] shorthand kind="init"
                    key: Identifier[45,49] name="data"
                    value: Identifier[45,49] name="data"
                init: Identifier[54,55] name="v"
            body[1]: ExpressionStatement[57,68]
              expression: CallExpression[57,67]
                callee: Identifier[57,61] name="call"
                arguments: Identifier[62,66] name="data"
  body[1]: FunctionDeclaration[75,144]
    id: Identifier[84,85] name="b"
    params: Identifier[86,87] name="v"
    body: BlockStatement[89,144]
      body: SwitchStatement[91,142]
        discriminant: Identifier[99,100] name="v"
        cases: SwitchCase[104,140]
          test: Identifier[109,110] name="E"
          consequent: BlockStatement[112,140]
            body[0]: FunctionDeclaration[114,129]
              id: Identifier[123,124] name="d"
              body: BlockStatement[127,129]
            body[1]: ExpressionStatement[130,138]
              expression: CallExpression[130,137]
                callee: Identifier[130,134] name="call"
                arguments: Identifier[135,136] name="d"
  body[2]: FunctionDeclaration[145,233]
    id: Identifier[154,155] name="c"
    params[0]: Identifier[156,157] name="v"
    params[1]: Identifier[159,160] name="o"
    body: BlockStatement[162,233]
      body: SwitchStatement[164,231]
        discriminant: Identifier[172,173] name="v"
        cases[0]: SwitchCase[177,215]
          test: Identifier[182,183] name="E"
          consequent[0]: BlockStatement[185,208]
            body[0]: VariableDeclaration[187,197] kind="let"
              declarations: VariableDeclarator[191,196]
                id: Identifier[191,192] name="d"
                init: Identifier[195,196] name="v"
            body[1]: ExpressionStatement[198,206]
              expression: CallExpression[198,205]
                callee: Identifier[198,202] name="call"
                arguments: Identifier[203,204] name="d"
          consequent[1]: BreakStatement[209,215]
        cases[1]: SwitchCase[216,229]
          consequent: ExpressionStatement[225,229]
            expression: CallExpression[225,228]
              callee: Identifier[225,226] name="o"
  body[3]: FunctionDeclaration[234,287]
    id: Identifier[243,244] name="d"
    params: Identifier[245,246] name="v"
    body: BlockStatement[248,287]
      body: SwitchStatement[250,285]
        discriminant: Identifier[258,259] name="v"
        cases: SwitchCase[263,283]
          test: Identifier[268,269] name="E"
          consequent: BlockStatement[271,283]
            body: ExpressionStatement[273,281]
              expression: CallExpression[273,280]
                callee: Identifier[273,277] name="call"
                arguments: Identifier[278,279] name="v"
  body[4]: FunctionDeclaration[288,361]
    id: Identifier[297,298] name="e"
    params: Identifier[299,300] name="v"
    body: BlockStatement[302,361]
      body: SwitchStatement[304,359]
        discriminant: Identifier[312,313] name="v"
        cases: SwitchCase[317,357]
          test: Identifier[322,323] name="E"
          consequent: BlockStatement[325,357]
            body[0]: VariableDeclaration[327,339] kind="let"
              declarations: VariableDeclarator[331,338]
                id: Identifier[331,332] name="d"
                init: CallExpression[335,338]
                  callee: Identifier[335,336] name="h"
            body[1]: ExpressionStatement[340,348]
              expression: CallExpression[340,347]
                callee: Identifier[340,341] name="g"
                arguments[0]: Identifier[342,343] name="d"
                arguments[1]: Identifier[345,346] name="d"
            body[2]: BreakStatement[349,355]
  body[5]: FunctionDeclaration[362,433]
    id: Identifier[371,372] name="f"
    params: Identifier[373,374] name="v"
    body: BlockStatement[376,433]
      body[0]: SwitchStatement[378,421]
        discriminant: Identifier[386,387] name="v"
        cases: SwitchCase[391,419]
          test: Identifier[396,397] name="E"
          consequent: BlockStatement[399,419]
            body[0]: ExpressionStatement[401,405]
              expression: CallExpression[401,404]
                callee: Identifier[401,402] name="g"
            body[1]: ExpressionStatement[406,410]
              expression: CallExpression[406,409]
                callee: Identifier[406,407] name="h"
            body[2]: BreakStatement[411,417]
      body[1]: ReturnStatement[422,431]
        argument: Literal[429,430] value=1 raw="1"
  body[6]: FunctionDeclaration[434,485]
    id: Identifier[443,444] name="i"
    params: Identifier[445,446] name="v"
    body: BlockStatement[448,485]
      body: SwitchStatement[450,483]
        discriminant: Identifier[458,459] name="v"
        cases: SwitchCase[463,481]
          test: Identifier[468,469] name="E"
          consequent: BlockStatement[471,481]
            body: BreakStatement[473,479]
  body[7]: FunctionDeclaration[486,556]
    id: Identifier[495,496] name="j"
    params: Identifier[497,498] name="v"
    body: BlockStatement[500,556]
      body: SwitchStatement[502,554]
        discriminant: Identifier[510,511] name="v"
        cases: SwitchCase[515,552]
          test: Identifier[520,521] name="E"
          consequent: BlockStatement[523,552]
            body[0]: IfStatement[525,538]
              test: Identifier[529,530] name="v"
              consequent: BreakStatement[532,538]
            body[1]: ExpressionStatement[539,543]
              expression: CallExpression[539,542]
                callee: Identifier[539,540] name="g"
            body[2]: BreakStatement[544,550]
  body[8]: FunctionDeclaration[557,627]
    id: Identifier[566,567] name="k"
    params: Identifier[568,569] name="v"
    body: BlockStatement[571,627]
      body: SwitchStatement[573,625]
        discriminant: Identifier[581,582] name="v"
        cases[0]: SwitchCase[586,609]
          test: Identifier[591,592] name="E"
          consequent: BlockStatement[594,609]
            body[0]: ExpressionStatement[596,600]
              expression: CallExpression[596,599]
                callee: Identifier[596,597] name="g"
            body[1]: BreakStatement[601,607]
        cases[1]: SwitchCase[610,623]
          consequent: ExpressionStatement[619,623]
            expression: CallExpression[619,622]
              callee: Identifier[619,620] name="m"
```

## prints {"mode":"beautify"}: code

```
function a(v) {
  switch (v) {
    case E:
    {
      let { data } = v;
      call(data);
    }
  }
}
function b(v) {
  switch (v) {
    case E:
    {
      function d() {}
      call(d);
    }
  }
}
function c(v, o) {
  switch (v) {
    case E:
    {
      let d = v;
      call(d);
    }
    break;
    default:
    o();
  }
}
function d(v) {
  switch (v) {
    case E:
    {
      call(v);
    }
  }
}
function e(v) {
  switch (v) {
    case E:
    {
      let d = h();
      g(d, d);
      break;
    }
  }
}
function f(v) {
  switch (v) {
    case E:
    {
      g();
      h();
      break;
    }
  }
  return 1;
}
function i(v) {
  switch (v) {
    case E:
    {
      break;
    }
  }
}
function j(v) {
  switch (v) {
    case E:
    {
      if (v) break;
      g();
      break;
    }
  }
}
function k(v) {
  switch (v) {
    case E:
    {
      g();
      break;
    }
    default:
    m();
  }
}
```

## prints {"mode":"minify"}: code

```
function a(v){switch(v){case E:{let{data}=v;call(data)}}}function b(v){switch(v){case E:{function d(){}call(d)}}}function c(v,o){switch(v){case E:{let d=v;call(d)}break;default:o()}}function d(v){switch(v){case E:{call(v)}}}function e(v){switch(v){case E:{let d=h();g(d,d);break}}}function f(v){switch(v){case E:{g();h();break}}return 1}function i(v){switch(v){case E:{break}}}function j(v){switch(v){case E:{if(v)break;g();break}}}function k(v){switch(v){case E:{g();break}default:m()}}
```

## prints {"mode":"minify","compress":{},"mangle":{"toplevel":false}}: code

```
function a(c){if(c===E){let{data:a}=c;call(a)}}function b(c){if(c===E){function a(){}call(a)}}function c(c,a){if(c===E)call(c);else a()}function d(c){c===E&&call(c)}function e(c){if(c===E){let c=h();g(c,c)}}function f(c){return c===E&&(g(),h()),1}function i(c){E}function j(c){switch(c){case E:if(c)break;g()}}function k(c){c===E?g():m()}
```

## prints {"mode":"copy"}: code

```
function a(v) { switch (v) { case E: { let { data } = v; call(data); } } }
function b(v) { switch (v) { case E: { function d() {} call(d); } } }
function c(v, o) { switch (v) { case E: { let d = v; call(d); } break; default: o(); } }
function d(v) { switch (v) { case E: { call(v); } } }
function e(v) { switch (v) { case E: { let d = h(); g(d, d); break; } } }
function f(v) { switch (v) { case E: { g(); h(); break; } } return 1; }
function i(v) { switch (v) { case E: { break; } } }
function j(v) { switch (v) { case E: { if (v) break; g(); break; } } }
function k(v) { switch (v) { case E: { g(); break; } default: m(); } }

```

## prints {"mode":"minify","compress":{},"mangle":{"toplevel":false},"format":{"semicolons":false}}: code

```
function a(c){if(c===E){let{data:a}=c
call(a)}}function b(c){if(c===E){function a(){}call(a)}}function c(c,a){if(c===E)call(c)
else a()}function d(c){c===E&&call(c)}function e(c){switch(c){case E:{let c=h()
g(c,c)
break}}}function f(c){return c===E&&(g(),h()),1}function i(c){E}function j(c){switch(c){case E:if(c)break
g()}}function k(c){c===E?g():m()}
```

## prints {"mode":"beautify","compress":{},"mangle":false}: code

```
function a(v) {
  if (v === E) {
    let { data } = v;
    call(data);
  }
}
function b(v) {
  if (v === E) {
    function d() {}
    call(d);
  }
}
function c(v, o) {
  if (v === E) 
  call(v); else o();
}
function d(v) {
  if (v === E) call(v);
}
function e(v) {
  switch (v) {
    case E:
    {
      let d = h();
      g(d, d);
      break;
    }
  }
}
function f(v) {
  if (v === E) g(), h();
  return 1;
}
function i(v) {
  E;
}
function j(v) {
  switch (v) {
    case E:
    if (v) break;
    g();
  }
}
function k(v) {
  v === E ? g() : m();
}
```
