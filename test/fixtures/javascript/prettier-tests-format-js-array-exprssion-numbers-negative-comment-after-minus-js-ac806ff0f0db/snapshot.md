## tokenizes: tokens

```
const[0,5] name[6,13] =[14,15] [[16,17] +/-[17,18] num[18,22] ,[22,23] +/-[23,24] num[24,30] ,[30,31] +/-[31,32] num[32,41] ,[41,42] +/-[42,43] num[43,47] ,[47,48] +/-[48,49] num[49,53] ,[53,54] +/-[54,55] num[55,62] ,[62,63] +/-[63,64] num[64,69] ,[69,70] +/-[70,71] num[71,83] ,[83,84] +/-[84,85] num[85,90] ,[90,91] +/-[91,92] comment[92,103|94,103|92,94]// num[104,110] ,[110,111] +/-[112,113] num[113,122] ,[122,123] +/-[123,124] num[124,127] ,[127,128] +/-[128,129] num[129,134] ,[134,135] +/-[135,136] num[136,149] ,[149,150] +/-[150,151] num[151,153] ,[153,154] +/-[154,155] num[155,157] ,[157,158] +/-[158,159] num[159,167] ,[167,168] +/-[168,169] num[169,174] ,[174,175] +/-[175,176] num[176,177] ,[177,178] +/-[178,179] num[179,187] ,[187,188] +/-[188,189] num[189,195] ,[195,196] +/-[196,197] num[197,199] ,[199,200] num[200,201] ,[201,202] comment[203,214|205,214|203,205]// +/-[215,216] num[216,221] ,[221,222] +/-[222,223] num[223,233] ,[233,234] +/-[235,236] num[236,247] ,[247,248] num[248,252] ,[252,253] +/-[253,254] num[254,263] ,[263,264] num[264,267] ,[267,268] +/-[268,269] num[269,286] ,[286,287] +/-[287,288] num[288,295] ,[295,296] +/-[296,297] num[297,304] ,[304,305] +/-[305,306] num[306,308] ,[308,309] +/-[309,310] num[310,320] ,[320,321] +/-[321,322] num[322,330] ,[330,331] +/-[331,332] num[332,341] ,[341,342] +/-[343,344] num[344,352] ,[352,353] +/-[353,354] num[354,362] ,[362,363] +/-[363,364] num[364,370] ,[370,371] +/-[371,372] num[372,381] ][381,382] ;[382,383] name[385,386] =[387,388] [[389,390] +/-[393,394] comment[395,399|397,397|395,397]/* num[400,402] ,[402,403] num[404,406] ,[406,407] num[408,410] ,[410,411] num[412,414] ,[414,415] num[416,418] ,[418,419] num[420,422] ,[422,423] num[424,426] ,[426,427] num[428,430] ,[430,431] num[432,434] ,[434,435] num[436,438] ,[438,439] num[440,442] ,[442,443] num[444,446] ,[446,447] num[448,450] ,[450,451] num[452,454] ,[454,455] num[456,458] ,[458,459] num[460,462] ,[462,463] num[464,466] ,[466,467] num[468,470] ,[470,471] num[472,478] ][479,480] ;[480,481] end=482
```

## parses: tree

