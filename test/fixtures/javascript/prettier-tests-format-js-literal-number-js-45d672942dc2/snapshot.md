## tokenizes: tokens

```
comment[0,57|2,57|0,2]// function[58,66] name[67,72] ([72,73] )[73,74] {[75,76] return[79,85] ([86,87] num[87,90] )[90,91] .[91,92] name[92,100] ([100,101] )[101,102] ;[102,103] }[104,105] num[107,108] num[109,110] num[112,115] num[116,119] num[121,123]=0.1 num[124,126]=1 num[128,131]=1 num[132,135]=1 num[136,139]=1 num[140,143]=1 num[144,147]=1 num[148,151]=1 num[153,173]=336273896217600850000 num[174,194]=336273896217600850000 num[195,205]=3735928559 ;[205,206] num[208,216]=56 num[217,225]=7 num[226,234]=56 num[235,243]=7 num[244,252]=37376 num[253,261]=73 num[262,270]=37376 num[271,279]=73 num[280,288]=1118208 num[289,297]=273 num[298,306]=1118208 num[307,315]=273 num[317,320]=10 num[321,325]=10 num[326,330]=0.1 num[331,335]=10 num[336,340]=1 num[341,346]=11 num[347,355]=11000000000 num[356,364]=1000000000 num[365,373]=1e-11 num[375,378]=10 num[379,383]=10 num[384,388]=0.1 num[389,393]=10 num[394,398]=1 num[399,404]=11 num[405,413]=11000000000 num[414,422]=1000000000 num[423,431]=1e-11 num[433,438]=0.5 num[439,445]=0.5 num[446,452]=0.5 num[453,460]=0.5 num[461,467]=0.5 num[468,475]=0.5 num[477,478] num[479,486]=1.005 num[487,490]=1 num[491,494] num[495,499]=1.5 num[500,501] num[502,509]=0.005 num[510,513]=0 num[514,520]=0 num[521,523]=0 num[524,543]=500600.001230045 num[544,554]=1.005e+60 num[555,561]=1e+60 num[562,572]=5e+57 num[573,579]=0 num[580,589]=0 num[590,595]=0 num[596,601]=0 num[602,606]=0 num[607,629]=5.00600001230045e+65 num[630,632] num[633,637] num[638,644]=1e+101 end=645
```

## parses: tree

