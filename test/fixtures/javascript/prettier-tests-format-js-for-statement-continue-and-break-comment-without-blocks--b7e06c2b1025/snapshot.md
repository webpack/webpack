## tokenizes: tokens

```
for[0,3] ([3,4] ;[4,5] ;[5,6] )[6,7] continue[8,16] comment[17,27|19,27|17,19]// ;[28,29] for[31,34] ([35,36] ;[36,37] ;[37,38] )[38,39] break[40,45] comment[46,56|48,56|46,48]// ;[57,58] for[60,63] ([64,65] const[65,70] name[71,72] name[73,75] [[76,77] ][77,78] )[78,79] continue[80,88] comment[89,100|91,100|89,91]// ;[101,102] for[104,107] ([108,109] const[109,114] name[115,116] name[117,119] [[120,121] ][121,122] )[122,123] break[124,129] comment[130,141|132,141|130,132]// ;[142,143] for[145,148] ([149,150] const[150,155] name[156,157] in[158,160] {[161,162] }[162,163] )[163,164] continue[165,173] comment[174,185|176,185|174,176]// ;[186,187] for[189,192] ([193,194] const[194,199] name[200,201] in[202,204] {[205,206] }[206,207] )[207,208] break[209,214] comment[215,226|217,226|215,217]// ;[227,228] for[230,233] ([233,234] ;[234,235] ;[235,236] )[236,237] continue[238,246] comment[247,257|249,257|247,249]// ;[258,259] for[261,264] ([265,266] ;[266,267] ;[267,268] )[268,269] break[270,275] comment[276,286|278,286|276,278]// ;[287,288] for[290,293] ([294,295] const[295,300] name[301,302] name[303,305] [[306,307] ][307,308] )[308,309] continue[310,318] comment[319,329|321,329|319,321]// ;[330,331] for[333,336] ([337,338] const[338,343] name[344,345] name[346,348] [[349,350] ][350,351] )[351,352] break[353,358] comment[359,369|361,369|359,361]// ;[370,371] for[373,376] ([377,378] const[378,383] name[384,385] in[386,388] {[389,390] }[390,391] )[391,392] continue[393,401] comment[402,412|404,412|402,404]// ;[413,414] for[416,419] ([420,421] const[421,426] name[427,428] in[429,431] {[432,433] }[433,434] )[434,435] break[436,441] comment[442,452|444,452|442,444]// ;[453,454] for[456,459] ([459,460] ;[460,461] ;[461,462] )[462,463] continue[464,472] comment[473,486|475,484|473,475]/* ;[487,488] for[490,493] ([494,495] ;[495,496] ;[496,497] )[497,498] break[499,504] comment[505,518|507,516|505,507]/* ;[519,520] for[522,525] ([526,527] const[527,532] name[533,534] name[535,537] [[538,539] ][539,540] )[540,541] continue[542,550] comment[551,564|553,562|551,553]/* ;[565,566] for[568,571] ([572,573] const[573,578] name[579,580] name[581,583] [[584,585] ][585,586] )[586,587] break[588,593] comment[594,607|596,605|594,596]/* ;[608,609] for[611,614] ([615,616] const[616,621] name[622,623] in[624,626] {[627,628] }[628,629] )[629,630] continue[631,639] comment[640,653|642,651|640,642]/* ;[654,655] for[657,660] ([661,662] const[662,667] name[668,669] in[670,672] {[673,674] }[674,675] )[675,676] break[677,682] comment[683,696|685,694|683,685]/* ;[697,698] for[700,703] ([703,704] ;[704,705] ;[705,706] )[706,707] continue[708,716] comment[717,730|719,728|717,719]/* ;[731,732] for[734,737] ([738,739] ;[739,740] ;[740,741] )[741,742] break[743,748] comment[749,762|751,760|749,751]/* ;[763,764] for[766,769] ([770,771] const[771,776] name[777,778] name[779,781] [[782,783] ][783,784] )[784,785] continue[786,794] comment[795,811|797,809|795,797]/* ;[812,813] for[815,818] ([819,820] const[820,825] name[826,827] name[828,830] [[831,832] ][832,833] )[833,834] break[835,840] comment[841,857|843,855|841,843]/* ;[858,859] for[861,864] ([865,866] const[866,871] name[872,873] in[874,876] {[877,878] }[878,879] )[879,880] continue[881,889] comment[890,906|892,904|890,892]/* ;[907,908] for[910,913] ([914,915] const[915,920] name[921,922] in[923,925] {[926,927] }[927,928] )[928,929] break[930,935] comment[936,952|938,950|936,938]/* ;[953,954] name[956,962] :[962,963] for[964,967] ([968,969] ;[969,970] ;[970,971] )[971,972] continue[973,981] name[982,988] comment[989,1002|991,1000|989,991]/* ;[1003,1004] name[1006,1012] :[1012,1013] for[1014,1017] ([1018,1019] ;[1019,1020] ;[1020,1021] )[1021,1022] continue[1023,1031] name[1032,1038] comment[1039,1052|1041,1050|1039,1041]/* ;[1053,1054] name[1056,1062] :[1062,1063] for[1064,1067] ([1068,1069] ;[1069,1070] ;[1070,1071] )[1071,1072] continue[1073,1081] name[1082,1088] comment[1089,1099|1091,1099|1089,1091]// ;[1100,1101] name[1103,1109] :[1109,1110] for[1111,1114] ([1115,1116] ;[1116,1117] ;[1117,1118] )[1118,1119] continue[1120,1128] name[1129,1135] comment[1136,1146|1138,1146|1136,1138]// ;[1147,1148] end=1149
```

