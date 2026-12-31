## tokenizes: tokens

```
switch[0,6] ([6,7] name[7,8] )[8,9] {[9,10] case[10,14] num[15,16] :[16,17] name[17,18] ([18,19] )[19,20] ;[20,21] break[21,26] ;[26,27] default[27,34] :[34,35] name[35,36] ([36,37] )[37,38] }[38,39] switch[39,45] ([45,46] name[46,47] )[47,48] {[48,49] case[49,53] num[54,55] :[55,56] name[56,57] ([57,58] )[58,59] ;[59,60] default[60,67] :[67,68] name[68,69] ([69,70] )[70,71] }[71,72] switch[72,78] ([78,79] name[79,80] )[80,81] {[81,82] default[82,89] :[89,90] name[90,91] ([91,92] )[92,93] ;[93,94] break[94,99] ;[99,100] case[100,104] num[105,106] :[106,107] name[107,108] ([108,109] )[109,110] }[110,111] switch[111,117] ([117,118] name[118,119] )[119,120] {[120,121] default[121,128] :[128,129] name[129,130] ([130,131] )[131,132] ;[132,133] case[133,137] num[138,139] :[139,140] name[140,141] ([141,142] )[142,143] }[143,144] switch[144,150] ([150,151] name[151,152] )[152,153] {[153,154] default[154,161] :[161,162] name[162,163] ([163,164] )[164,165] ;[165,166] break[166,171] ;[171,172] case[172,176] num[177,178] :[178,179] }[179,180] switch[180,186] ([186,187] name[187,188] )[188,189] {[189,190] case[190,194] num[195,196] :[196,197] break[197,202] ;[202,203] default[203,210] :[210,211] name[211,212] ([212,213] )[213,214] }[214,215] switch[215,221] ([221,222] name[222,223] )[223,224] {[224,225] case[225,229] num[230,231] :[231,232] name[232,233] ([233,234] )[234,235] ;[235,236] break[236,241] ;[241,242] default[242,249] :[249,250] if[250,252] ([252,253] name[253,254] )[254,255] name[255,256] ([256,257] )[257,258] }[258,259] name[259,260] ([260,261] )[261,262] ;[262,263] switch[263,269] ([269,270] name[270,271] )[271,272] {[272,273] case[273,277] num[278,279] :[279,280] if[280,282] ([282,283] name[283,284] )[284,285] name[285,286] ([286,287] )[287,288] ;[288,289] break[289,294] ;[294,295] default[295,302] :[302,303] name[303,304] ([304,305] )[305,306] }[306,307] switch[307,313] ([313,314] name[314,315] )[315,316] {[316,317] case[317,321] num[322,323] :[323,324] {[324,325] name[325,328] name[329,330] =[330,331] name[331,332] ([332,333] )[333,334] ;[334,335] name[335,336] ([336,337] name[337,338] ,[338,339] name[339,340] )[340,341] }[341,342] break[342,347] ;[347,348] default[348,355] :[355,356] name[356,357] ([357,358] )[358,359] }[359,360] switch[360,366] ([366,367] name[367,368] )[368,369] {[369,370] case[370,374] num[375,376] :[376,377] name[377,378] ([378,379] )[379,380] ;[380,381] if[381,383] ([383,384] name[384,385] )[385,386] break[386,391] ;[391,392] name[392,393] ([393,394] )[394,395] ;[395,396] break[396,401] ;[401,402] default[402,409] :[409,410] name[410,411] ([411,412] )[412,413] }[413,414] for[414,417] ([417,418] ;[418,419] ;[419,420] )[420,421] switch[421,427] ([427,428] name[428,429] )[429,430] {[430,431] case[431,435] num[436,437] :[437,438] name[438,439] ([439,440] )[440,441] ;[441,442] break[442,447] ;[447,448] default[448,455] :[455,456] name[456,457] ([457,458] )[458,459] }[459,460] if[460,462] ([462,463] name[463,464] )[464,465] {[465,466] switch[466,472] ([472,473] name[473,474] )[474,475] {[475,476] case[476,480] num[481,482] :[482,483] name[483,484] ([484,485] )[485,486] ;[486,487] default[487,494] :[494,495] name[495,496] ([496,497] )[497,498] }[498,499] }[499,500] else[500,504] name[505,506] ([506,507] )[507,508] ;[508,509] switch[509,515] ([515,516] name[516,517] )[517,518] {[518,519] comment[519,527|521,525|519,521]/* case[527,531] num[532,533] :[533,534] name[534,535] ([535,536] )[536,537] ;[537,538] break[538,543] ;[543,544] default[544,551] :[551,552] name[552,553] ([553,554] )[554,555] }[555,556] switch[556,562] ([562,563] name[563,564] ([564,565] )[565,566] )[566,567] {[567,568] case[568,572] num[573,574] :[574,575] name[575,576] ([576,577] )[577,578] ;[578,579] break[579,584] ;[584,585] default[585,592] :[592,593] name[593,594] ([594,595] )[595,596] }[596,597] switch[597,603] ([603,604] name[604,605] )[605,606] {[606,607] case[607,611] name[612,613] ([613,614] )[614,615] :[615,616] name[616,617] ([617,618] )[618,619] ;[619,620] break[620,625] ;[625,626] default[626,633] :[633,634] name[634,635] ([635,636] )[636,637] }[637,638] end=638
```