```
Program[0,645] sourceType="module"
  body[0]: FunctionDeclaration[58,105]
    id: Identifier[67,72] name="test5"
    body: BlockStatement[75,105]
      body: ReturnStatement[79,103]
        argument: CallExpression[86,102]
          callee: MemberExpression[86,100]
            object: Literal[87,90] value=100 raw="100"
            property: Identifier[92,100] name="toString"
  body[1]: ExpressionStatement[107,108]
    expression: Literal[107,108] value=0 raw="0"
  body[2]: ExpressionStatement[109,110]
    expression: Literal[109,110] value=1 raw="1"
  body[3]: ExpressionStatement[112,115]
    expression: Literal[112,115] value=0.1 raw="0.1"
  body[4]: ExpressionStatement[116,119]
    expression: Literal[116,119] value=1.1 raw="1.1"
  body[5]: ExpressionStatement[121,123]
    expression: Literal[121,123] value=0.1 raw=".1"
  body[6]: ExpressionStatement[124,126]
    expression: Literal[124,126] value=1 raw="1."
  body[7]: ExpressionStatement[128,131]
    expression: Literal[128,131] value=1 raw="0b1"
  body[8]: ExpressionStatement[132,135]
    expression: Literal[132,135] value=1 raw="0B1"
  body[9]: ExpressionStatement[136,139]
    expression: Literal[136,139] value=1 raw="0o1"
  body[10]: ExpressionStatement[140,143]
    expression: Literal[140,143] value=1 raw="0O1"
  body[11]: ExpressionStatement[144,147]
    expression: Literal[144,147] value=1 raw="0x1"
  body[12]: ExpressionStatement[148,151]
    expression: Literal[148,151] value=1 raw="0X1"
  body[13]: ExpressionStatement[153,173]
    expression: Literal[153,173] value=336273896217600850000 raw="0x123abcdef456ABCDEF"
  body[14]: ExpressionStatement[174,194]
    expression: Literal[174,194] value=336273896217600850000 raw="0X123abcdef456ABCDEF"
  body[15]: ExpressionStatement[195,206]
    expression: Literal[195,205] value=3735928559 raw="0xdeadbeef"
  body[16]: ExpressionStatement[208,216]
    expression: Literal[208,216] value=56 raw="0b111000"
  body[17]: ExpressionStatement[217,225]
    expression: Literal[217,225] value=7 raw="0b000111"
  body[18]: ExpressionStatement[226,234]
    expression: Literal[226,234] value=56 raw="0B111000"
  body[19]: ExpressionStatement[235,243]
    expression: Literal[235,243] value=7 raw="0B000111"
  body[20]: ExpressionStatement[244,252]
    expression: Literal[244,252] value=37376 raw="0o111000"
  body[21]: ExpressionStatement[253,261]
    expression: Literal[253,261] value=73 raw="0o000111"
  body[22]: ExpressionStatement[262,270]
    expression: Literal[262,270] value=37376 raw="0O111000"
  body[23]: ExpressionStatement[271,279]
    expression: Literal[271,279] value=73 raw="0O000111"
  body[24]: ExpressionStatement[280,288]
    expression: Literal[280,288] value=1118208 raw="0x111000"
  body[25]: ExpressionStatement[289,297]
    expression: Literal[289,297] value=273 raw="0x000111"
  body[26]: ExpressionStatement[298,306]
    expression: Literal[298,306] value=1118208 raw="0X111000"
  body[27]: ExpressionStatement[307,315]
    expression: Literal[307,315] value=273 raw="0X000111"
  body[28]: ExpressionStatement[317,320]
    expression: Literal[317,320] value=10 raw="1e1"
  body[29]: ExpressionStatement[321,325]
    expression: Literal[321,325] value=10 raw="1e+1"
  body[30]: ExpressionStatement[326,330]
    expression: Literal[326,330] value=0.1 raw="1e-1"
  body[31]: ExpressionStatement[331,335]
    expression: Literal[331,335] value=10 raw="1.e1"
  body[32]: ExpressionStatement[336,340]
    expression: Literal[336,340] value=1 raw=".1e1"
  body[33]: ExpressionStatement[341,346]
    expression: Literal[341,346] value=11 raw="1.1e1"
  body[34]: ExpressionStatement[347,355]
    expression: Literal[347,355] value=11000000000 raw="1.1e0010"
  body[35]: ExpressionStatement[356,364]
    expression: Literal[356,364] value=1000000000 raw=".1e+0010"
  body[36]: ExpressionStatement[365,373]
    expression: Literal[365,373] value=1e-11 raw=".1e-0010"
  body[37]: ExpressionStatement[375,378]
    expression: Literal[375,378] value=10 raw="1E1"
  body[38]: ExpressionStatement[379,383]
    expression: Literal[379,383] value=10 raw="1E+1"
  body[39]: ExpressionStatement[384,388]
    expression: Literal[384,388] value=0.1 raw="1E-1"
  body[40]: ExpressionStatement[389,393]
    expression: Literal[389,393] value=10 raw="1.E1"
  body[41]: ExpressionStatement[394,398]
    expression: Literal[394,398] value=1 raw=".1E1"
  body[42]: ExpressionStatement[399,404]
    expression: Literal[399,404] value=11 raw="1.1E1"
  body[43]: ExpressionStatement[405,413]
    expression: Literal[405,413] value=11000000000 raw="1.1E0010"
  body[44]: ExpressionStatement[414,422]
    expression: Literal[414,422] value=1000000000 raw=".1E+0010"
  body[45]: ExpressionStatement[423,431]
    expression: Literal[423,431] value=1e-11 raw=".1E-0010"
  body[46]: ExpressionStatement[433,438]
    expression: Literal[433,438] value=0.5 raw="0.5e0"
  body[47]: ExpressionStatement[439,445]
    expression: Literal[439,445] value=0.5 raw="0.5e00"
  body[48]: ExpressionStatement[446,452]
    expression: Literal[446,452] value=0.5 raw="0.5e+0"
  body[49]: ExpressionStatement[453,460]
    expression: Literal[453,460] value=0.5 raw="0.5e+00"
  body[50]: ExpressionStatement[461,467]
    expression: Literal[461,467] value=0.5 raw="0.5e-0"
  body[51]: ExpressionStatement[468,475]
    expression: Literal[468,475] value=0.5 raw="0.5e-00"
  body[52]: ExpressionStatement[477,478]
    expression: Literal[477,478] value=1 raw="1"
  body[53]: ExpressionStatement[479,486]
    expression: Literal[479,486] value=1.005 raw="1.00500"
  body[54]: ExpressionStatement[487,490]
    expression: Literal[487,490] value=1 raw="1.0"
  body[55]: ExpressionStatement[491,494]
    expression: Literal[491,494] value=1.5 raw="1.5"
  body[56]: ExpressionStatement[495,499]
    expression: Literal[495,499] value=1.5 raw="1.50"
  body[57]: ExpressionStatement[500,501]
    expression: Literal[500,501] value=0 raw="0"
  body[58]: ExpressionStatement[502,509]
    expression: Literal[502,509] value=0.005 raw="0.00500"
  body[59]: ExpressionStatement[510,513]
    expression: Literal[510,513] value=0 raw="0.0"
  body[60]: ExpressionStatement[514,520]
    expression: Literal[514,520] value=0 raw="0.0000"
  body[61]: ExpressionStatement[521,523]
    expression: Literal[521,523] value=0 raw=".0"
  body[62]: ExpressionStatement[524,543]
    expression: Literal[524,543] value=500600.001230045 raw="500600.001230045000"
  body[63]: ExpressionStatement[544,554]
    expression: Literal[544,554] value=1.005e+60 raw="1.00500e60"
  body[64]: ExpressionStatement[555,561]
    expression: Literal[555,561] value=1e+60 raw="1.0e60"
  body[65]: ExpressionStatement[562,572]
    expression: Literal[562,572] value=5e+57 raw="0.00500e60"
  body[66]: ExpressionStatement[573,579]
    expression: Literal[573,579] value=0 raw="0.0e60"
  body[67]: ExpressionStatement[580,589]
    expression: Literal[580,589] value=0 raw="0.0000e60"
  body[68]: ExpressionStatement[590,595]
    expression: Literal[590,595] value=0 raw=".0e60"
  body[69]: ExpressionStatement[596,601]
    expression: Literal[596,601] value=0 raw="0.e60"
  body[70]: ExpressionStatement[602,606]
    expression: Literal[602,606] value=0 raw="0e60"
  body[71]: ExpressionStatement[607,629]
    expression: Literal[607,629] value=5.00600001230045e+65 raw="500600.001230045000e60"
  body[72]: ExpressionStatement[630,632]
    expression: Literal[630,632] value=10 raw="10"
  body[73]: ExpressionStatement[633,637]
    expression: Literal[633,637] value=9700 raw="9700"
  body[74]: ExpressionStatement[638,644]
    expression: Literal[638,644] value=1e+101 raw="10e100"
```

