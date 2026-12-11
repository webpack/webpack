## tokenizes: tokens

```
const[0,5] name[6,24] =[25,26] [[28,29] num[29,30] ,[30,31] num[32,33] ,[33,34] num[35,36] ,[36,37] num[38,39] ,[39,40] num[41,43] ,[43,44] num[45,47] ,[47,48] num[49,51] ,[51,52] num[53,55] ,[55,56] num[57,59] ,[59,60] num[61,63] ,[63,64] num[65,67] ,[67,68] num[69,71] ,[71,72] num[73,75] ,[75,76] num[77,79] ,[79,80] num[81,84] ,[84,85] num[86,89] ,[89,90] num[91,94] ,[94,95] num[96,99] ,[99,100] num[101,104] ,[104,105] num[106,109] ,[109,110] num[111,114] ,[114,115] num[116,119] ,[119,120] num[121,124] ,[124,125] num[126,129] ,[129,130] num[131,134] ,[134,135] num[136,139] ,[139,140] num[141,144] ,[144,145] num[146,149] ,[149,150] num[151,154] ,[154,155] num[156,159] ,[159,160] num[161,164] ,[164,165] comment[166,175|168,173|166,168]/* comment[176,183|178,183|176,178]// num[184,187] ,[187,188] num[189,192] ,[192,193] num[194,197] ,[197,198] num[199,202] ,[202,203] num[204,207] ,[207,208] num[209,212] ,[212,213] num[214,217] ,[217,218] num[219,222] ,[222,223] num[224,227] ,[227,228] num[229,232] ,[232,233] num[234,237] ,[237,238] num[239,242] ,[242,243] num[244,247] ,[247,248] num[249,252] ,[252,253] num[254,258] ,[258,259] num[260,264] ,[264,265] num[266,270] ,[270,271] num[272,276] ,[276,277] num[278,282] ,[282,283] comment[284,293|286,293|284,286]// num[294,298] ,[298,299] num[300,304] ,[304,305] num[306,310] ][310,311] ;[311,312] end=313
```

## parses: tree

```
Program[0,313] sourceType="module"
  body: VariableDeclaration[0,312] kind="const"
    declarations: VariableDeclarator[6,311]
      id: Identifier[6,24] name="lazyCatererNumbers"
      init: ArrayExpression[28,311]
        elements[0]: Literal[29,30] value=1 raw="1"
        elements[1]: Literal[32,33] value=2 raw="2"
        elements[2]: Literal[35,36] value=4 raw="4"
        elements[3]: Literal[38,39] value=7 raw="7"
        elements[4]: Literal[41,43] value=11 raw="11"
        elements[5]: Literal[45,47] value=16 raw="16"
        elements[6]: Literal[49,51] value=22 raw="22"
        elements[7]: Literal[53,55] value=29 raw="29"
        elements[8]: Literal[57,59] value=37 raw="37"
        elements[9]: Literal[61,63] value=46 raw="46"
        elements[10]: Literal[65,67] value=56 raw="56"
        elements[11]: Literal[69,71] value=67 raw="67"
        elements[12]: Literal[73,75] value=79 raw="79"
        elements[13]: Literal[77,79] value=92 raw="92"
        elements[14]: Literal[81,84] value=106 raw="106"
        elements[15]: Literal[86,89] value=121 raw="121"
        elements[16]: Literal[91,94] value=137 raw="137"
        elements[17]: Literal[96,99] value=154 raw="154"
        elements[18]: Literal[101,104] value=172 raw="172"
        elements[19]: Literal[106,109] value=191 raw="191"
        elements[20]: Literal[111,114] value=211 raw="211"
        elements[21]: Literal[116,119] value=232 raw="232"
        elements[22]: Literal[121,124] value=254 raw="254"
        elements[23]: Literal[126,129] value=277 raw="277"
        elements[24]: Literal[131,134] value=301 raw="301"
        elements[25]: Literal[136,139] value=326 raw="326"
        elements[26]: Literal[141,144] value=352 raw="352"
        elements[27]: Literal[146,149] value=379 raw="379"
        elements[28]: Literal[151,154] value=407 raw="407"
        elements[29]: Literal[156,159] value=436 raw="436"
        elements[30]: Literal[161,164] value=466 raw="466"
        elements[31]: Literal[184,187] value=497 raw="497"
        elements[32]: Literal[189,192] value=529 raw="529"
        elements[33]: Literal[194,197] value=562 raw="562"
        elements[34]: Literal[199,202] value=596 raw="596"
        elements[35]: Literal[204,207] value=631 raw="631"
        elements[36]: Literal[209,212] value=667 raw="667"
        elements[37]: Literal[214,217] value=704 raw="704"
        elements[38]: Literal[219,222] value=742 raw="742"
        elements[39]: Literal[224,227] value=781 raw="781"
        elements[40]: Literal[229,232] value=821 raw="821"
        elements[41]: Literal[234,237] value=862 raw="862"
        elements[42]: Literal[239,242] value=904 raw="904"
        elements[43]: Literal[244,247] value=947 raw="947"
        elements[44]: Literal[249,252] value=991 raw="991"
        elements[45]: Literal[254,258] value=1036 raw="1036"
        elements[46]: Literal[260,264] value=1082 raw="1082"
        elements[47]: Literal[266,270] value=1129 raw="1129"
        elements[48]: Literal[272,276] value=1177 raw="1177"
        elements[49]: Literal[278,282] value=1226 raw="1226"
        elements[50]: Literal[294,298] value=1276 raw="1276"
        elements[51]: Literal[300,304] value=1327 raw="1327"
        elements[52]: Literal[306,310] value=1379 raw="1379"
```

## prints {"mode":"beautify"}: code

```
const lazyCatererNumbers =
  [
    1,
    2,
    4,
    7,
    11,
    16,
    22,
    29,
    37,
    46,
    56,
    67,
    79,
    92,
    106,
    121,
    137,
    154,
    172,
    191,
    211,
    232,
    254,
    277,
    301,
    326,
    352,
    379,
    407,
    436,
    466,
    497,
    529,
    562,
    596,
    631,
    667,
    704,
    742,
    781,
    821,
    862,
    904,
    947,
    991,
    1036,
    1082,
    1129,
    1177,
    1226,
    1276,
    1327,
    1379
  ];
```

## prints {"mode":"minify"}: code

```
const lazyCatererNumbers=[1,2,4,7,11,16,22,29,37,46,56,67,79,92,106,121,137,154,172,191,211,232,254,277,301,326,352,379,407,436,466,497,529,562,596,631,667,704,742,781,821,862,904,947,991,1036,1082,1129,1177,1226,1276,1327,1379];
```

## prints {"mode":"copy"}: code

```
const lazyCatererNumbers =  [1, 2, 4, 7, 11, 16, 22, 29, 37, 46,
56, 67, 79, 92, 106, 121, 137, 154, 172, 191, 211, 232, 254, 277, 301, 326, 352, 379, 407, 436, 466, /*block*/
// line
497, 529, 562, 596, 631, 667, 704, 742, 781,
821, 862, 904, 947, 991, 1036, 1082, 1129, 1177, 1226,
// line 2
1276, 1327, 1379];

```