## parses: tree

```
Program[0,1149] sourceType="module"
  body[0]: ForStatement[0,29]
    body: ContinueStatement[8,29]
  body[1]: ForStatement[31,58]
    body: BreakStatement[40,58]
  body[2]: ForOfStatement[60,102]
    left: VariableDeclaration[65,72] kind="const"
      declarations: VariableDeclarator[71,72]
        id: Identifier[71,72] name="f"
    right: ArrayExpression[76,78]
    body: ContinueStatement[80,102]
  body[3]: ForOfStatement[104,143]
    left: VariableDeclaration[109,116] kind="const"
      declarations: VariableDeclarator[115,116]
        id: Identifier[115,116] name="f"
    right: ArrayExpression[120,122]
    body: BreakStatement[124,143]
  body[4]: ForInStatement[145,187]
    left: VariableDeclaration[150,157] kind="const"
      declarations: VariableDeclarator[156,157]
        id: Identifier[156,157] name="f"
    right: ObjectExpression[161,163]
    body: ContinueStatement[165,187]
  body[5]: ForInStatement[189,228]
    left: VariableDeclaration[194,201] kind="const"
      declarations: VariableDeclarator[200,201]
        id: Identifier[200,201] name="f"
    right: ObjectExpression[205,207]
    body: BreakStatement[209,228]
  body[6]: ForStatement[230,259]
    body: ContinueStatement[238,259]
  body[7]: ForStatement[261,288]
    body: BreakStatement[270,288]
  body[8]: ForOfStatement[290,331]
    left: VariableDeclaration[295,302] kind="const"
      declarations: VariableDeclarator[301,302]
        id: Identifier[301,302] name="f"
    right: ArrayExpression[306,308]
    body: ContinueStatement[310,331]
  body[9]: ForOfStatement[333,371]
    left: VariableDeclaration[338,345] kind="const"
      declarations: VariableDeclarator[344,345]
        id: Identifier[344,345] name="f"
    right: ArrayExpression[349,351]
    body: BreakStatement[353,371]
  body[10]: ForInStatement[373,414]
    left: VariableDeclaration[378,385] kind="const"
      declarations: VariableDeclarator[384,385]
        id: Identifier[384,385] name="f"
    right: ObjectExpression[389,391]
    body: ContinueStatement[393,414]
  body[11]: ForInStatement[416,454]
    left: VariableDeclaration[421,428] kind="const"
      declarations: VariableDeclarator[427,428]
        id: Identifier[427,428] name="f"
    right: ObjectExpression[432,434]
    body: BreakStatement[436,454]
  body[12]: ForStatement[456,488]
    body: ContinueStatement[464,488]
  body[13]: ForStatement[490,520]
    body: BreakStatement[499,520]
  body[14]: ForOfStatement[522,566]
    left: VariableDeclaration[527,534] kind="const"
      declarations: VariableDeclarator[533,534]
        id: Identifier[533,534] name="f"
    right: ArrayExpression[538,540]
    body: ContinueStatement[542,566]
  body[15]: ForOfStatement[568,609]
    left: VariableDeclaration[573,580] kind="const"
      declarations: VariableDeclarator[579,580]
        id: Identifier[579,580] name="f"
    right: ArrayExpression[584,586]
    body: BreakStatement[588,609]
  body[16]: ForInStatement[611,655]
    left: VariableDeclaration[616,623] kind="const"
      declarations: VariableDeclarator[622,623]
        id: Identifier[622,623] name="f"
    right: ObjectExpression[627,629]
    body: ContinueStatement[631,655]
  body[17]: ForInStatement[657,698]
    left: VariableDeclaration[662,669] kind="const"
      declarations: VariableDeclarator[668,669]
        id: Identifier[668,669] name="f"
    right: ObjectExpression[673,675]
    body: BreakStatement[677,698]
  body[18]: ForStatement[700,732]
    body: ContinueStatement[708,732]
  body[19]: ForStatement[734,764]
    body: BreakStatement[743,764]
  body[20]: ForOfStatement[766,813]
    left: VariableDeclaration[771,778] kind="const"
      declarations: VariableDeclarator[777,778]
        id: Identifier[777,778] name="f"
    right: ArrayExpression[782,784]
    body: ContinueStatement[786,813]
  body[21]: ForOfStatement[815,859]
    left: VariableDeclaration[820,827] kind="const"
      declarations: VariableDeclarator[826,827]
        id: Identifier[826,827] name="f"
    right: ArrayExpression[831,833]
    body: BreakStatement[835,859]
  body[22]: ForInStatement[861,908]
    left: VariableDeclaration[866,873] kind="const"
      declarations: VariableDeclarator[872,873]
        id: Identifier[872,873] name="f"
    right: ObjectExpression[877,879]
    body: ContinueStatement[881,908]
  body[23]: ForInStatement[910,954]
    left: VariableDeclaration[915,922] kind="const"
      declarations: VariableDeclarator[921,922]
        id: Identifier[921,922] name="f"
    right: ObjectExpression[926,928]
    body: BreakStatement[930,954]
  body[24]: LabeledStatement[956,1004]
    label: Identifier[956,962] name="label1"
    body: ForStatement[964,1004]
      body: ContinueStatement[973,1004]
        label: Identifier[982,988] name="label1"
  body[25]: LabeledStatement[1006,1054]
    label: Identifier[1006,1012] name="label1"
    body: ForStatement[1014,1054]
      body: ContinueStatement[1023,1054]
        label: Identifier[1032,1038] name="label1"
  body[26]: LabeledStatement[1056,1101]
    label: Identifier[1056,1062] name="label1"
    body: ForStatement[1064,1101]
      body: ContinueStatement[1073,1101]
        label: Identifier[1082,1088] name="label1"
  body[27]: LabeledStatement[1103,1148]
    label: Identifier[1103,1109] name="label1"
    body: ForStatement[1111,1148]
      body: ContinueStatement[1120,1148]
        label: Identifier[1129,1135] name="label1"
```

