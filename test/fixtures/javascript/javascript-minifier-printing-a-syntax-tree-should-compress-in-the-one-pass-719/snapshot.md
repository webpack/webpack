## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[14,15] switch[16,22] ([23,24] name[24,25] )[25,26] {[27,28] case[29,33] name[34,35] ([35,36] )[36,37] :[37,38] }[39,40] }[41,42] function[43,51] name[52,53] ([53,54] )[54,55] {[56,57] switch[58,64] ([65,66] name[66,67] ([67,68] )[68,69] )[69,70] {[71,72] case[73,77] name[78,79] ([79,80] )[80,81] :[81,82] case[83,87] num[88,89] :[89,90] default[91,98] :[98,99] }[100,101] }[102,103] function[104,112] name[113,114] ([114,115] name[115,116] )[116,117] {[118,119] switch[120,126] ([127,128] name[128,129] )[129,130] {[131,132] case[133,137] name[138,139] ([139,140] )[140,141] :[141,142] break[143,148] ;[148,149] default[150,157] :[157,158] break[159,164] ;[164,165] }[166,167] }[168,169] function[170,178] name[179,180] ([180,181] name[181,182] )[182,183] {[184,185] switch[186,192] ([193,194] name[194,195] )[195,196] {[197,198] case[199,203] name[204,205] ([205,206] )[206,207] :[207,208] case[209,213] name[214,215] ([215,216] )[216,217] :[217,218] }[219,220] }[221,222] function[223,231] name[232,233] ([233,234] name[234,235] )[235,236] {[237,238] switch[239,245] ([246,247] name[247,248] )[248,249] {[250,251] case[252,256] num[257,258] :[258,259] case[260,264] name[265,266] ([266,267] )[267,268] :[268,269] }[270,271] }[272,273] function[274,282] name[283,284] ([284,285] name[285,286] )[286,287] {[288,289] switch[290,296] ([297,298] name[298,299] )[299,300] {[301,302] case[303,307] name[308,309] ([309,310] )[310,311] :[311,312] case[313,317] num[318,319] :[319,320] name[321,322] ([322,323] )[323,324] ;[324,325] }[326,327] }[328,329] function[330,338] name[339,340] ([340,341] name[341,342] ,[342,343] name[344,345] )[345,346] {[347,348] if[349,351] ([352,353] name[353,354] )[354,355] switch[356,362] ([363,364] name[364,365] )[365,366] {[367,368] case[369,373] name[374,375] ([375,376] )[376,377] :[377,378] }[379,380] else[381,385] name[386,387] ([387,388] )[388,389] ;[389,390] }[391,392] function[393,401] name[402,403] ([403,404] name[404,405] )[405,406] {[407,408] switch[409,415] ([416,417] name[417,418] )[418,419] {[420,421] case[422,426] ([427,428] name[428,429] ([429,430] )[430,431] ,[431,432] name[433,434] ([434,435] )[435,436] )[436,437] :[437,438] }[439,440] }[441,442] function[443,451] name[452,453] ([453,454] name[454,455] )[455,456] {[457,458] switch[459,465] ([466,467] name[467,468] )[468,469] {[470,471] case[472,476] name[477,478] =[479,480] num[481,482] :[482,483] }[484,485] }[486,487] function[488,496] name[497,498] ([498,499] name[499,500] )[500,501] {[502,503] switch[504,510] ([511,512] name[512,513] )[513,514] {[515,516] default[517,524] :[524,525] case[526,530] name[531,532] ([532,533] )[533,534] :[534,535] case[536,540] num[541,542] :[542,543] }[544,545] }[546,547] switch[548,554] ([555,556] name[556,557] )[557,558] {[559,560] case[561,565] name[566,567] ([567,568] )[568,569] :[569,570] }[571,572] function[573,581] name[582,583] ([583,584] name[584,585] )[585,586] {[587,588] switch[589,595] ([596,597] name[597,598] )[598,599] {[600,601] comment[602,610|604,608|602,604]/* case[611,615] name[616,617] ([617,618] )[618,619] :[619,620] }[621,622] }[623,624] end=625
```

## parses: tree

```
Program[0,625] sourceType="module"
  body[0]: FunctionDeclaration[0,42]
    id: Identifier[9,10] name="a"
    params: Identifier[11,12] name="x"
    body: BlockStatement[14,42]
      body: SwitchStatement[16,40]
        discriminant: Identifier[24,25] name="x"
        cases: SwitchCase[29,38]
          test: CallExpression[34,37]
            callee: Identifier[34,35] name="g"
  body[1]: FunctionDeclaration[43,103]
    id: Identifier[52,53] name="b"
    body: BlockStatement[56,103]
      body: SwitchStatement[58,101]
        discriminant: CallExpression[66,69]
          callee: Identifier[66,67] name="g"
        cases[0]: SwitchCase[73,82]
          test: CallExpression[78,81]
            callee: Identifier[78,79] name="h"
        cases[1]: SwitchCase[83,90]
          test: Literal[88,89] value=1 raw="1"
        cases[2]: SwitchCase[91,99]
  body[2]: FunctionDeclaration[104,169]
    id: Identifier[113,114] name="c"
    params: Identifier[115,116] name="x"
    body: BlockStatement[118,169]
      body: SwitchStatement[120,167]
        discriminant: Identifier[128,129] name="x"
        cases[0]: SwitchCase[133,149]
          test: CallExpression[138,141]
            callee: Identifier[138,139] name="g"
          consequent: BreakStatement[143,149]
        cases[1]: SwitchCase[150,165]
          consequent: BreakStatement[159,165]
  body[3]: FunctionDeclaration[170,222]
    id: Identifier[179,180] name="d"
    params: Identifier[181,182] name="x"
    body: BlockStatement[184,222]
      body: SwitchStatement[186,220]
        discriminant: Identifier[194,195] name="x"
        cases[0]: SwitchCase[199,208]
          test: CallExpression[204,207]
            callee: Identifier[204,205] name="g"
        cases[1]: SwitchCase[209,218]
          test: CallExpression[214,217]
            callee: Identifier[214,215] name="h"
  body[4]: FunctionDeclaration[223,273]
    id: Identifier[232,233] name="e"
    params: Identifier[234,235] name="x"
    body: BlockStatement[237,273]
      body: SwitchStatement[239,271]
        discriminant: Identifier[247,248] name="x"
        cases[0]: SwitchCase[252,259]
          test: Literal[257,258] value=1 raw="1"
        cases[1]: SwitchCase[260,269]
          test: CallExpression[265,268]
            callee: Identifier[265,266] name="h"
  body[5]: FunctionDeclaration[274,329]
    id: Identifier[283,284] name="f"
    params: Identifier[285,286] name="x"
    body: BlockStatement[288,329]
      body: SwitchStatement[290,327]
        discriminant: Identifier[298,299] name="x"
        cases[0]: SwitchCase[303,312]
          test: CallExpression[308,311]
            callee: Identifier[308,309] name="g"
        cases[1]: SwitchCase[313,325]
          test: Literal[318,319] value=2 raw="2"
          consequent: ExpressionStatement[321,325]
            expression: CallExpression[321,324]
              callee: Identifier[321,322] name="h"
  body[6]: FunctionDeclaration[330,392]
    id: Identifier[339,340] name="i"
    params[0]: Identifier[341,342] name="x"
    params[1]: Identifier[344,345] name="c"
    body: BlockStatement[347,392]
      body: IfStatement[349,390]
        test: Identifier[353,354] name="c"
        consequent: SwitchStatement[356,380]
          discriminant: Identifier[364,365] name="x"
          cases: SwitchCase[369,378]
            test: CallExpression[374,377]
              callee: Identifier[374,375] name="g"
        alternate: ExpressionStatement[386,390]
          expression: CallExpression[386,389]
            callee: Identifier[386,387] name="h"
  body[7]: FunctionDeclaration[393,442]
    id: Identifier[402,403] name="j"
    params: Identifier[404,405] name="x"
    body: BlockStatement[407,442]
      body: SwitchStatement[409,440]
        discriminant: Identifier[417,418] name="x"
        cases: SwitchCase[422,438]
          test: SequenceExpression[428,436]
            expressions[0]: CallExpression[428,431]
              callee: Identifier[428,429] name="a"
            expressions[1]: CallExpression[433,436]
              callee: Identifier[433,434] name="b"
  body[8]: FunctionDeclaration[443,487]
    id: Identifier[452,453] name="k"
    params: Identifier[454,455] name="x"
    body: BlockStatement[457,487]
      body: SwitchStatement[459,485]
        discriminant: Identifier[467,468] name="x"
        cases: SwitchCase[472,483]
          test: AssignmentExpression[477,482] operator="="
            left: Identifier[477,478] name="y"
            right: Literal[481,482] value=1 raw="1"
  body[9]: FunctionDeclaration[488,547]
    id: Identifier[497,498] name="l"
    params: Identifier[499,500] name="x"
    body: BlockStatement[502,547]
      body: SwitchStatement[504,545]
        discriminant: Identifier[512,513] name="x"
        cases[0]: SwitchCase[517,525]
        cases[1]: SwitchCase[526,535]
          test: CallExpression[531,534]
            callee: Identifier[531,532] name="g"
        cases[2]: SwitchCase[536,543]
          test: Literal[541,542] value=2 raw="2"
  body[10]: SwitchStatement[548,572]
    discriminant: Identifier[556,557] name="x"
    cases: SwitchCase[561,570]
      test: CallExpression[566,569]
        callee: Identifier[566,567] name="g"
  body[11]: FunctionDeclaration[573,624]
    id: Identifier[582,583] name="m"
    params: Identifier[584,585] name="x"
    body: BlockStatement[587,624]
      body: SwitchStatement[589,622]
        discriminant: Identifier[597,598] name="x"
        cases: SwitchCase[611,620]
          test: CallExpression[616,619]
            callee: Identifier[616,617] name="g"
