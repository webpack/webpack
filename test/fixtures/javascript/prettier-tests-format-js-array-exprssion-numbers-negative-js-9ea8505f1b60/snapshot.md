## tokenizes: tokens

```
const[0,5] name[6,14] =[15,16] [[17,18] +/-[18,19] num[19,23] ,[23,24] +/-[24,25] num[25,31] ,[31,32] +/-[32,33] num[33,42] ,[42,43] +/-[43,44] num[44,48] ,[48,49] +/-[49,50] num[50,54] ,[54,55] +/-[55,56] num[56,63] ,[63,64] +/-[64,65] num[65,70] ,[70,71] +/-[71,72] num[72,84] ,[84,85] +/-[85,86] num[86,91] ,[91,92] comment[93,104|95,104|93,95]// +/-[105,106] num[106,112] ,[112,113] +/-[114,115] num[115,124] ,[124,125] +/-[125,126] num[126,129] ,[129,130] +/-[130,131] num[131,136] ,[136,137] +/-[137,138] num[138,151] ,[151,152] +/-[152,153] num[153,155] ,[155,156] +/-[156,157] num[157,159] ,[159,160] +/-[160,161] num[161,169] ,[169,170] +/-[170,171] num[171,176] ,[176,177] +/-[177,178] num[178,179] ,[179,180] +/-[180,181] num[181,189] ,[189,190] +/-[190,191] num[191,197] ,[197,198] +/-[198,199] num[199,201] ,[201,202] num[202,203] ,[203,204] comment[205,216|207,216|205,207]// +/-[217,218] num[218,223] ,[223,224] +/-[224,225] num[225,235] ,[235,236] +/-[237,238] num[238,249] ,[249,250] num[250,254] ,[254,255] +/-[255,256] num[256,265] ,[265,266] num[266,269] ,[269,270] +/-[270,271] num[271,288] ,[288,289] +/-[289,290] num[290,297] ,[297,298] +/-[298,299] num[299,306] ,[306,307] +/-[307,308] num[308,310] ,[310,311] +/-[311,312] num[312,322] ,[322,323] +/-[323,324] num[324,332] ,[332,333] +/-[333,334] num[334,343] ,[343,344] +/-[345,346] num[346,354] ,[354,355] +/-[355,356] num[356,364] ,[364,365] +/-[365,366] num[366,372] ,[372,373] +/-[373,374] num[374,383] ][383,384] ;[384,385] const[387,392] name[393,401] =[402,403] [[404,405] +/-[405,406] num[406,409] ,[409,410] +/-[411,412] num[412,415] comment[416,427|418,427|416,418]// ,[428,429] +/-[430,431] num[431,434] ,[434,435] +/-[436,437] num[437,446] ,[446,447] num[447,452] ][452,453] end=454
```

## parses: tree

