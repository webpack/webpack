## tokenizes: tokens

```
for[0,3] ([3,4] ;[4,5] ;[5,6] )[6,7] {[8,9] continue[14,22] comment[27,37|29,37|27,29]// ;[42,43] }[44,45] for[47,50] ([51,52] ;[52,53] ;[53,54] )[54,55] {[56,57] break[62,67] comment[72,82|74,82|72,74]// ;[87,88] }[89,90] for[92,95] ([96,97] const[97,102] name[103,104] name[105,107] [[108,109] ][109,110] )[110,111] {[112,113] continue[118,126] comment[131,141|133,141|131,133]// ;[146,147] }[148,149] for[151,154] ([155,156] const[156,161] name[162,163] name[164,166] [[167,168] ][168,169] )[169,170] {[171,172] break[177,182] comment[187,197|189,197|187,189]// ;[202,203] }[204,205] for[207,210] ([211,212] const[212,217] name[218,219] in[220,222] {[223,224] }[224,225] )[225,226] {[227,228] continue[233,241] comment[246,256|248,256|246,248]// ;[261,262] }[263,264] for[266,269] ([270,271] const[271,276] name[277,278] in[279,281] {[282,283] }[283,284] )[284,285] {[286,287] break[292,297] comment[302,312|304,312|302,304]// ;[317,318] }[319,320] while[322,327] ([327,328] true[328,332] )[332,333] {[334,335] continue[340,348] comment[353,363|355,363|353,355]// ;[368,369] }[370,371] while[373,378] ([379,380] true[380,384] )[384,385] {[386,387] break[392,397] comment[402,412|404,412|402,404]// ;[417,418] }[419,420] do[422,424] {[425,426] continue[431,439] comment[444,454|446,454|444,446]// ;[459,460] }[461,462] while[463,468] ([468,469] true[469,473] )[473,474] ;[474,475] do[478,480] {[481,482] break[487,492] comment[497,507|499,507|497,499]// ;[512,513] }[514,515] while[516,521] ([521,522] true[522,526] )[526,527] ;[527,528] name[530,536] :[536,537] for[538,541] ([542,543] ;[543,544] ;[544,545] )[545,546] {[547,548] continue[553,561] name[562,568] comment[573,583|575,583|573,575]// ;[588,589] }[590,591] name[593,599] :[599,600] {[601,602] break[607,612] name[613,619] comment[624,634|626,634|624,626]// ;[639,640] }[641,642] ;[642,643] for[645,648] ([648,649] ;[649,650] ;[650,651] )[651,652] {[653,654] continue[659,667] comment[672,685|674,683|672,674]/* ;[690,691] }[692,693] for[695,698] ([699,700] ;[700,701] ;[701,702] )[702,703] {[704,705] break[710,715] comment[720,733|722,731|720,722]/* ;[738,739] }[740,741] for[743,746] ([747,748] const[748,753] name[754,755] name[756,758] [[759,760] ][760,761] )[761,762] {[763,764] continue[769,777] comment[782,795|784,793|782,784]/* ;[800,801] }[802,803] for[805,808] ([809,810] const[810,815] name[816,817] name[818,820] [[821,822] ][822,823] )[823,824] {[825,826] break[831,836] comment[841,854|843,852|841,843]/* ;[859,860] }[861,862] for[864,867] ([868,869] const[869,874] name[875,876] in[877,879] {[880,881] }[881,882] )[882,883] {[884,885] continue[890,898] comment[903,916|905,914|903,905]/* ;[921,922] }[923,924] for[926,929] ([930,931] const[931,936] name[937,938] in[939,941] {[942,943] }[943,944] )[944,945] {[946,947] break[952,957] comment[962,975|964,973|962,964]/* ;[980,981] }[982,983] while[985,990] ([990,991] true[991,995] )[995,996] {[997,998] continue[1003,1011] comment[1016,1029|1018,1027|1016,1018]/* ;[1034,1035] }[1036,1037] while[1039,1044] ([1045,1046] true[1046,1050] )[1050,1051] {[1052,1053] break[1058,1063] comment[1068,1081|1070,1079|1068,1070]/* ;[1086,1087] }[1088,1089] do[1091,1093] {[1094,1095] continue[1100,1108] comment[1113,1126|1115,1124|1113,1115]/* ;[1131,1132] }[1133,1134] while[1135,1140] ([1140,1141] true[1141,1145] )[1145,1146] ;[1146,1147] do[1150,1152] {[1153,1154] break[1159,1164] comment[1169,1182|1171,1180|1169,1171]/* ;[1187,1188] }[1189,1190] while[1191,1196] ([1196,1197] true[1197,1201] )[1201,1202] ;[1202,1203] name[1205,1211] :[1211,1212] for[1213,1216] ([1217,1218] ;[1218,1219] ;[1219,1220] )[1220,1221] {[1222,1223] continue[1228,1236] name[1237,1243] comment[1248,1261|1250,1259|1248,1250]/* ;[1266,1267] }[1268,1269] name[1271,1277] :[1277,1278] {[1279,1280] break[1285,1290] name[1291,1297] comment[1302,1315|1304,1313|1302,1304]/* ;[1320,1321] }[1322,1323] ;[1323,1324] end=1325
```

