## tokenizes: tokens

```
switch[0,6] ([7,8] name[8,9] )[9,10] {[11,12] case[13,17] num[18,19] :[19,20] name[21,22] ([22,23] )[23,24] ;[24,25] break[26,31] ;[31,32] case[33,37] num[38,39] :[39,40] name[41,42] ([42,43] )[43,44] ;[44,45] break[46,51] ;[51,52] case[53,57] num[58,59] :[59,60] name[61,62] ([62,63] )[63,64] ;[64,65] }[66,67] switch[68,74] ([75,76] name[76,77] )[77,78] {[79,80] case[81,85] string[86,89|87,88]="a" :[89,90] name[91,92] ([92,93] )[93,94] ;[94,95] break[96,101] ;[101,102] default[103,110] :[110,111] name[112,113] ([113,114] )[114,115] ;[115,116] break[117,122] ;[122,123] case[124,128] num[129,130] :[130,131] name[132,133] ([133,134] )[134,135] ;[135,136] }[137,138] function[139,147] name[148,149] ([149,150] )[150,151] {[152,153] switch[154,160] ([161,162] name[162,163] )[163,164] {[165,166] case[167,171] num[172,173] :[173,174] return[175,181] num[182,183] ;[183,184] case[185,189] num[190,191] :[191,192] return[193,199] num[200,201] ;[201,202] case[203,207] num[208,209] :[209,210] return[211,217] num[218,219] ;[219,220] }[221,222] }[223,224] switch[225,231] ([232,233] name[233,234] )[234,235] {[236,237] case[238,242] num[243,244] :[244,245] name[246,247] ([247,248] )[248,249] ;[249,250] case[251,255] num[256,257] :[257,258] name[259,260] ([260,261] )[261,262] ;[262,263] break[264,269] ;[269,270] case[271,275] num[276,277] :[277,278] name[279,280] ([280,281] )[281,282] ;[282,283] }[284,285] switch[286,292] ([293,294] name[294,295] )[295,296] {[297,298] case[299,303] num[304,305] :[305,306] name[307,308] ([308,309] )[309,310] ;[310,311] break[312,317] ;[317,318] case[319,323] num[324,325] :[325,326] name[327,328] ([328,329] )[329,330] ;[330,331] }[332,333] switch[334,340] ([341,342] name[342,343] )[343,344] {[345,346] case[347,351] num[352,353] :[353,354] name[355,356] ([356,357] )[357,358] ;[358,359] break[360,365] ;[365,366] case[367,371] num[372,373] :[373,374] name[375,376] ([376,377] )[377,378] ;[378,379] case[380,384] num[385,386] :[386,387] name[388,389] ([389,390] )[390,391] ;[391,392] }[393,394] switch[395,401] ([402,403] name[403,404] )[404,405] {[406,407] case[408,412] num[413,414] :[414,415] name[416,417] ([417,418] )[418,419] ;[419,420] break[421,426] ;[426,427] case[428,432] num[433,434] :[434,435] comment[436,446|438,444|436,438]/* name[447,448] ([448,449] )[449,450] ;[450,451] break[452,457] ;[457,458] case[459,463] num[464,465] :[465,466] name[467,468] ([468,469] )[469,470] ;[470,471] }[472,473] switch[474,480] ([481,482] name[482,483] )[483,484] {[485,486] case[487,491] num[492,493] :[493,494] break[495,500] ;[500,501] case[502,506] num[507,508] :[508,509] break[510,515] ;[515,516] case[517,521] num[522,523] :[523,524] name[525,526] ([526,527] )[527,528] ;[528,529] }[530,531] switch[532,538] ([539,540] name[540,541] )[541,542] {[543,544] case[545,549] num[550,551] :[551,552] name[553,554] ([554,555] )[555,556] ;[556,557] case[558,562] num[563,564] :[564,565] name[566,567] ([567,568] )[568,569] ;[569,570] case[571,575] num[576,577] :[577,578] name[579,580] ([580,581] )[581,582] ;[582,583] }[584,585] switch[586,592] ([593,594] name[594,595] )[595,596] {[597,598] case[599,603] num[604,605] :[605,606] name[607,608] ([608,609] )[609,610] ;[610,611] break[612,617] ;[617,618] case[619,623] num[624,625] :[625,626] name[627,628] ([628,629] )[629,630] ;[630,631] case[632,636] num[637,638] :[638,639] case[640,644] num[645,646] :[646,647] default[648,655] :[655,656] name[657,658] ([658,659] )[659,660] ;[660,661] }[662,663] end=664
```