## parses: tree

```
Program[0,638] sourceType="module"
  body[0]: SwitchStatement[0,39]
    discriminant: Identifier[7,8] name="a"
    cases[0]: SwitchCase[10,27]
      test: Literal[15,16] value=1 raw="1"
      consequent[0]: ExpressionStatement[17,21]
        expression: CallExpression[17,20]
          callee: Identifier[17,18] name="b"
      consequent[1]: BreakStatement[21,27]
    cases[1]: SwitchCase[27,38]
      consequent: ExpressionStatement[35,38]
        expression: CallExpression[35,38]
          callee: Identifier[35,36] name="c"
  body[1]: SwitchStatement[39,72]
    discriminant: Identifier[46,47] name="a"
    cases[0]: SwitchCase[49,60]
      test: Literal[54,55] value=1 raw="1"
      consequent: ExpressionStatement[56,60]
        expression: CallExpression[56,59]
          callee: Identifier[56,57] name="b"
    cases[1]: SwitchCase[60,71]
      consequent: ExpressionStatement[68,71]
        expression: CallExpression[68,71]
          callee: Identifier[68,69] name="c"
  body[2]: SwitchStatement[72,111]
    discriminant: Identifier[79,80] name="a"
    cases[0]: SwitchCase[82,100]
      consequent[0]: ExpressionStatement[90,94]
        expression: CallExpression[90,93]
          callee: Identifier[90,91] name="c"
      consequent[1]: BreakStatement[94,100]
    cases[1]: SwitchCase[100,110]
      test: Literal[105,106] value=1 raw="1"
      consequent: ExpressionStatement[107,110]
        expression: CallExpression[107,110]
          callee: Identifier[107,108] name="b"
  body[3]: SwitchStatement[111,144]
    discriminant: Identifier[118,119] name="a"
    cases[0]: SwitchCase[121,133]
      consequent: ExpressionStatement[129,133]
        expression: CallExpression[129,132]
          callee: Identifier[129,130] name="c"
    cases[1]: SwitchCase[133,143]
      test: Literal[138,139] value=1 raw="1"
      consequent: ExpressionStatement[140,143]
        expression: CallExpression[140,143]
          callee: Identifier[140,141] name="b"
  body[4]: SwitchStatement[144,180]
    discriminant: Identifier[151,152] name="a"
    cases[0]: SwitchCase[154,172]
      consequent[0]: ExpressionStatement[162,166]
        expression: CallExpression[162,165]
          callee: Identifier[162,163] name="b"
      consequent[1]: BreakStatement[166,172]
    cases[1]: SwitchCase[172,179]
      test: Literal[177,178] value=1 raw="1"
  body[5]: SwitchStatement[180,215]
    discriminant: Identifier[187,188] name="a"
    cases[0]: SwitchCase[190,203]
      test: Literal[195,196] value=1 raw="1"
      consequent: BreakStatement[197,203]
    cases[1]: SwitchCase[203,214]
      consequent: ExpressionStatement[211,214]
        expression: CallExpression[211,214]
          callee: Identifier[211,212] name="b"
  body[6]: SwitchStatement[215,259]
    discriminant: Identifier[222,223] name="a"
    cases[0]: SwitchCase[225,242]
      test: Literal[230,231] value=1 raw="1"
      consequent[0]: ExpressionStatement[232,236]
        expression: CallExpression[232,235]
          callee: Identifier[232,233] name="b"
      consequent[1]: BreakStatement[236,242]
    cases[1]: SwitchCase[242,258]
      consequent: IfStatement[250,258]
        test: Identifier[253,254] name="y"
        consequent: ExpressionStatement[255,258]
          expression: CallExpression[255,258]
            callee: Identifier[255,256] name="z"
  body[7]: ExpressionStatement[259,263]
    expression: CallExpression[259,262]
      callee: Identifier[259,260] name="w"
  body[8]: SwitchStatement[263,307]
    discriminant: Identifier[270,271] name="a"
    cases[0]: SwitchCase[273,295]
      test: Literal[278,279] value=1 raw="1"
      consequent[0]: IfStatement[280,289]
        test: Identifier[283,284] name="y"
        consequent: ExpressionStatement[285,289]
          expression: CallExpression[285,288]
            callee: Identifier[285,286] name="z"
      consequent[1]: BreakStatement[289,295]
    cases[1]: SwitchCase[295,306]
      consequent: ExpressionStatement[303,306]
        expression: CallExpression[303,306]
          callee: Identifier[303,304] name="w"
  body[9]: SwitchStatement[307,360]
    discriminant: Identifier[314,315] name="a"
    cases[0]: SwitchCase[317,348]
      test: Literal[322,323] value=1 raw="1"
      consequent[0]: BlockStatement[324,342]
        body[0]: VariableDeclaration[325,335] kind="let"
          declarations: VariableDeclarator[329,334]
            id: Identifier[329,330] name="q"
            init: CallExpression[331,334]
              callee: Identifier[331,332] name="g"
        body[1]: ExpressionStatement[335,341]
          expression: CallExpression[335,341]
            callee: Identifier[335,336] name="f"
            arguments[0]: Identifier[337,338] name="q"
            arguments[1]: Identifier[339,340] name="q"
      consequent[1]: BreakStatement[342,348]
    cases[1]: SwitchCase[348,359]
      consequent: ExpressionStatement[356,359]
        expression: CallExpression[356,359]
          callee: Identifier[356,357] name="h"
  body[10]: SwitchStatement[360,414]
    discriminant: Identifier[367,368] name="a"
    cases[0]: SwitchCase[370,402]
      test: Literal[375,376] value=1 raw="1"
      consequent[0]: ExpressionStatement[377,381]
        expression: CallExpression[377,380]
          callee: Identifier[377,378] name="f"
      consequent[1]: IfStatement[381,392]
        test: Identifier[384,385] name="x"
        consequent: BreakStatement[386,392]
      consequent[2]: ExpressionStatement[392,396]
        expression: CallExpression[392,395]
          callee: Identifier[392,393] name="g"
      consequent[3]: BreakStatement[396,402]
    cases[1]: SwitchCase[402,413]
      consequent: ExpressionStatement[410,413]
        expression: CallExpression[410,413]
          callee: Identifier[410,411] name="h"
  body[11]: ForStatement[414,460]
    body: SwitchStatement[421,460]
      discriminant: Identifier[428,429] name="a"
      cases[0]: SwitchCase[431,448]
        test: Literal[436,437] value=1 raw="1"
        consequent[0]: ExpressionStatement[438,442]
          expression: CallExpression[438,441]
            callee: Identifier[438,439] name="f"
        consequent[1]: BreakStatement[442,448]
      cases[1]: SwitchCase[448,459]
        consequent: ExpressionStatement[456,459]
          expression: CallExpression[456,459]
            callee: Identifier[456,457] name="g"
  body[12]: IfStatement[460,509]
    test: Identifier[463,464] name="x"
    consequent: BlockStatement[465,500]
      body: SwitchStatement[466,499]
        discriminant: Identifier[473,474] name="a"
        cases[0]: SwitchCase[476,487]
          test: Literal[481,482] value=1 raw="1"
          consequent: ExpressionStatement[483,487]
            expression: CallExpression[483,486]
              callee: Identifier[483,484] name="f"
        cases[1]: SwitchCase[487,498]
          consequent: ExpressionStatement[495,498]
            expression: CallExpression[495,498]
              callee: Identifier[495,496] name="g"
    alternate: ExpressionStatement[505,509]
      expression: CallExpression[505,508]
        callee: Identifier[505,506] name="h"
  body[13]: SwitchStatement[509,556]
    discriminant: Identifier[516,517] name="a"
    cases[0]: SwitchCase[527,544]
      test: Literal[532,533] value=1 raw="1"
      consequent[0]: ExpressionStatement[534,538]
        expression: CallExpression[534,537]
          callee: Identifier[534,535] name="b"
      consequent[1]: BreakStatement[538,544]
    cases[1]: SwitchCase[544,555]
      consequent: ExpressionStatement[552,555]
        expression: CallExpression[552,555]
          callee: Identifier[552,553] name="c"
  body[14]: SwitchStatement[556,597]
    discriminant: CallExpression[563,566]
      callee: Identifier[563,564] name="b"
    cases[0]: SwitchCase[568,585]
      test: Literal[573,574] value=1 raw="1"
      consequent[0]: ExpressionStatement[575,579]
        expression: CallExpression[575,578]
          callee: Identifier[575,576] name="c"
      consequent[1]: BreakStatement[579,585]
    cases[1]: SwitchCase[585,596]
      consequent: ExpressionStatement[593,596]
        expression: CallExpression[593,596]
          callee: Identifier[593,594] name="d"
  body[15]: SwitchStatement[597,638]
    discriminant: Identifier[604,605] name="a"
    cases[0]: SwitchCase[607,626]
      test: CallExpression[612,615]
        callee: Identifier[612,613] name="f"
      consequent[0]: ExpressionStatement[616,620]
        expression: CallExpression[616,619]
          callee: Identifier[616,617] name="c"
      consequent[1]: BreakStatement[620,626]
    cases[1]: SwitchCase[626,637]
      consequent: ExpressionStatement[634,637]
        expression: CallExpression[634,637]
          callee: Identifier[634,635] name="d"
```