```

## prints {"mode":"beautify"}: code

```
function a(x) {
  switch (x) {
    case g():
  }
}
function b() {
  switch (g()) {
    case h():
    case 1:
    default:
  }
}
function c(x) {
  switch (x) {
    case g():
    break;
    default:
    break;
  }
}
function d(x) {
  switch (x) {
    case g():
    case h():
  }
}
function e(x) {
  switch (x) {
    case 1:
    case h():
  }
}
function f(x) {
  switch (x) {
    case g():
    case 2:
    h();
  }
}
function i(x, c) {
  if (c) switch (x) {
    case g():
  } else h();
}
function j(x) {
  switch (x) {
    case a(), b():
  }
}
function k(x) {
  switch (x) {
    case y = 1:
  }
}
function l(x) {
  switch (x) {
    default:
    case g():
    case 2:
  }
}
switch (x) {
  case g():
}
function m(x) {
  switch (x) {
    case g():
  }
}
```

## prints {"mode":"minify"}: code

```
function a(x){switch(x){case g():}}function b(){switch(g()){case h():case 1:default:}}function c(x){switch(x){case g():break;default:break}}function d(x){switch(x){case g():case h():}}function e(x){switch(x){case 1:case h():}}function f(x){switch(x){case g():case 2:h()}}function i(x,c){if(c)switch(x){case g():}else h()}function j(x){switch(x){case a(),b():}}function k(x){switch(x){case y=1:}}function l(x){switch(x){default:case g():case 2:}}switch(x){case g():}function m(x){switch(x){case g():}}
```

## prints {"mode":"minify","compress":{},"mangle":{"toplevel":false}}: code

```
function a(c){g()}function b(){g(),h()}function c(c){g()}function d(c){switch(c){case g():case h():}}function e(c){switch(c){case 1:case h():}}function f(c){switch(c){case g():case 2:h()}}function i(c,s){if(s)g();else h()}function j(c){a(),b()}function k(c){y=1}function l(c){g()}x,g();function m(c){switch(c){/*! c */case g():}}
```

## prints {"mode":"copy"}: code

```
function a(x) { switch (x) { case g(): } }
function b() { switch (g()) { case h(): case 1: default: } }
function c(x) { switch (x) { case g(): break; default: break; } }
function d(x) { switch (x) { case g(): case h(): } }
function e(x) { switch (x) { case 1: case h(): } }
function f(x) { switch (x) { case g(): case 2: h(); } }
function i(x, c) { if (c) switch (x) { case g(): } else h(); }
function j(x) { switch (x) { case (a(), b()): } }
function k(x) { switch (x) { case y = 1: } }
function l(x) { switch (x) { default: case g(): case 2: } }
switch (x) { case g(): }
function m(x) { switch (x) { /*! c */ case g(): } }

```
