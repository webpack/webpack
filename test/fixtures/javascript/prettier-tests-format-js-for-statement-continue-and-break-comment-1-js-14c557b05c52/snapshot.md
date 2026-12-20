## tokenizes: tokens

```
for[0,3] ([3,4] ;[4,5] ;[5,6] )[6,7] {[8,9] continue[14,22] comment[23,33|25,33|23,25]// ;[38,39] }[40,41] for[43,46] ([47,48] ;[48,49] ;[49,50] )[50,51] {[52,53] break[58,63] comment[64,74|66,74|64,66]// ;[79,80] }[81,82] for[84,87] ([88,89] const[89,94] name[95,96] name[97,99] [[100,101] ][101,102] )[102,103] {[104,105] continue[110,118] comment[119,129|121,129|119,121]// ;[134,135] }[136,137] for[139,142] ([143,144] const[144,149] name[150,151] name[152,154] [[155,156] ][156,157] )[157,158] {[159,160] break[165,170] comment[171,181|173,181|171,173]// ;[186,187] }[188,189] for[191,194] ([195,196] const[196,201] name[202,203] in[204,206] {[207,208] }[208,209] )[209,210] {[211,212] continue[217,225] comment[226,236|228,236|226,228]// ;[241,242] }[243,244] for[246,249] ([250,251] const[251,256] name[257,258] in[259,261] {[262,263] }[263,264] )[264,265] {[266,267] break[272,277] comment[278,288|280,288|278,280]// ;[293,294] }[295,296] while[298,303] ([303,304] true[304,308] )[308,309] {[310,311] continue[316,324] comment[325,335|327,335|325,327]// ;[340,341] }[342,343] while[345,350] ([351,352] true[352,356] )[356,357] {[358,359] break[364,369] comment[370,380|372,380|370,372]// ;[385,386] }[387,388] do[390,392] {[393,394] continue[399,407] comment[408,418|410,418|408,410]// ;[423,424] }[425,426] while[427,432] ([432,433] true[433,437] )[437,438] ;[438,439] do[442,444] {[445,446] break[451,456] comment[457,467|459,467|457,459]// ;[472,473] }[474,475] while[476,481] ([481,482] true[482,486] )[486,487] ;[487,488] name[490,496] :[496,497] for[498,501] ([502,503] ;[503,504] ;[504,505] )[505,506] {[507,508] continue[513,521] name[522,528] comment[529,539|531,539|529,531]// ;[544,545] }[546,547] name[549,555] :[555,556] {[557,558] break[563,568] name[569,575] comment[576,586|578,586|576,578]// ;[591,592] }[593,594] ;[594,595] for[597,600] ([600,601] ;[601,602] ;[602,603] )[603,604] {[605,606] continue[611,619] comment[620,633|622,631|620,622]/* ;[638,639] }[640,641] for[643,646] ([647,648] ;[648,649] ;[649,650] )[650,651] {[652,653] break[658,663] comment[664,677|666,675|664,666]/* ;[682,683] }[684,685] for[687,690] ([691,692] const[692,697] name[698,699] name[700,702] [[703,704] ][704,705] )[705,706] {[707,708] continue[713,721] comment[722,735|724,733|722,724]/* ;[740,741] }[742,743] for[745,748] ([749,750] const[750,755] name[756,757] name[758,760] [[761,762] ][762,763] )[763,764] {[765,766] break[771,776] comment[777,790|779,788|777,779]/* ;[795,796] }[797,798] for[800,803] ([804,805] const[805,810] name[811,812] in[813,815] {[816,817] }[817,818] )[818,819] {[820,821] continue[826,834] comment[835,848|837,846|835,837]/* ;[853,854] }[855,856] for[858,861] ([862,863] const[863,868] name[869,870] in[871,873] {[874,875] }[875,876] )[876,877] {[878,879] break[884,889] comment[890,903|892,901|890,892]/* ;[908,909] }[910,911] while[913,918] ([918,919] true[919,923] )[923,924] {[925,926] continue[931,939] comment[940,953|942,951|940,942]/* ;[958,959] }[960,961] while[963,968] ([969,970] true[970,974] )[974,975] {[976,977] break[982,987] comment[988,1001|990,999|988,990]/* ;[1006,1007] }[1008,1009] do[1011,1013] {[1014,1015] continue[1020,1028] comment[1029,1042|1031,1040|1029,1031]/* ;[1047,1048] }[1049,1050] while[1051,1056] ([1056,1057] true[1057,1061] )[1061,1062] ;[1062,1063] do[1066,1068] {[1069,1070] break[1075,1080] comment[1081,1094|1083,1092|1081,1083]/* ;[1099,1100] }[1101,1102] while[1103,1108] ([1108,1109] true[1109,1113] )[1113,1114] ;[1114,1115] name[1117,1123] :[1123,1124] for[1125,1128] ([1129,1130] ;[1130,1131] ;[1131,1132] )[1132,1133] {[1134,1135] continue[1140,1148] name[1149,1155] comment[1156,1169|1158,1167|1156,1158]/* ;[1174,1175] }[1176,1177] name[1179,1185] :[1185,1186] {[1187,1188] break[1193,1198] name[1199,1205] comment[1206,1219|1208,1217|1206,1208]/* ;[1224,1225] }[1226,1227] ;[1227,1228] end=1229
```