## parses: tree

```
Program[0,1325] sourceType="module"
  body[0]: ForStatement[0,45]
    body: BlockStatement[8,45]
      body: ContinueStatement[14,43]
  body[1]: ForStatement[47,90]
    body: BlockStatement[56,90]
      body: BreakStatement[62,88]
  body[2]: ForOfStatement[92,149]
    left: VariableDeclaration[97,104] kind="const"
      declarations: VariableDeclarator[103,104]
        id: Identifier[103,104] name="f"
    right: ArrayExpression[108,110]
    body: BlockStatement[112,149]
      body: ContinueStatement[118,147]
  body[3]: ForOfStatement[151,205]
    left: VariableDeclaration[156,163] kind="const"
      declarations: VariableDeclarator[162,163]
        id: Identifier[162,163] name="f"
    right: ArrayExpression[167,169]
    body: BlockStatement[171,205]
      body: BreakStatement[177,203]
  body[4]: ForInStatement[207,264]
    left: VariableDeclaration[212,219] kind="const"
      declarations: VariableDeclarator[218,219]
        id: Identifier[218,219] name="f"
    right: ObjectExpression[223,225]
    body: BlockStatement[227,264]
      body: ContinueStatement[233,262]
  body[5]: ForInStatement[266,320]
    left: VariableDeclaration[271,278] kind="const"
      declarations: VariableDeclarator[277,278]
        id: Identifier[277,278] name="f"
    right: ObjectExpression[282,284]
    body: BlockStatement[286,320]
      body: BreakStatement[292,318]
  body[6]: WhileStatement[322,371]
    test: Literal[328,332] value=true raw="true"
    body: BlockStatement[334,371]
      body: ContinueStatement[340,369]
  body[7]: WhileStatement[373,420]
    test: Literal[380,384] value=true raw="true"
    body: BlockStatement[386,420]
      body: BreakStatement[392,418]
  body[8]: DoWhileStatement[422,475]
    body: BlockStatement[425,462]
      body: ContinueStatement[431,460]
    test: Literal[469,473] value=true raw="true"
  body[9]: DoWhileStatement[478,528]
    body: BlockStatement[481,515]
      body: BreakStatement[487,513]
    test: Literal[522,526] value=true raw="true"
  body[10]: LabeledStatement[530,591]
    label: Identifier[530,536] name="label1"
    body: ForStatement[538,591]
      body: BlockStatement[547,591]
        body: ContinueStatement[553,589]
          label: Identifier[562,568] name="label1"
  body[11]: LabeledStatement[593,642]
    label: Identifier[593,599] name="label2"
    body: BlockStatement[601,642]
      body: BreakStatement[607,640]
        label: Identifier[613,619] name="label2"
  body[12]: EmptyStatement[642,643]
  body[13]: ForStatement[645,693]
    body: BlockStatement[653,693]
      body: ContinueStatement[659,691]
  body[14]: ForStatement[695,741]
    body: BlockStatement[704,741]
      body: BreakStatement[710,739]
  body[15]: ForOfStatement[743,803]
    left: VariableDeclaration[748,755] kind="const"
      declarations: VariableDeclarator[754,755]
        id: Identifier[754,755] name="f"
    right: ArrayExpression[759,761]
    body: BlockStatement[763,803]
      body: ContinueStatement[769,801]
  body[16]: ForOfStatement[805,862]
    left: VariableDeclaration[810,817] kind="const"
      declarations: VariableDeclarator[816,817]
        id: Identifier[816,817] name="f"
    right: ArrayExpression[821,823]
    body: BlockStatement[825,862]
      body: BreakStatement[831,860]
  body[17]: ForInStatement[864,924]
    left: VariableDeclaration[869,876] kind="const"
      declarations: VariableDeclarator[875,876]
        id: Identifier[875,876] name="f"
    right: ObjectExpression[880,882]
    body: BlockStatement[884,924]
      body: ContinueStatement[890,922]
  body[18]: ForInStatement[926,983]
    left: VariableDeclaration[931,938] kind="const"
      declarations: VariableDeclarator[937,938]
        id: Identifier[937,938] name="f"
    right: ObjectExpression[942,944]
    body: BlockStatement[946,983]
      body: BreakStatement[952,981]
  body[19]: WhileStatement[985,1037]
    test: Literal[991,995] value=true raw="true"
    body: BlockStatement[997,1037]
      body: ContinueStatement[1003,1035]
  body[20]: WhileStatement[1039,1089]
    test: Literal[1046,1050] value=true raw="true"
    body: BlockStatement[1052,1089]
      body: BreakStatement[1058,1087]
  body[21]: DoWhileStatement[1091,1147]
    body: BlockStatement[1094,1134]
      body: ContinueStatement[1100,1132]
    test: Literal[1141,1145] value=true raw="true"
  body[22]: DoWhileStatement[1150,1203]
    body: BlockStatement[1153,1190]
      body: BreakStatement[1159,1188]
    test: Literal[1197,1201] value=true raw="true"
  body[23]: LabeledStatement[1205,1269]
    label: Identifier[1205,1211] name="label1"
    body: ForStatement[1213,1269]
      body: BlockStatement[1222,1269]
        body: ContinueStatement[1228,1267]
          label: Identifier[1237,1243] name="label1"
  body[24]: LabeledStatement[1271,1323]
    label: Identifier[1271,1277] name="label2"
    body: BlockStatement[1279,1323]
      body: BreakStatement[1285,1321]
        label: Identifier[1291,1297] name="label2"
  body[25]: EmptyStatement[1323,1324]
```

