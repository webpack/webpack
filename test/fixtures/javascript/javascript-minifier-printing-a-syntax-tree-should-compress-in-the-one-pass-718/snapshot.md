## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[14,15] switch[16,22] ([23,24] name[24,25] )[25,26] {[27,28] case[29,33] num[34,35] :[35,36] name[37,38] :[38,39] break[40,45] ;[45,46] name[47,48] ([48,49] )[49,50] ;[50,51] default[52,59] :[59,60] name[61,62] :[62,63] break[64,69] ;[69,70] name[71,72] ([72,73] )[73,74] ;[74,75] }[76,77] }[78,79] function[80,88] name[89,90] ([90,91] )[91,92] {[93,94] for[95,98] ([99,100] ;[100,101] ;[101,102] )[102,103] {[104,105] name[106,107] :[107,108] break[109,114] ;[114,115] name[116,117] ([117,118] )[118,119] ;[119,120] }[121,122] }[123,124] function[125,133] name[134,135] ([135,136] )[136,137] {[138,139] name[140,141] :[141,142] return[143,149] num[150,151] ;[151,152] name[153,154] ([154,155] )[155,156] ;[156,157] }[158,159] function[160,168] name[169,170] ([170,171] name[171,172] )[172,173] {[174,175] switch[176,182] ([183,184] name[184,185] )[185,186] {[187,188] case[189,193] num[194,195] :[195,196] name[197,198] ([198,199] )[199,200] ;[200,201] name[202,203] :[203,204] break[205,210] ;[210,211] default[212,219] :[219,220] name[221,222] ([222,223] )[223,224] ;[224,225] }[226,227] }[228,229] function[230,238] name[239,240] ([240,241] )[241,242] {[243,244] switch[245,251] ([252,253] num[253,254] )[254,255] {[256,257] case[258,262] num[263,264] :[264,265] name[266,267] ([267,268] )[268,269] ;[269,270] name[271,272] :[272,273] break[274,279] ;[279,280] name[281,282] ([282,283] )[283,284] ;[284,285] default[286,293] :[293,294] name[295,296] ([296,297] )[297,298] ;[298,299] }[300,301] }[302,303] function[304,312] name[313,314] ([314,315] )[315,316] {[317,318] for[319,322] ([323,324] ;[324,325] ;[325,326] )[326,327] {[328,329] name[330,331] :[331,332] break[333,338] name[339,340] ;[340,341] name[342,343] ([343,344] )[344,345] ;[345,346] }[347,348] }[349,350] function[351,359] name[360,361] ([361,362] )[362,363] {[364,365] name[366,367] :[367,368] {[369,370] break[371,376] name[377,378] ;[378,379] name[380,381] ([381,382] )[382,383] ;[383,384] }[385,386] name[387,388] ([388,389] )[389,390] ;[390,391] }[392,393] function[394,402] name[403,404] ([404,405] name[405,406] )[406,407] {[408,409] switch[410,416] ([417,418] name[418,419] )[419,420] {[421,422] case[423,427] num[428,429] :[429,430] break[431,436] ;[436,437] name[438,439] ([439,440] )[440,441] ;[441,442] default[443,450] :[450,451] break[452,457] ;[457,458] name[459,460] ([460,461] )[461,462] ;[462,463] }[464,465] }[466,467] function[468,476] name[477,478] ([478,479] name[479,480] )[480,481] {[482,483] switch[484,490] ([491,492] name[492,493] )[493,494] {[495,496] case[497,501] num[502,503] :[503,504] name[505,506] ([506,507] )[507,508] ;[508,509] comment[510,518|512,516|510,512]/* name[519,520] :[520,521] break[522,527] ;[527,528] default[529,536] :[536,537] name[538,539] ([539,540] )[540,541] ;[541,542] }[543,544] }[545,546] end=547
```

## parses: tree

```
Program[0,547] sourceType="module"
  body[0]: FunctionDeclaration[0,79]
    id: Identifier[9,10] name="a"
    params: Identifier[11,12] name="x"
    body: BlockStatement[14,79]
      body: SwitchStatement[16,77]
        discriminant: Identifier[24,25] name="x"
        cases[0]: SwitchCase[29,51]
          test: Literal[34,35] value=1 raw="1"
          consequent[0]: LabeledStatement[37,46]
            label: Identifier[37,38] name="y"
            body: BreakStatement[40,46]
          consequent[1]: ExpressionStatement[47,51]
            expression: CallExpression[47,50]
              callee: Identifier[47,48] name="g"
        cases[1]: SwitchCase[52,75]
          consequent[0]: LabeledStatement[61,70]
            label: Identifier[61,62] name="z"
            body: BreakStatement[64,70]
          consequent[1]: ExpressionStatement[71,75]
            expression: CallExpression[71,74]
              callee: Identifier[71,72] name="h"
  body[1]: FunctionDeclaration[80,124]
    id: Identifier[89,90] name="b"
    body: BlockStatement[93,124]
      body: ForStatement[95,122]
        body: BlockStatement[104,122]
          body[0]: LabeledStatement[106,115]
            label: Identifier[106,107] name="y"
            body: BreakStatement[109,115]
          body[1]: ExpressionStatement[116,120]
            expression: CallExpression[116,119]
              callee: Identifier[116,117] name="g"
  body[2]: FunctionDeclaration[125,159]
    id: Identifier[134,135] name="c"
    body: BlockStatement[138,159]
      body[0]: LabeledStatement[140,152]
        label: Identifier[140,141] name="y"
        body: ReturnStatement[143,152]
          argument: Literal[150,151] value=1 raw="1"
      body[1]: ExpressionStatement[153,157]
        expression: CallExpression[153,156]
          callee: Identifier[153,154] name="g"
  body[3]: FunctionDeclaration[160,229]
    id: Identifier[169,170] name="d"
    params: Identifier[171,172] name="x"
    body: BlockStatement[174,229]
      body: SwitchStatement[176,227]
        discriminant: Identifier[184,185] name="x"
        cases[0]: SwitchCase[189,211]
          test: Literal[194,195] value=1 raw="1"
          consequent[0]: ExpressionStatement[197,201]
            expression: CallExpression[197,200]
              callee: Identifier[197,198] name="p"
          consequent[1]: LabeledStatement[202,211]
            label: Identifier[202,203] name="y"
            body: BreakStatement[205,211]
        cases[1]: SwitchCase[212,225]
          consequent: ExpressionStatement[221,225]
            expression: CallExpression[221,224]
              callee: Identifier[221,222] name="q"
  body[4]: FunctionDeclaration[230,303]
    id: Identifier[239,240] name="e"
    body: BlockStatement[243,303]
      body: SwitchStatement[245,301]
        discriminant: Literal[253,254] value=1 raw="1"
        cases[0]: SwitchCase[258,285]
          test: Literal[263,264] value=1 raw="1"
          consequent[0]: ExpressionStatement[266,270]
            expression: CallExpression[266,269]
              callee: Identifier[266,267] name="p"
          consequent[1]: LabeledStatement[271,280]
            label: Identifier[271,272] name="y"
            body: BreakStatement[274,280]
          consequent[2]: ExpressionStatement[281,285]
            expression: CallExpression[281,284]
              callee: Identifier[281,282] name="q"
        cases[1]: SwitchCase[286,299]
          consequent: ExpressionStatement[295,299]
            expression: CallExpression[295,298]
              callee: Identifier[295,296] name="r"
  body[5]: FunctionDeclaration[304,350]
    id: Identifier[313,314] name="k"
    body: BlockStatement[317,350]
      body: ForStatement[319,348]
        body: BlockStatement[328,348]
          body[0]: LabeledStatement[330,341]
            label: Identifier[330,331] name="y"
            body: BreakStatement[333,341]
              label: Identifier[339,340] name="y"
          body[1]: ExpressionStatement[342,346]
            expression: CallExpression[342,345]
              callee: Identifier[342,343] name="g"
  body[6]: FunctionDeclaration[351,393]
    id: Identifier[360,361] name="m"
    body: BlockStatement[364,393]
      body[0]: LabeledStatement[366,386]
        label: Identifier[366,367] name="y"
        body: BlockStatement[369,386]
          body[0]: BreakStatement[371,379]
            label: Identifier[377,378] name="y"
          body[1]: ExpressionStatement[380,384]
            expression: CallExpression[380,383]
              callee: Identifier[380,381] name="g"
      body[1]: ExpressionStatement[387,391]
        expression: CallExpression[387,390]
          callee: Identifier[387,388] name="h"
  body[7]: FunctionDeclaration[394,467]
    id: Identifier[403,404] name="n"
    params: Identifier[405,406] name="x"
    body: BlockStatement[408,467]
      body: SwitchStatement[410,465]
        discriminant: Identifier[418,419] name="x"
        cases[0]: SwitchCase[423,442]
          test: Literal[428,429] value=1 raw="1"
          consequent[0]: BreakStatement[431,437]
          consequent[1]: ExpressionStatement[438,442]
            expression: CallExpression[438,441]
              callee: Identifier[438,439] name="g"
        cases[1]: SwitchCase[443,463]
          consequent[0]: BreakStatement[452,458]
          consequent[1]: ExpressionStatement[459,463]
            expression: CallExpression[459,462]
              callee: Identifier[459,460] name="h"
  body[8]: FunctionDeclaration[468,546]
    id: Identifier[477,478] name="p"
    params: Identifier[479,480] name="x"
    body: BlockStatement[482,546]
      body: SwitchStatement[484,544]
        discriminant: Identifier[492,493] name="x"
        cases[0]: SwitchCase[497,528]
          test: Literal[502,503] value=1 raw="1"
          consequent[0]: ExpressionStatement[505,509]
            expression: CallExpression[505,508]
              callee: Identifier[505,506] name="q"
          consequent[1]: LabeledStatement[519,528]
            label: Identifier[519,520] name="y"
            body: BreakStatement[522,528]
        cases[1]: SwitchCase[529,542]
          consequent: ExpressionStatement[538,542]
            expression: CallExpression[538,541]
              callee: Identifier[538,539] name="r"