## parses: tree

```
Program[0,664] sourceType="module"
  body[0]: SwitchStatement[0,67]
    discriminant: Identifier[8,9] name="x"
    cases[0]: SwitchCase[13,32]
      test: Literal[18,19] value=1 raw="1"
      consequent[0]: ExpressionStatement[21,25]
        expression: CallExpression[21,24]
          callee: Identifier[21,22] name="f"
      consequent[1]: BreakStatement[26,32]
    cases[1]: SwitchCase[33,52]
      test: Literal[38,39] value=2 raw="2"
      consequent[0]: ExpressionStatement[41,45]
        expression: CallExpression[41,44]
          callee: Identifier[41,42] name="f"
      consequent[1]: BreakStatement[46,52]
    cases[2]: SwitchCase[53,65]
      test: Literal[58,59] value=3 raw="3"
      consequent: ExpressionStatement[61,65]
        expression: CallExpression[61,64]
          callee: Identifier[61,62] name="g"
  body[1]: SwitchStatement[68,138]
    discriminant: Identifier[76,77] name="x"
    cases[0]: SwitchCase[81,102]
      test: Literal[86,89] value="a" raw="\"a\""
      consequent[0]: ExpressionStatement[91,95]
        expression: CallExpression[91,94]
          callee: Identifier[91,92] name="f"
      consequent[1]: BreakStatement[96,102]
    cases[1]: SwitchCase[103,123]
      consequent[0]: ExpressionStatement[112,116]
        expression: CallExpression[112,115]
          callee: Identifier[112,113] name="f"
      consequent[1]: BreakStatement[117,123]
    cases[2]: SwitchCase[124,136]
      test: Literal[129,130] value=3 raw="3"
      consequent: ExpressionStatement[132,136]
        expression: CallExpression[132,135]
          callee: Identifier[132,133] name="g"
  body[2]: FunctionDeclaration[139,224]
    id: Identifier[148,149] name="a"
    body: BlockStatement[152,224]
      body: SwitchStatement[154,222]
        discriminant: Identifier[162,163] name="x"
        cases[0]: SwitchCase[167,184]
          test: Literal[172,173] value=1 raw="1"
          consequent: ReturnStatement[175,184]
            argument: Literal[182,183] value=1 raw="1"
        cases[1]: SwitchCase[185,202]
          test: Literal[190,191] value=2 raw="2"
          consequent: ReturnStatement[193,202]
            argument: Literal[200,201] value=1 raw="1"
        cases[2]: SwitchCase[203,220]
          test: Literal[208,209] value=3 raw="3"
          consequent: ReturnStatement[211,220]
            argument: Literal[218,219] value=2 raw="2"
  body[3]: SwitchStatement[225,285]
    discriminant: Identifier[233,234] name="x"
    cases[0]: SwitchCase[238,250]
      test: Literal[243,244] value=1 raw="1"
      consequent: ExpressionStatement[246,250]
        expression: CallExpression[246,249]
          callee: Identifier[246,247] name="f"
    cases[1]: SwitchCase[251,270]
      test: Literal[256,257] value=2 raw="2"
      consequent[0]: ExpressionStatement[259,263]
        expression: CallExpression[259,262]
          callee: Identifier[259,260] name="f"
      consequent[1]: BreakStatement[264,270]
    cases[2]: SwitchCase[271,283]
      test: Literal[276,277] value=3 raw="3"
      consequent: ExpressionStatement[279,283]
        expression: CallExpression[279,282]
          callee: Identifier[279,280] name="g"
  body[4]: SwitchStatement[286,333]
    discriminant: Identifier[294,295] name="x"
    cases[0]: SwitchCase[299,318]
      test: Literal[304,305] value=1 raw="1"
      consequent[0]: ExpressionStatement[307,311]
        expression: CallExpression[307,310]
          callee: Identifier[307,308] name="f"
      consequent[1]: BreakStatement[312,318]
    cases[1]: SwitchCase[319,331]
      test: Literal[324,325] value=2 raw="2"
      consequent: ExpressionStatement[327,331]
        expression: CallExpression[327,330]
          callee: Identifier[327,328] name="f"
  body[5]: SwitchStatement[334,394]
    discriminant: Identifier[342,343] name="x"
    cases[0]: SwitchCase[347,366]
      test: Literal[352,353] value=1 raw="1"
      consequent[0]: ExpressionStatement[355,359]
        expression: CallExpression[355,358]
          callee: Identifier[355,356] name="f"
      consequent[1]: BreakStatement[360,366]
    cases[1]: SwitchCase[367,379]
      test: Literal[372,373] value=2 raw="2"
      consequent: ExpressionStatement[375,379]
        expression: CallExpression[375,378]
          callee: Identifier[375,376] name="f"
    cases[2]: SwitchCase[380,392]
      test: Literal[385,386] value=3 raw="3"
      consequent: ExpressionStatement[388,392]
        expression: CallExpression[388,391]
          callee: Identifier[388,389] name="g"
  body[6]: SwitchStatement[395,473]
    discriminant: Identifier[403,404] name="x"
    cases[0]: SwitchCase[408,427]
      test: Literal[413,414] value=1 raw="1"
      consequent[0]: ExpressionStatement[416,420]
        expression: CallExpression[416,419]
          callee: Identifier[416,417] name="f"
      consequent[1]: BreakStatement[421,427]
    cases[1]: SwitchCase[428,458]
      test: Literal[433,434] value=2 raw="2"
      consequent[0]: ExpressionStatement[447,451]
        expression: CallExpression[447,450]
          callee: Identifier[447,448] name="f"
      consequent[1]: BreakStatement[452,458]
    cases[2]: SwitchCase[459,471]
      test: Literal[464,465] value=3 raw="3"
      consequent: ExpressionStatement[467,471]
        expression: CallExpression[467,470]
          callee: Identifier[467,468] name="g"
  body[7]: SwitchStatement[474,531]
    discriminant: Identifier[482,483] name="x"
    cases[0]: SwitchCase[487,501]
      test: Literal[492,493] value=1 raw="1"
      consequent: BreakStatement[495,501]
    cases[1]: SwitchCase[502,516]
      test: Literal[507,508] value=2 raw="2"
      consequent: BreakStatement[510,516]
    cases[2]: SwitchCase[517,529]
      test: Literal[522,523] value=3 raw="3"
      consequent: ExpressionStatement[525,529]
        expression: CallExpression[525,528]
          callee: Identifier[525,526] name="g"
  body[8]: SwitchStatement[532,585]
    discriminant: Identifier[540,541] name="x"
    cases[0]: SwitchCase[545,557]
      test: Literal[550,551] value=1 raw="1"
      consequent: ExpressionStatement[553,557]
        expression: CallExpression[553,556]
          callee: Identifier[553,554] name="f"
    cases[1]: SwitchCase[558,570]
      test: Literal[563,564] value=2 raw="2"
      consequent: ExpressionStatement[566,570]
        expression: CallExpression[566,569]
          callee: Identifier[566,567] name="f"
    cases[2]: SwitchCase[571,583]
      test: Literal[576,577] value=3 raw="3"
      consequent: ExpressionStatement[579,583]
        expression: CallExpression[579,582]
          callee: Identifier[579,580] name="g"
  body[9]: SwitchStatement[586,663]
    discriminant: Identifier[594,595] name="x"
    cases[0]: SwitchCase[599,618]
      test: Literal[604,605] value=1 raw="1"
      consequent[0]: ExpressionStatement[607,611]
        expression: CallExpression[607,610]
          callee: Identifier[607,608] name="f"
      consequent[1]: BreakStatement[612,618]
    cases[1]: SwitchCase[619,631]
      test: Literal[624,625] value=2 raw="2"
      consequent: ExpressionStatement[627,631]
        expression: CallExpression[627,630]
          callee: Identifier[627,628] name="f"
    cases[2]: SwitchCase[632,639]
      test: Literal[637,638] value=3 raw="3"
    cases[3]: SwitchCase[640,647]
      test: Literal[645,646] value=4 raw="4"
    cases[4]: SwitchCase[648,661]
      consequent: ExpressionStatement[657,661]
        expression: CallExpression[657,660]
          callee: Identifier[657,658] name="g"
```