```
Program[0,482] sourceType="module"
  body[0]: VariableDeclaration[0,383] kind="const"
    declarations: VariableDeclarator[6,382]
      id: Identifier[6,13] name="numbers"
      init: ArrayExpression[16,382]
        elements[0]: UnaryExpression[17,22] prefix operator="-"
          argument: Literal[18,22] value=2017 raw="2017"
        elements[1]: UnaryExpression[23,30] prefix operator="-"
          argument: Literal[24,30] value=506252 raw="506252"
        elements[2]: UnaryExpression[31,41] prefix operator="-"
          argument: Literal[32,41] value=744011292 raw="744011292"
        elements[3]: UnaryExpression[42,47] prefix operator="-"
          argument: Literal[43,47] value=7224 raw="7224"
        elements[4]: UnaryExpression[48,53] prefix operator="-"
          argument: Literal[49,53] value=70.4 raw="70.4"
        elements[5]: UnaryExpression[54,62] prefix operator="-"
          argument: Literal[55,62] value=83353.6 raw="83353.6"
        elements[6]: UnaryExpression[63,69] prefix operator="-"
          argument: Literal[64,69] value=708.4 raw="708.4"
        elements[7]: UnaryExpression[70,83] prefix operator="-"
          argument: Literal[71,83] value=174023963.52 raw="174023963.52"
        elements[8]: UnaryExpression[84,90] prefix operator="-"
          argument: Literal[85,90] value=40385 raw="40385"
        elements[9]: UnaryExpression[91,110] prefix operator="-"
          argument: Literal[104,110] value=380014 raw="380014"
        elements[10]: UnaryExpression[112,122] prefix operator="-"
          argument: Literal[113,122] value=253951682 raw="253951682"
        elements[11]: UnaryExpression[123,127] prefix operator="-"
          argument: Literal[124,127] value=728 raw="728"
        elements[12]: UnaryExpression[128,134] prefix operator="-"
          argument: Literal[129,134] value=15.84 raw="15.84"
        elements[13]: UnaryExpression[135,149] prefix operator="-"
          argument: Literal[136,149] value=2058467564.56 raw="2058467564.56"
        elements[14]: UnaryExpression[150,153] prefix operator="-"
          argument: Literal[151,153] value=43 raw="43"
        elements[15]: UnaryExpression[154,157] prefix operator="-"
          argument: Literal[155,157] value=33 raw="33"
        elements[16]: UnaryExpression[158,167] prefix operator="-"
          argument: Literal[159,167] value=85134845 raw="85134845"
        elements[17]: UnaryExpression[168,174] prefix operator="-"
          argument: Literal[169,174] value=67092 raw="67092"
        elements[18]: UnaryExpression[175,177] prefix operator="-"
          argument: Literal[176,177] value=1 raw="1"
        elements[19]: UnaryExpression[178,187] prefix operator="-"
          argument: Literal[179,187] value=78820379 raw="78820379"
        elements[20]: UnaryExpression[188,195] prefix operator="-"
          argument: Literal[189,195] value=2371.6 raw="2371.6"
        elements[21]: UnaryExpression[196,199] prefix operator="-"
          argument: Literal[197,199] value=16 raw="16"
        elements[22]: Literal[200,201] value=7 raw="7"
        elements[23]: UnaryExpression[215,221] prefix operator="-"
          argument: Literal[216,221] value=62454 raw="62454"
        elements[24]: UnaryExpression[222,233] prefix operator="-"
          argument: Literal[223,233] value=4282239912 raw="4282239912"
        elements[25]: UnaryExpression[235,247] prefix operator="-"
          argument: Literal[236,247] value=10816495.36 raw="10816495.36"
        elements[26]: Literal[248,252] value=0.88 raw="0.88"
        elements[27]: UnaryExpression[253,263] prefix operator="-"
          argument: Literal[254,263] value=100622682 raw="100622682"
        elements[28]: Literal[264,267] value=8.8 raw="8.8"
        elements[29]: UnaryExpression[268,286] prefix operator="-"
          argument: Literal[269,286] value=67087.68000000001 raw="67087.68000000001"
        elements[30]: UnaryExpression[287,295] prefix operator="-"
          argument: Literal[288,295] value=3758276 raw="3758276"
        elements[31]: UnaryExpression[296,304] prefix operator="-"
          argument: Literal[297,304] value=25.5211 raw="25.5211"
        elements[32]: UnaryExpression[305,308] prefix operator="-"
          argument: Literal[306,308] value=54 raw="54"
        elements[33]: UnaryExpression[309,320] prefix operator="-"
          argument: Literal[310,320] value=1184265243 raw="1184265243"
        elements[34]: UnaryExpression[321,330] prefix operator="-"
          argument: Literal[322,330] value=46073628 raw="46073628"
        elements[35]: UnaryExpression[331,341] prefix operator="-"
          argument: Literal[332,341] value=280423.44 raw="280423.44"
        elements[36]: UnaryExpression[343,352] prefix operator="-"
          argument: Literal[344,352] value=41833463 raw="41833463"
        elements[37]: UnaryExpression[353,362] prefix operator="-"
          argument: Literal[354,362] value=27961.12 raw="27961.12"
        elements[38]: UnaryExpression[363,370] prefix operator="-"
          argument: Literal[364,370] value=305.36 raw="305.36"
        elements[39]: UnaryExpression[371,381] prefix operator="-"
          argument: Literal[372,381] value=199875.28 raw="199875.28"
  body[1]: ExpressionStatement[385,481]
    expression: AssignmentExpression[385,480] operator="="
      left: Identifier[385,386] name="c"
      right: ArrayExpression[389,480]
        elements[0]: UnaryExpression[393,402] prefix operator="-"
          argument: Literal[400,402] value=66 raw="66"
        elements[1]: Literal[404,406] value=66 raw="66"
        elements[2]: Literal[408,410] value=57 raw="57"
        elements[3]: Literal[412,414] value=45 raw="45"
        elements[4]: Literal[416,418] value=47 raw="47"
        elements[5]: Literal[420,422] value=33 raw="33"
        elements[6]: Literal[424,426] value=53 raw="53"
        elements[7]: Literal[428,430] value=82 raw="82"
        elements[8]: Literal[432,434] value=81 raw="81"
        elements[9]: Literal[436,438] value=76 raw="76"
        elements[10]: Literal[440,442] value=66 raw="66"
        elements[11]: Literal[444,446] value=57 raw="57"
        elements[12]: Literal[448,450] value=45 raw="45"
        elements[13]: Literal[452,454] value=47 raw="47"
        elements[14]: Literal[456,458] value=33 raw="33"
        elements[15]: Literal[460,462] value=53 raw="53"
        elements[16]: Literal[464,466] value=82 raw="82"
        elements[17]: Literal[468,470] value=81 raw="81"
        elements[18]: Literal[472,478] value=223323 raw="223323"
```