## prints {"mode":"beautify"}: code

```
function test5() {
  return 100..toString();
}

0;
1;

.1;
1.1;

.1;
1;

1;
1;
1;
1;
1;
1;

33627389621760085e4;
33627389621760085e4;
3735928559;

56;
7;
56;
7;
37376;
73;
37376;
73;
1118208;
273;
1118208;
273;

10;
10;
.1;
10;
1;
11;
11e9;
1e9;
1e-11;

10;
10;
.1;
10;
1;
11;
11e9;
1e9;
1e-11;

.5;
.5;
.5;
.5;
.5;
.5;

1;
1.005;
1;
1.5;
1.5;
0;
.005;
0;
0;
0;
500600.001230045;
1.005e60;
1e60;
5e57;
0;
0;
0;
0;
0;
500600001230045e51;
10;
9700;
1e101;
```

## prints {"mode":"minify"}: code

```
function test5(){return 100..toString()}0;1;.1;1.1;.1;1;1;1;1;1;1;1;33627389621760085e4;33627389621760085e4;0xdeadbeef;56;7;56;7;37376;73;37376;73;1118208;273;1118208;273;10;10;.1;10;1;11;11e9;1e9;1e-11;10;10;.1;10;1;11;11e9;1e9;1e-11;.5;.5;.5;.5;.5;.5;1;1.005;1;1.5;1.5;0;.005;0;0;0;500600.001230045;1.005e60;1e60;5e57;0;0;0;0;0;500600001230045e51;10;9700;1e101;
```

## prints {"mode":"copy"}: code

```
// parentheses around numeric literal should be preserved
function test5() {
  return (100).toString();
}

0
1

0.1
1.1

.1
1.

0b1
0B1
0o1
0O1
0x1
0X1

0x123abcdef456ABCDEF
0X123abcdef456ABCDEF
0xdeadbeef;

0b111000
0b000111
0B111000
0B000111
0o111000
0o000111
0O111000
0O000111
0x111000
0x000111
0X111000
0X000111

1e1
1e+1
1e-1
1.e1
.1e1
1.1e1
1.1e0010
.1e+0010
.1e-0010

1E1
1E+1
1E-1
1.E1
.1E1
1.1E1
1.1E0010
.1E+0010
.1E-0010

0.5e0
0.5e00
0.5e+0
0.5e+00
0.5e-0
0.5e-00

1
1.00500
1.0
1.5
1.50
0
0.00500
0.0
0.0000
.0
500600.001230045000
1.00500e60
1.0e60
0.00500e60
0.0e60
0.0000e60
.0e60
0.e60
0e60
500600.001230045000e60
10
9700
10e100

```