## prints {"mode":"beautify"}: code

```
switch (x) {
  case 1:
    f();
    break;
  case 2:
    f();
    break;
  case 3:
    g();
}
switch (x) {
  case "a":
    f();
    break;
  default:
    f();
    break;
  case 3:
    g();
}
function a() {
  switch (x) {
    case 1:
      return 1;
    case 2:
      return 1;
    case 3:
      return 2;
  }
}
switch (x) {
  case 1:
    f();
  case 2:
    f();
    break;
  case 3:
    g();
}
switch (x) {
  case 1:
    f();
    break;
  case 2:
    f();
}
switch (x) {
  case 1:
    f();
    break;
  case 2:
    f();
  case 3:
    g();
}
switch (x) {
  case 1:
    f();
    break;
  case 2:
    f();
    break;
  case 3:
    g();
}
switch (x) {
  case 1:
    break;
  case 2:
    break;
  case 3:
    g();
}
switch (x) {
  case 1:
    f();
  case 2:
    f();
  case 3:
    g();
}
switch (x) {
  case 1:
    f();
    break;
  case 2:
    f();
  case 3:
  case 4:
  default:
    g();
}
```

## prints {"mode":"minify"}: code

```
switch(x){case 1:f();break;case 2:f();break;case 3:g()}switch(x){case"a":f();break;default:f();break;case 3:g()}function a(){switch(x){case 1:return 1;case 2:return 1;case 3:return 2}}switch(x){case 1:f();case 2:f();break;case 3:g()}switch(x){case 1:f();break;case 2:f()}switch(x){case 1:f();break;case 2:f();case 3:g()}switch(x){case 1:f();break;case 2:f();break;case 3:g()}switch(x){case 1:break;case 2:break;case 3:g()}switch(x){case 1:f();case 2:f();case 3:g()}switch(x){case 1:f();break;case 2:f();case 3:case 4:default:g()}
```