## prints {"mode":"beautify"}: code

```
const numbers =
  [
    -2017,
    -506252,
    -744011292,
    -7224,
    -70.4,
    -83353.6,
    -708.4,
    -174023963.52,
    -40385,
    -380014,
    -253951682,
    -728,
    -15.84,
    -2058467564.56,
    -43,
    -33,
    -85134845,
    -67092,
    -1,
    -78820379,
    -2371.6,
    -16,
    7,
    -62454,
    -4282239912,
    -10816495.36,
    .88,
    -100622682,
    8.8,
    -67087.68000000001,
    -3758276,
    -25.5211,
    -54,
    -1184265243,
    -46073628,
    -280423.44,
    -41833463,
    -27961.12,
    -305.36,
    -199875.28
  ];
c =
  [
    -66,
    66,
    57,
    45,
    47,
    33,
    53,
    82,
    81,
    76,
    66,
    57,
    45,
    47,
    33,
    53,
    82,
    81,
    223323
  ];
```

## prints {"mode":"minify"}: code

```
const numbers=[-2017,-506252,-744011292,-7224,-70.4,-83353.6,-708.4,-174023963.52,-40385,-380014,-253951682,-728,-15.84,-2058467564.56,-43,-33,-85134845,-67092,-1,-78820379,-2371.6,-16,7,-62454,-4282239912,-10816495.36,.88,-100622682,8.8,-67087.68000000001,-3758276,-25.5211,-54,-1184265243,-46073628,-280423.44,-41833463,-27961.12,-305.36,-199875.28];c=[-66,66,57,45,47,33,53,82,81,76,66,57,45,47,33,53,82,81,223323];
```

## prints {"mode":"copy"}: code

```
const numbers = [-2017,-506252,-744011292,-7224,-70.4,-83353.6,-708.4,-174023963.52,-40385,-// comment1
380014,
-253951682,-728,-15.84,-2058467564.56,-43,-33,-85134845,-67092,-1,-78820379,-2371.6,-16,7,
// comment2
-62454,-4282239912,
-10816495.36,0.88,-100622682,8.8,-67087.68000000001,-3758276,-25.5211,-54,-1184265243,-46073628,-280423.44,
-41833463,-27961.12,-305.36,-199875.28];

c = [
  - /**/ 66, 66, 57, 45, 47, 33, 53, 82, 81, 76, 66, 57, 45, 47, 33, 53, 82, 81, 223323
];

```