## prints {"mode":"beautify"}: code

```
switch (a) {
  case 1:
    b();
    break;
  default:
    c();
}
switch (a) {
  case 1:
    b();
  default:
    c();
}
switch (a) {
  default:
    c();
    break;
  case 1:
    b();
}
switch (a) {
  default:
    c();
  case 1:
    b();
}
switch (a) {
  default:
    b();
    break;
  case 1:
}
switch (a) {
  case 1:
    break;
  default:
    b();
}
switch (a) {
  case 1:
    b();
    break;
  default:
    if (y) z();
}
w();
switch (a) {
  case 1:
    if (y) z();
    break;
  default:
    w();
}
switch (a) {
  case 1:
    {
      let q = g();
      f(q, q);
    }
    break;
  default:
    h();
}
switch (a) {
  case 1:
    f();
    if (x) break;
    g();
    break;
  default:
    h();
}
for (;;) switch (a) {
  case 1:
    f();
    break;
  default:
    g();
}
if (x) {
  switch (a) {
    case 1:
      f();
    default:
      g();
  }
} else h();
switch (a) {
  case 1:
    b();
    break;
  default:
    c();
}
switch (b()) {
  case 1:
    c();
    break;
  default:
    d();
}
switch (a) {
  case f():
    c();
    break;
  default:
    d();
}
```