## prints {"mode":"minify","compress":{},"mangle":{"toplevel":false}}: code

```
switch(x){case 1:case 2:f();break;case 3:g()}switch(x){default:f();break;case 3:g()}function a(){switch(x){case 1:case 2:return 1;case 3:return 2}}switch(x){case 1:f();case 2:f();break;case 3:g()}switch(x){case 1:case 2:f()}switch(x){case 1:f();break;case 2:f();case 3:g()}switch(x){case 1:case 2:f();break;case 3:g()}switch(x){case 1:case 2:break;case 3:g()}switch(x){case 1:f();case 2:f();case 3:g()}switch(x){case 1:f();break;case 2:f();default:g()}
```

## prints {"mode":"copy"}: code

```
switch (x) { case 1: f(); break; case 2: f(); break; case 3: g(); }
switch (x) { case "a": f(); break; default: f(); break; case 3: g(); }
function a() { switch (x) { case 1: return 1; case 2: return 1; case 3: return 2; } }
switch (x) { case 1: f(); case 2: f(); break; case 3: g(); }
switch (x) { case 1: f(); break; case 2: f(); }
switch (x) { case 1: f(); break; case 2: f(); case 3: g(); }
switch (x) { case 1: f(); break; case 2: /* kept */ f(); break; case 3: g(); }
switch (x) { case 1: break; case 2: break; case 3: g(); }
switch (x) { case 1: f(); case 2: f(); case 3: g(); }
switch (x) { case 1: f(); break; case 2: f(); case 3: case 4: default: g(); }

```
