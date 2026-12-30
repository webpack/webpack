## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,27] ([27,28] name[28,33] )[33,34] {[35,36] name[38,41] .[41,42] name[42,46] ([46,47] name[47,52] )[52,53] ;[53,54] return[56,62] name[63,68] ;[68,69] }[70,71] function[72,80] name[81,86] ([86,87] name[87,92] ,[92,93] name[94,98] ,[98,99] name[100,105] )[105,106] {[107,108] name[110,115] =[116,117] name[118,123] *[124,125] ([126,127] ([127,128] name[128,132] =[133,134] num[135,136] )[136,137] ?[138,139] ([140,141] name[141,145] ([145,146] string[146,153|147,152]="known" )[153,154] ,[154,155] name[156,160] )[160,161] :[162,163] name[164,169] )[169,170] ;[170,171] name[173,177] ([177,178] name[178,183] )[183,184] ;[184,185] }[186,187] function[188,196] name[197,203] ([203,204] name[204,209] ,[209,210] name[211,215] ,[215,216] name[217,222] )[222,223] {[224,225] name[227,232] =[233,234] name[235,240] +/-[241,242] ([243,244] num[244,245] ?[246,247] ([248,249] name[249,253] ([253,254] string[254,262|255,261]="picked" )[262,263] ,[263,264] name[265,269] )[269,270] :[271,272] name[273,278] )[278,279] ;[279,280] name[282,286] ([286,287] name[287,292] )[292,293] ;[293,294] }[295,296] function[297,305] name[306,313] ([313,314] name[314,319] ,[319,320] name[321,325] )[325,326] {[327,328] name[330,335] =[336,337] name[338,343] *[344,345] ([346,347] num[347,348] ||[349,351] ([352,353] name[353,357] ([357,358] string[358,367|359,366]="chained" )[367,368] ,[368,369] name[370,374] )[374,375] )[375,376] ;[376,377] name[379,383] ([383,384] name[384,389] )[389,390] ;[390,391] }[392,393] function[394,402] name[403,406] ([406,407] name[407,412] ,[412,413] name[414,418] )[418,419] {[420,421] name[423,428] =[429,430] name[431,436] +/-[437,438] ([439,440] ([440,441] name[441,445] ([445,446] string[446,451|447,450]="ran" )[451,452] ,[452,453] num[454,455] )[455,456] &&[457,459] name[460,464] )[464,465] ;[465,466] name[468,472] ([472,473] name[473,478] )[478,479] ;[479,480] }[481,482] function[483,491] name[492,497] ([497,498] name[498,503] ,[503,504] name[505,509] )[509,510] {[511,512] name[514,519] =[520,521] name[522,527] *[528,529] ([530,531] name[531,535] ([535,536] name[536,541] )[541,542] ?[543,544] name[545,549] :[550,551] name[552,556] )[556,557] ;[557,558] name[560,564] ([564,565] name[565,570] )[570,571] ;[571,572] }[573,574] function[575,583] name[584,591] ([591,592] name[592,597] ,[597,598] name[599,603] ,[603,604] name[605,610] )[610,611] {[612,613] name[615,620] =[621,622] name[623,628] &&[629,631] ([632,633] ([633,634] name[634,638] ([638,639] string[639,648|640,647]="logical" )[648,649] ,[649,650] num[651,652] )[652,653] ?[654,655] name[656,660] :[661,662] name[663,668] )[668,669] ;[669,670] name[672,676] ([676,677] name[677,682] )[682,683] ;[683,684] }[685,686] name[687,692] ([692,693] num[693,694] ,[694,695] num[696,697] ,[697,698] num[699,700] )[700,701] ;[701,702] name[703,709] ([709,710] num[710,711] ,[711,712] num[713,714] ,[714,715] num[716,717] )[717,718] ;[718,719] name[720,727] ([727,728] num[728,729] ,[729,730] num[731,732] )[732,733] ;[733,734] name[735,738] ([738,739] num[739,740] ,[740,741] num[742,743] )[743,744] ;[744,745] name[746,751] ([751,752] num[752,753] ,[753,754] num[755,756] )[756,757] ;[757,758] name[759,766] ([766,767] num[767,768] ,[768,769] num[770,771] ,[771,772] num[773,774] )[774,775] ;[775,776] name[777,784] .[784,785] name[785,788] ([788,789] name[789,792] .[792,793] name[793,797] ([797,798] )[798,799] )[799,800] ;[800,801] end=802
```

## parses: tree

```
Program[0,802] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,71]
    id: Identifier[23,27] name="note"
    params: Identifier[28,33] name="value"
    body: BlockStatement[35,71]
      body[0]: ExpressionStatement[38,54]
        expression: CallExpression[38,53]
          callee: MemberExpression[38,46]
            object: Identifier[38,41] name="log"
            property: Identifier[42,46] name="push"
          arguments: Identifier[47,52] name="value"
      body[1]: ReturnStatement[56,69]
        argument: Identifier[63,68] name="value"
  body[2]: FunctionDeclaration[72,187]
    id: Identifier[81,86] name="known"
    params[0]: Identifier[87,92] name="count"
    params[1]: Identifier[94,98] name="held"
    params[2]: Identifier[100,105] name="other"
    body: BlockStatement[107,187]
      body[0]: ExpressionStatement[110,171]
        expression: AssignmentExpression[110,170] operator="="
          left: Identifier[110,115] name="count"
          right: BinaryExpression[118,170] operator="*"
            left: Identifier[118,123] name="count"
            right: ConditionalExpression[127,169]
              test: AssignmentExpression[128,136] operator="="
                left: Identifier[128,132] name="held"
                right: Literal[135,136] value=5 raw="5"
              consequent: SequenceExpression[141,160]
                expressions[0]: CallExpression[141,154]
                  callee: Identifier[141,145] name="note"
                  arguments: Literal[146,153] value="known" raw="\"known\""
                expressions[1]: Identifier[156,160] name="held"
              alternate: Identifier[164,169] name="other"
      body[1]: ExpressionStatement[173,185]
        expression: CallExpression[173,184]
          callee: Identifier[173,177] name="note"
          arguments: Identifier[178,183] name="count"
  body[3]: FunctionDeclaration[188,296]
    id: Identifier[197,203] name="picked"
    params[0]: Identifier[204,209] name="count"
    params[1]: Identifier[211,215] name="held"
    params[2]: Identifier[217,222] name="other"
    body: BlockStatement[224,296]
      body[0]: ExpressionStatement[227,280]
        expression: AssignmentExpression[227,279] operator="="
          left: Identifier[227,232] name="count"
          right: BinaryExpression[235,279] operator="-"
            left: Identifier[235,240] name="count"
            right: ConditionalExpression[244,278]
              test: Literal[244,245] value=1 raw="1"
              consequent: SequenceExpression[249,269]
                expressions[0]: CallExpression[249,263]
                  callee: Identifier[249,253] name="note"
                  arguments: Literal[254,262] value="picked" raw="\"picked\""
                expressions[1]: Identifier[265,269] name="held"
              alternate: Identifier[273,278] name="other"
      body[1]: ExpressionStatement[282,294]
        expression: CallExpression[282,293]
          callee: Identifier[282,286] name="note"
          arguments: Identifier[287,292] name="count"
  body[4]: FunctionDeclaration[297,393]
    id: Identifier[306,313] name="chained"
    params[0]: Identifier[314,319] name="count"
    params[1]: Identifier[321,325] name="held"
    body: BlockStatement[327,393]
      body[0]: ExpressionStatement[330,377]
        expression: AssignmentExpression[330,376] operator="="
          left: Identifier[330,335] name="count"
          right: BinaryExpression[338,376] operator="*"
            left: Identifier[338,343] name="count"
            right: LogicalExpression[347,375] operator="||"
              left: Literal[347,348] value=0 raw="0"
              right: SequenceExpression[353,374]
                expressions[0]: CallExpression[353,368]
                  callee: Identifier[353,357] name="note"
                  arguments: Literal[358,367] value="chained" raw="\"chained\""
                expressions[1]: Identifier[370,374] name="held"
      body[1]: ExpressionStatement[379,391]
        expression: CallExpression[379,390]
          callee: Identifier[379,383] name="note"
          arguments: Identifier[384,389] name="count"
  body[5]: FunctionDeclaration[394,482]
    id: Identifier[403,406] name="ran"
    params[0]: Identifier[407,412] name="count"
    params[1]: Identifier[414,418] name="held"
    body: BlockStatement[420,482]
      body[0]: ExpressionStatement[423,466]
        expression: AssignmentExpression[423,465] operator="="
          left: Identifier[423,428] name="count"
          right: BinaryExpression[431,465] operator="+"
            left: Identifier[431,436] name="count"
            right: LogicalExpression[440,464] operator="&&"
              left: SequenceExpression[441,455]
                expressions[0]: CallExpression[441,452]
                  callee: Identifier[441,445] name="note"
                  arguments: Literal[446,451] value="ran" raw="\"ran\""
                expressions[1]: Literal[454,455] value=1 raw="1"
              right: Identifier[460,464] name="held"
      body[1]: ExpressionStatement[468,480]
        expression: CallExpression[468,479]
          callee: Identifier[468,472] name="note"
          arguments: Identifier[473,478] name="count"
  body[6]: FunctionDeclaration[483,574]
    id: Identifier[492,497] name="alike"
    params[0]: Identifier[498,503] name="count"
    params[1]: Identifier[505,509] name="held"
    body: BlockStatement[511,574]
      body[0]: ExpressionStatement[514,558]
        expression: AssignmentExpression[514,557] operator="="
          left: Identifier[514,519] name="count"
          right: BinaryExpression[522,557] operator="*"
            left: Identifier[522,527] name="count"
            right: ConditionalExpression[531,556]
              test: CallExpression[531,542]
                callee: Identifier[531,535] name="note"
                arguments: Identifier[536,541] name="count"
              consequent: Identifier[545,549] name="held"
              alternate: Identifier[552,556] name="held"
      body[1]: ExpressionStatement[560,572]
        expression: CallExpression[560,571]
          callee: Identifier[560,564] name="note"
          arguments: Identifier[565,570] name="count"
  body[7]: FunctionDeclaration[575,686]
    id: Identifier[584,591] name="logical"
    params[0]: Identifier[592,597] name="count"
    params[1]: Identifier[599,603] name="held"
    params[2]: Identifier[605,610] name="other"
    body: BlockStatement[612,686]
      body[0]: ExpressionStatement[615,670]
        expression: AssignmentExpression[615,669] operator="="
          left: Identifier[615,620] name="count"
          right: LogicalExpression[623,669] operator="&&"
            left: Identifier[623,628] name="count"
            right: ConditionalExpression[633,668]
              test: SequenceExpression[634,652]
                expressions[0]: CallExpression[634,649]
                  callee: Identifier[634,638] name="note"
                  arguments: Literal[639,648] value="logical" raw="\"logical\""
                expressions[1]: Literal[651,652] value=1 raw="1"
              consequent: Identifier[656,660] name="held"
              alternate: Identifier[663,668] name="other"
      body[1]: ExpressionStatement[672,684]
        expression: CallExpression[672,683]
          callee: Identifier[672,676] name="note"
          arguments: Identifier[677,682] name="count"
  body[8]: ExpressionStatement[687,702]
    expression: CallExpression[687,701]
      callee: Identifier[687,692] name="known"
      arguments[0]: Literal[693,694] value=2 raw="2"
      arguments[1]: Literal[696,697] value=3 raw="3"
      arguments[2]: Literal[699,700] value=4 raw="4"
  body[9]: ExpressionStatement[703,719]
    expression: CallExpression[703,718]
      callee: Identifier[703,709] name="picked"
      arguments[0]: Literal[710,711] value=9 raw="9"
      arguments[1]: Literal[713,714] value=3 raw="3"
      arguments[2]: Literal[716,717] value=4 raw="4"
  body[10]: ExpressionStatement[720,734]
    expression: CallExpression[720,733]
      callee: Identifier[720,727] name="chained"
      arguments[0]: Literal[728,729] value=2 raw="2"
      arguments[1]: Literal[731,732] value=3 raw="3"
  body[11]: ExpressionStatement[735,745]
    expression: CallExpression[735,744]
      callee: Identifier[735,738] name="ran"
      arguments[0]: Literal[739,740] value=2 raw="2"
      arguments[1]: Literal[742,743] value=3 raw="3"
  body[12]: ExpressionStatement[746,758]
    expression: CallExpression[746,757]
      callee: Identifier[746,751] name="alike"
      arguments[0]: Literal[752,753] value=2 raw="2"
      arguments[1]: Literal[755,756] value=3 raw="3"
  body[13]: ExpressionStatement[759,776]
    expression: CallExpression[759,775]
      callee: Identifier[759,766] name="logical"
      arguments[0]: Literal[767,768] value=2 raw="2"
      arguments[1]: Literal[770,771] value=3 raw="3"
      arguments[2]: Literal[773,774] value=4 raw="4"
  body[14]: ExpressionStatement[777,801]
    expression: CallExpression[777,800]
      callee: MemberExpression[777,788]
        object: Identifier[777,784] name="console"
        property: Identifier[785,788] name="log"
      arguments: CallExpression[789,799]
        callee: MemberExpression[789,797]
          object: Identifier[789,792] name="log"
          property: Identifier[793,797] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function note(value) {
  log.push(value);
  return value;
}
function known(count, held, other) {
  count = count * ((held = 5) ? (note("known"), held) : other);
  note(count);
}
function picked(count, held, other) {
  count = count - (1 ? (note("picked"), held) : other);
  note(count);
}
function chained(count, held) {
  count = count * (0 || (note("chained"), held));
  note(count);
}
function ran(count, held) {
  count = count + ((note("ran"), 1) && held);
  note(count);
}
function alike(count, held) {
  count = count * (note(count) ? held : held);
  note(count);
}
function logical(count, held, other) {
  count = count && ((note("logical"), 1) ? held : other);
  note(count);
}
known(2, 3, 4);
picked(9, 3, 4);
chained(2, 3);
ran(2, 3);
alike(2, 3);
logical(2, 3, 4);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function note(value){log.push(value);return value}function known(count,held,other){count=count*((held=5)?(note("known"),held):other);note(count)}function picked(count,held,other){count=count-(1?(note("picked"),held):other);note(count)}function chained(count,held){count=count*(0||(note("chained"),held));note(count)}function ran(count,held){count=count+((note("ran"),1)&&held);note(count)}function alike(count,held){count=count*(note(count)?held:held);note(count)}function logical(count,held,other){count=count&&((note("logical"),1)?held:other);note(count)}known(2,3,4);picked(9,3,4);chained(2,3);ran(2,3);alike(2,3);logical(2,3,4);console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var log=[];function note(n){return log.push(n),n}function known(n,o,t){n*=(o=5,note("known"),o),note(n)}function picked(n,o,t){n-=(note("picked"),o),note(n)}function chained(n,o){n*=(note("chained"),o),note(n)}function ran(n,o){n+=(note("ran"),o),note(n)}function alike(n,o){n*=(note(n),o),note(n)}function logical(n,o,t){n=n&&(note("logical"),o),note(n)}known(2,3,4),picked(9,3,4),chained(2,3),ran(2,3),alike(2,3),logical(2,3,4),console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2022}: code