## prints {"mode":"minify"}: code

```
switch(a){case 1:b();break;default:c()}switch(a){case 1:b();default:c()}switch(a){default:c();break;case 1:b()}switch(a){default:c();case 1:b()}switch(a){default:b();break;case 1:}switch(a){case 1:break;default:b()}switch(a){case 1:b();break;default:if(y)z()}w();switch(a){case 1:if(y)z();break;default:w()}switch(a){case 1:{let q=g();f(q,q)}break;default:h()}switch(a){case 1:f();if(x)break;g();break;default:h()}for(;;)switch(a){case 1:f();break;default:g()}if(x){switch(a){case 1:f();default:g()}}else h();switch(a){case 1:b();break;default:c()}switch(b()){case 1:c();break;default:d()}switch(a){case f():c();break;default:d()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
a===1?b():c(),a===1&&b(),c(),a===1?b():c(),a!==1&&c(),b(),a===1||b(),a!==1&&b(),a===1?b():y&&z(),w(),a===1?y&&z():w();if(a===1){let a=g();f(a,a)}else h();switch(a){case 1:f();if(x)break;g();break;default:h()}for(;;)a===1?f():g();x?(a===1&&f(),g()):h();switch(a){/*! c */case 1:b();break;default:c()}b()===1?c():d(),a===f()?c():d();
```

## prints {"mode":"copy"}: code

```
switch(a){case 1:b();break;default:c()}switch(a){case 1:b();default:c()}switch(a){default:c();break;case 1:b()}switch(a){default:c();case 1:b()}switch(a){default:b();break;case 1:}switch(a){case 1:break;default:b()}switch(a){case 1:b();break;default:if(y)z()}w();switch(a){case 1:if(y)z();break;default:w()}switch(a){case 1:{let q=g();f(q,q)}break;default:h()}switch(a){case 1:f();if(x)break;g();break;default:h()}for(;;)switch(a){case 1:f();break;default:g()}if(x){switch(a){case 1:f();default:g()}}else h();switch(a){/*! c */case 1:b();break;default:c()}switch(b()){case 1:c();break;default:d()}switch(a){case f():c();break;default:d()}
```