## prints {"mode":"beautify"}: code

```
for (;;) continue;

for (;;) break;

for (const f of []) continue;

for (const f of []) break;

for (const f in {}) continue;

for (const f in {}) break;

for (;;) continue;

for (;;) break;

for (const f of []) continue;

for (const f of []) break;

for (const f in {}) continue;

for (const f in {}) break;

for (;;) continue;

for (;;) break;

for (const f of []) continue;

for (const f of []) break;

for (const f in {}) continue;

for (const f in {}) break;

for (;;) continue;

for (;;) break;

for (const f of []) continue;

for (const f of []) break;

for (const f in {}) continue;

for (const f in {}) break;

label1: for (;;) continue label1;

label1: for (;;) continue label1;

label1: for (;;) continue label1;

label1: for (;;) continue label1;
```

## prints {"mode":"minify"}: code

```
for(;;)continue;for(;;)break;for(const f of[])continue;for(const f of[])break;for(const f in{})continue;for(const f in{})break;for(;;)continue;for(;;)break;for(const f of[])continue;for(const f of[])break;for(const f in{})continue;for(const f in{})break;for(;;)continue;for(;;)break;for(const f of[])continue;for(const f of[])break;for(const f in{})continue;for(const f in{})break;for(;;)continue;for(;;)break;for(const f of[])continue;for(const f of[])break;for(const f in{})continue;for(const f in{})break;label1:for(;;)continue label1;label1:for(;;)continue label1;label1:for(;;)continue label1;label1:for(;;)continue label1;
```

## prints {"mode":"copy"}: code

```
for(;;) continue
// comment
;

for (;;) break
// comment
;

for (const f of []) continue
// comment3
;

for (const f of []) break
// comment4
;

for (const f in {}) continue
// comment5
;

for (const f in {}) break
// comment6
;

for(;;) continue // comment
;

for (;;) break // comment
;

for (const f of []) continue // comment
;

for (const f of []) break // comment
;

for (const f in {}) continue // comment
;

for (const f in {}) break // comment
;

for(;;) continue /* comment */
;

for (;;) break /* comment */
;

for (const f of []) continue /* comment */
;

for (const f of []) break /* comment */
;

for (const f in {}) continue /* comment */
;

for (const f in {}) break /* comment */
;

for(;;) continue
/* comment */
;

for (;;) break
/* comment */
;

for (const f of []) continue
/* comment 33 */
;

for (const f of []) break
/* comment 34 */
;

for (const f in {}) continue
/* comment 35 */
;

for (const f in {}) break
/* comment 36 */
;

label1: for (;;) continue label1 /* comment */
;

label1: for (;;) continue label1
/* comment */
;

label1: for (;;) continue label1 // comment
;

label1: for (;;) continue label1
// comment
;

```