```
var log=[];function note(value){return log.push(value),value}function known(count,held,other){count*=(held=5,note(`known`),held),note(count)}function picked(count,held,other){count-=(note(`picked`),held),note(count)}function chained(count,held){count*=(note(`chained`),held),note(count)}function ran(count,held){count+=(note(`ran`),held),note(count)}function alike(count,held){count*=(note(count),held),note(count)}function logical(count,held,other){count&&=(note(`logical`),held),note(count)}known(2,3,4),picked(9,3,4),chained(2,3),ran(2,3),alike(2,3),logical(2,3,4),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function note(value) {
	log.push(value);
	return value;
}
function known(count, held, other) {
	count = count * ((held = 5) ? (note("known"), held) : other);
	note(count);
}
function picked(count, held, other) {
	count = count - (1 ? (note("picked"), held) : other);
	note(count);
}
function chained(count, held) {
	count = count * (0 || (note("chained"), held));
	note(count);
}
function ran(count, held) {
	count = count + ((note("ran"), 1) && held);
	note(count);
}
function alike(count, held) {
	count = count * (note(count) ? held : held);
	note(count);
}
function logical(count, held, other) {
	count = count && ((note("logical"), 1) ? held : other);
	note(count);
}
known(2, 3, 4);
picked(9, 3, 4);
chained(2, 3);
ran(2, 3);
alike(2, 3);
logical(2, 3, 4);
console.log(log.join());

```