```

## prints {"mode":"beautify"}: code

```
function a(x) {
  switch (x) {
    case 1:
      y: break;
      g();
    default:
      z: break;
      h();
  }
}
function b() {
  for (;;) {
    y: break;
    g();
  }
}
function c() {
  y: return 1;
  g();
}
function d(x) {
  switch (x) {
    case 1:
      p();
      y: break;
    default:
      q();
  }
}
function e() {
  switch (1) {
    case 1:
      p();
      y: break;
      q();
    default:
      r();
  }
}
function k() {
  for (;;) {
    y: break y;
    g();
  }
}
function m() {
  y: {
    break y;
    g();
  }
  h();
}
function n(x) {
  switch (x) {
    case 1:
      break;
      g();
    default:
      break;
      h();
  }
}
function p(x) {
  switch (x) {
    case 1:
      q();
      y: break;
    default:
      r();
  }
}
```

## prints {"mode":"minify"}: code

```
function a(x){switch(x){case 1:y:break;g();default:z:break;h()}}function b(){for(;;){y:break;g()}}function c(){y:return 1;g()}function d(x){switch(x){case 1:p();y:break;default:q()}}function e(){switch(1){case 1:p();y:break;q();default:r()}}function k(){for(;;){y:break y;g()}}function m(){y:{break y;g()}h()}function n(x){switch(x){case 1:break;g();default:break;h()}}function p(x){switch(x){case 1:q();y:break;default:r()}}
```

## prints {"mode":"minify","compress":{},"mangle":{"toplevel":false}}: code

```
function a(e){}function b(){for(;;)break}function c(){return 1}function d(e){e===1?p():q()}function e(){p()}function k(){for(;;)g()}function m(){h()}function n(e){}function p(e){switch(e){case 1:q();/*! c */e:break;default:r()}}
```

## prints {"mode":"copy"}: code

```
function a(x) { switch (x) { case 1: y: break; g(); default: z: break; h(); } }
function b() { for (;;) { y: break; g(); } }
function c() { y: return 1; g(); }
function d(x) { switch (x) { case 1: p(); y: break; default: q(); } }
function e() { switch (1) { case 1: p(); y: break; q(); default: r(); } }
function k() { for (;;) { y: break y; g(); } }
function m() { y: { break y; g(); } h(); }
function n(x) { switch (x) { case 1: break; g(); default: break; h(); } }
function p(x) { switch (x) { case 1: q(); /*! c */ y: break; default: r(); } }

```