```
Program[0,454] sourceType="module"
  body[0]: VariableDeclaration[0,385] kind="const"
    declarations: VariableDeclarator[6,384]
      id: Identifier[6,14] name="numbers1"
      init: ArrayExpression[17,384]
        elements[0]: UnaryExpression[18,23] prefix operator="-"
          argument: Literal[19,23] value=2017 raw="2017"
        elements[1]: UnaryExpression[24,31] prefix operator="-"
          argument: Literal[25,31] value=506252 raw="506252"
        elements[2]: UnaryExpression[32,42] prefix operator="-"
          argument: Literal[33,42] value=744011292 raw="744011292"
        elements[3]: UnaryExpression[43,48] prefix operator="-"
          argument: Literal[44,48] value=7224 raw="7224"
        elements[4]: UnaryExpression[49,54] prefix operator="-"
          argument: Literal[50,54] value=70.4 raw="70.4"
        elements[5]: UnaryExpression[55,63] prefix operator="-"
          argument: Literal[56,63] value=83353.6 raw="83353.6"
        elements[6]: UnaryExpression[64,70] prefix operator="-"
          argument: Literal[65,70] value=708.4 raw="708.4"
        elements[7]: UnaryExpression[71,84] prefix operator="-"
          argument: Literal[72,84] value=174023963.52 raw="174023963.52"
        elements[8]: UnaryExpression[85,91] prefix operator="-"
          argument: Literal[86,91] value=40385 raw="40385"
        elements[9]: UnaryExpression[105,112] prefix operator="-"
          argument: Literal[106,112] value=380014 raw="380014"
        elements[10]: UnaryExpression[114,124] prefix operator="-"
          argument: Literal[115,124] value=253951682 raw="253951682"
        elements[11]: UnaryExpression[125,129] prefix operator="-"
          argument: Literal[126,129] value=728 raw="728"
        elements[12]: UnaryExpression[130,136] prefix operator="-"
          argument: Literal[131,136] value=15.84 raw="15.84"
        elements[13]: UnaryExpression[137,151] prefix operator="-"
          argument: Literal[138,151] value=2058467564.56 raw="2058467564.56"
        elements[14]: UnaryExpression[152,155] prefix operator="-"
          argument: Literal[153,155] value=43 raw="43"
        elements[15]: UnaryExpression[156,159] prefix operator="-"
          argument: Literal[157,159] value=33 raw="33"
        elements[16]: UnaryExpression[160,169] prefix operator="-"
          argument: Literal[161,169] value=85134845 raw="85134845"
        elements[17]: UnaryExpression[170,176] prefix operator="-"
          argument: Literal[171,176] value=67092 raw="67092"
        elements[18]: UnaryExpression[177,179] prefix operator="-"
          argument: Literal[178,179] value=1 raw="1"
        elements[19]: UnaryExpression[180,189] prefix operator="-"
          argument: Literal[181,189] value=78820379 raw="78820379"
        elements[20]: UnaryExpression[190,197] prefix operator="-"
          argument: Literal[191,197] value=2371.6 raw="2371.6"
        elements[21]: UnaryExpression[198,201] prefix operator="-"
          argument: Literal[199,201] value=16 raw="16"
        elements[22]: Literal[202,203] value=7 raw="7"
        elements[23]: UnaryExpression[217,223] prefix operator="-"
          argument: Literal[218,223] value=62454 raw="62454"
        elements[24]: UnaryExpression[224,235] prefix operator="-"
          argument: Literal[225,235] value=4282239912 raw="4282239912"
        elements[25]: UnaryExpression[237,249] prefix operator="-"
          argument: Literal[238,249] value=10816495.36 raw="10816495.36"
        elements[26]: Literal[250,254] value=0.88 raw="0.88"
        elements[27]: UnaryExpression[255,265] prefix operator="-"
          argument: Literal[256,265] value=100622682 raw="100622682"
        elements[28]: Literal[266,269] value=8.8 raw="8.8"
        elements[29]: UnaryExpression[270,288] prefix operator="-"
          argument: Literal[271,288] value=67087.68000000001 raw="67087.68000000001"
        elements[30]: UnaryExpression[289,297] prefix operator="-"
          argument: Literal[290,297] value=3758276 raw="3758276"
        elements[31]: UnaryExpression[298,306] prefix operator="-"
          argument: Literal[299,306] value=25.5211 raw="25.5211"
        elements[32]: UnaryExpression[307,310] prefix operator="-"
          argument: Literal[308,310] value=54 raw="54"
        elements[33]: UnaryExpression[311,322] prefix operator="-"
          argument: Literal[312,322] value=1184265243 raw="1184265243"
        elements[34]: UnaryExpression[323,332] prefix operator="-"
          argument: Literal[324,332] value=46073628 raw="46073628"
        elements[35]: UnaryExpression[333,343] prefix operator="-"
          argument: Literal[334,343] value=280423.44 raw="280423.44"
        elements[36]: UnaryExpression[345,354] prefix operator="-"
          argument: Literal[346,354] value=41833463 raw="41833463"
        elements[37]: UnaryExpression[355,364] prefix operator="-"
          argument: Literal[356,364] value=27961.12 raw="27961.12"
        elements[38]: UnaryExpression[365,372] prefix operator="-"
          argument: Literal[366,372] value=305.36 raw="305.36"
        elements[39]: UnaryExpression[373,383] prefix operator="-"
          argument: Literal[374,383] value=199875.28 raw="199875.28"
  body[1]: VariableDeclaration[387,453] kind="const"
    declarations: VariableDeclarator[393,453]
      id: Identifier[393,401] name="numbers2"
      init: ArrayExpression[404,453]
        elements[0]: UnaryExpression[405,409] prefix operator="-"
          argument: Literal[406,409] value=234 raw="234"
        elements[1]: UnaryExpression[411,415] prefix operator="-"
          argument: Literal[412,415] value=342 raw="342"
        elements[2]: UnaryExpression[430,434] prefix operator="-"
          argument: Literal[431,434] value=223 raw="223"
        elements[3]: UnaryExpression[436,446] prefix operator="-"
          argument: Literal[437,446] value=333333.33 raw="333333.33"
        elements[4]: Literal[447,452] value=12345 raw="12345"
```

## prints {"mode":"beautify"}: code

```
const numbers1 =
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
const numbers2 = [-234, -342, -223, -333333.33, 12345];
```

## prints {"mode":"minify"}: code

```
const numbers1=[-2017,-506252,-744011292,-7224,-70.4,-83353.6,-708.4,-174023963.52,-40385,-380014,-253951682,-728,-15.84,-2058467564.56,-43,-33,-85134845,-67092,-1,-78820379,-2371.6,-16,7,-62454,-4282239912,-10816495.36,.88,-100622682,8.8,-67087.68000000001,-3758276,-25.5211,-54,-1184265243,-46073628,-280423.44,-41833463,-27961.12,-305.36,-199875.28];const numbers2=[-234,-342,-223,-333333.33,12345];
```

## prints {"mode":"copy"}: code

```
const numbers1 = [-2017,-506252,-744011292,-7224,-70.4,-83353.6,-708.4,-174023963.52,-40385,
// comment1
-380014,
-253951682,-728,-15.84,-2058467564.56,-43,-33,-85134845,-67092,-1,-78820379,-2371.6,-16,7,
// comment2
-62454,-4282239912,
-10816495.36,0.88,-100622682,8.8,-67087.68000000001,-3758276,-25.5211,-54,-1184265243,-46073628,-280423.44,
-41833463,-27961.12,-305.36,-199875.28];

const numbers2 = [-234, -342 // comment3
, -223, -333333.33,12345]

```