## prints {"mode":"beautify"}: code

```
for (;;) {
  continue;
}

for (;;) {
  break;
}

for (const f of []) {
  continue;
}

for (const f of []) {
  break;
}

for (const f in {}) {
  continue;
}

for (const f in {}) {
  break;
}

while (true) {
  continue;
}

while (true) {
  break;
}

do {
  continue;
} while (true);

do {
  break;
} while (true);

label1: for (;;) {
  continue label1;
}

label2: {
  break label2;
}

for (;;) {
  continue;
}

for (;;) {
  break;
}

for (const f of []) {
  continue;
}

for (const f of []) {
  break;
}

for (const f in {}) {
  continue;
}

for (const f in {}) {
  break;
}

while (true) {
  continue;
}

while (true) {
  break;
}

do {
  continue;
} while (true);

do {
  break;
} while (true);

label1: for (;;) {
  continue label1;
}

label2: {
  break label2;
}
```

## prints {"mode":"minify"}: code

```
for(;;){continue}for(;;){break}for(const f of[]){continue}for(const f of[]){break}for(const f in{}){continue}for(const f in{}){break}while(true){continue}while(true){break}do{continue}while(true);do{break}while(true);label1:for(;;){continue label1}label2:{break label2}for(;;){continue}for(;;){break}for(const f of[]){continue}for(const f of[]){break}for(const f in{}){continue}for(const f in{}){break}while(true){continue}while(true){break}do{continue}while(true);do{break}while(true);label1:for(;;){continue label1}label2:{break label2}
```

## prints {"mode":"copy"}: code

```
for(;;) {
    continue
    // comment
    ;
}

for (;;) {
    break
    // comment
    ;
}

for (const f of []) {
    continue
    // comment
    ;
}

for (const f of []) {
    break
    // comment
    ;
}

for (const f in {}) {
    continue
    // comment
    ;
}

for (const f in {}) {
    break
    // comment
    ;
}

while(true) {
    continue
    // comment
    ;
}

while (true) {
    break
    // comment
    ;
}

do {
    continue
    // comment
    ;
} while(true);


do {
    break
    // comment
    ;
} while(true);

label1: for (;;) {
    continue label1
    // comment
    ;
}

label2: {
    break label2
    // comment
    ;
};

for(;;) {
    continue
    /* comment */
    ;
}

for (;;) {
    break
    /* comment */
    ;
}

for (const f of []) {
    continue
    /* comment */
    ;
}

for (const f of []) {
    break
    /* comment */
    ;
}

for (const f in {}) {
    continue
    /* comment */
    ;
}

for (const f in {}) {
    break
    /* comment */
    ;
}

while(true) {
    continue
    /* comment */
    ;
}

while (true) {
    break
    /* comment */
    ;
}

do {
    continue
    /* comment */
    ;
} while(true);


do {
    break
    /* comment */
    ;
} while(true);

label1: for (;;) {
    continue label1
    /* comment */
    ;
}

label2: {
    break label2
    /* comment */
    ;
};

```