## parses: tree

```
Program[0,1229] sourceType="module"
  body[0]: ForStatement[0,41]
    body: BlockStatement[8,41]
      body: ContinueStatement[14,39]
  body[1]: ForStatement[43,82]
    body: BlockStatement[52,82]
      body: BreakStatement[58,80]
  body[2]: ForOfStatement[84,137]
    left: VariableDeclaration[89,96] kind="const"
      declarations: VariableDeclarator[95,96]
        id: Identifier[95,96] name="f"
    right: ArrayExpression[100,102]
    body: BlockStatement[104,137]
      body: ContinueStatement[110,135]
  body[3]: ForOfStatement[139,189]
    left: VariableDeclaration[144,151] kind="const"
      declarations: VariableDeclarator[150,151]
        id: Identifier[150,151] name="f"
    right: ArrayExpression[155,157]
    body: BlockStatement[159,189]
      body: BreakStatement[165,187]
  body[4]: ForInStatement[191,244]
    left: VariableDeclaration[196,203] kind="const"
      declarations: VariableDeclarator[202,203]
        id: Identifier[202,203] name="f"
    right: ObjectExpression[207,209]
    body: BlockStatement[211,244]
      body: ContinueStatement[217,242]
  body[5]: ForInStatement[246,296]
    left: VariableDeclaration[251,258] kind="const"
      declarations: VariableDeclarator[257,258]
        id: Identifier[257,258] name="f"
    right: ObjectExpression[262,264]
    body: BlockStatement[266,296]
      body: BreakStatement[272,294]
  body[6]: WhileStatement[298,343]
    test: Literal[304,308] value=true raw="true"
    body: BlockStatement[310,343]
      body: ContinueStatement[316,341]
  body[7]: WhileStatement[345,388]
    test: Literal[352,356] value=true raw="true"
    body: BlockStatement[358,388]
      body: BreakStatement[364,386]
  body[8]: DoWhileStatement[390,439]
    body: BlockStatement[393,426]
      body: ContinueStatement[399,424]
    test: Literal[433,437] value=true raw="true"
  body[9]: DoWhileStatement[442,488]
    body: BlockStatement[445,475]
      body: BreakStatement[451,473]
    test: Literal[482,486] value=true raw="true"
  body[10]: LabeledStatement[490,547]
    label: Identifier[490,496] name="label1"
    body: ForStatement[498,547]
      body: BlockStatement[507,547]
        body: ContinueStatement[513,545]
          label: Identifier[522,528] name="label1"
  body[11]: LabeledStatement[549,594]
    label: Identifier[549,555] name="label2"
    body: BlockStatement[557,594]
      body: BreakStatement[563,592]
        label: Identifier[569,575] name="label2"
  body[12]: EmptyStatement[594,595]
  body[13]: ForStatement[597,641]
    body: BlockStatement[605,641]
      body: ContinueStatement[611,639]
  body[14]: ForStatement[643,685]
    body: BlockStatement[652,685]
      body: BreakStatement[658,683]
  body[15]: ForOfStatement[687,743]
    left: VariableDeclaration[692,699] kind="const"
      declarations: VariableDeclarator[698,699]
        id: Identifier[698,699] name="f"
    right: ArrayExpression[703,705]
    body: BlockStatement[707,743]
      body: ContinueStatement[713,741]
  body[16]: ForOfStatement[745,798]
    left: VariableDeclaration[750,757] kind="const"
      declarations: VariableDeclarator[756,757]
        id: Identifier[756,757] name="f"
    right: ArrayExpression[761,763]
    body: BlockStatement[765,798]
      body: BreakStatement[771,796]
  body[17]: ForInStatement[800,856]
    left: VariableDeclaration[805,812] kind="const"
      declarations: VariableDeclarator[811,812]
        id: Identifier[811,812] name="f"
    right: ObjectExpression[816,818]
    body: BlockStatement[820,856]
      body: ContinueStatement[826,854]
  body[18]: ForInStatement[858,911]
    left: VariableDeclaration[863,870] kind="const"
      declarations: VariableDeclarator[869,870]
        id: Identifier[869,870] name="f"
    right: ObjectExpression[874,876]
    body: BlockStatement[878,911]
      body: BreakStatement[884,909]
  body[19]: WhileStatement[913,961]
    test: Literal[919,923] value=true raw="true"
    body: BlockStatement[925,961]
      body: ContinueStatement[931,959]
  body[20]: WhileStatement[963,1009]
    test: Literal[970,974] value=true raw="true"
    body: BlockStatement[976,1009]
      body: BreakStatement[982,1007]
  body[21]: DoWhileStatement[1011,1063]
    body: BlockStatement[1014,1050]
      body: ContinueStatement[1020,1048]
    test: Literal[1057,1061] value=true raw="true"
  body[22]: DoWhileStatement[1066,1115]
    body: BlockStatement[1069,1102]
      body: BreakStatement[1075,1100]
    test: Literal[1109,1113] value=true raw="true"
  body[23]: LabeledStatement[1117,1177]
    label: Identifier[1117,1123] name="label1"
    body: ForStatement[1125,1177]
      body: BlockStatement[1134,1177]
        body: ContinueStatement[1140,1175]
          label: Identifier[1149,1155] name="label1"
  body[24]: LabeledStatement[1179,1227]
    label: Identifier[1179,1185] name="label2"
    body: BlockStatement[1187,1227]
      body: BreakStatement[1193,1225]
        label: Identifier[1199,1205] name="label2"
  body[25]: EmptyStatement[1227,1228]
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
    continue // comment
    ;
}

for (;;) {
    break // comment
    ;
}

for (const f of []) {
    continue // comment
    ;
}

for (const f of []) {
    break // comment
    ;
}

for (const f in {}) {
    continue // comment
    ;
}

for (const f in {}) {
    break // comment
    ;
}

while(true) {
    continue // comment
    ;
}

while (true) {
    break // comment
    ;
}

do {
    continue // comment
    ;
} while(true);


do {
    break // comment
    ;
} while(true);

label1: for (;;) {
    continue label1 // comment
    ;
}

label2: {
    break label2 // comment
    ;
};

for(;;) {
    continue /* comment */
    ;
}

for (;;) {
    break /* comment */
    ;
}

for (const f of []) {
    continue /* comment */
    ;
}

for (const f of []) {
    break /* comment */
    ;
}

for (const f in {}) {
    continue /* comment */
    ;
}

for (const f in {}) {
    break /* comment */
    ;
}

while(true) {
    continue /* comment */
    ;
}

while (true) {
    break /* comment */
    ;
}

do {
    continue /* comment */
    ;
} while(true);


do {
    break /* comment */
    ;
} while(true);

label1: for (;;) {
    continue label1 /* comment */
    ;
}

label2: {
    break label2 /* comment */
    ;
};

```
