## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] )[13,14] {[15,16] name[18,25] .[25,26] name[26,29] .[29,30] name[30,35] ([35,36] name[36,43] ,[43,44] name[45,54] )[54,55] ;[55,56] }[57,58] function[59,67] name[68,72] ([72,73] name[73,74] )[74,75] {[76,77] var[79,82] name[83,84] ,[84,85] name[88,89] =[90,91] num[92,93] ;[93,94] name[96,99] ([99,100] ([100,101] name[101,102] ,[102,103] name[104,105] )[105,106] ,[106,107] name[108,109] )[109,110] ;[110,111] return[113,119] [[120,121] ([121,122] name[122,123] ,[123,124] name[125,126] )[126,127] ,[127,128] name[129,130] ][130,131] ;[131,132] }[133,134] name[135,142] .[142,143] name[143,146] ([146,147] name[147,151] ([151,152] num[152,153] )[153,154] ,[154,155] name[156,160] ([160,161] num[161,162] )[162,163] )[163,164] ;[164,165] function[166,174] name[175,183] ([183,184] name[184,185] )[185,186] {[187,188] var[190,193] name[194,195] ,[195,196] name[197,198] ;[198,199] var[201,204] name[205,206] =[207,208] ([209,210] name[210,211] ,[211,212] name[213,214] ,[214,215] name[216,217] )[217,218] ;[218,219] name[221,224] ([224,225] name[225,226] ,[226,227] name[228,229] )[229,230] ;[230,231] }[232,233] name[234,242] ([242,243] num[243,244] )[244,245] ;[245,246] name[247,255] ([255,256] num[256,257] )[257,258] ;[258,259] function[260,268] name[269,276] ([276,277] name[277,278] )[278,279] {[280,281] var[283,286] name[287,288] ,[288,289] name[290,291] ;[291,292] name[294,295] =[296,297] name[298,301] ([301,302] string[302,307|303,306]="set" )[307,308] ;[308,309] name[311,314] ([314,315] ([315,316] name[316,317] ,[317,318] name[319,320] )[320,321] ,[321,322] name[323,324] )[324,325] ;[325,326] }[327,328] name[329,336] ([336,337] num[337,338] )[338,339] ;[339,340] name[341,348] ([348,349] num[349,350] )[350,351] ;[351,352] function[353,361] name[362,369] ([369,370] name[370,371] )[371,372] {[373,374] var[376,379] name[380,381] ,[381,382] name[385,386] =[387,388] num[389,390] ;[390,391] name[393,396] ([396,397] ([397,398] name[398,399] ,[399,400] name[401,402] )[402,403] ,[403,404] name[405,406] )[406,407] ;[407,408] function[410,418] name[419,423] ([423,424] )[424,425] {[426,427] return[430,436] name[437,438] ;[438,439] }[441,442] name[444,447] ([447,448] name[448,452] ([452,453] )[453,454] )[454,455] ;[455,456] }[457,458] name[459,466] ([466,467] num[467,468] )[468,469] ;[469,470] name[471,478] ([478,479] num[479,481] )[481,482] ;[482,483] function[484,492] name[493,502] ([502,503] name[503,504] )[504,505] {[506,507] var[509,512] name[513,514] ,[514,515] name[518,519] =[520,521] num[522,524] ;[524,525] name[527,531] ([531,532] string[532,540|533,539]="b = 12" )[540,541] ;[541,542] name[544,547] ([547,548] ([548,549] name[549,550] ,[550,551] name[552,553] )[553,554] ,[554,555] name[556,557] ,[557,558] name[559,560] )[560,561] ;[561,562] }[563,564] name[565,574] ([574,575] num[575,577] )[577,578] ;[578,579] name[580,589] ([589,590] num[590,592] )[592,593] ;[593,594] end=595
```

## parses: tree

```
Program[0,595] sourceType="module"
  body[0]: FunctionDeclaration[0,58]
    id: Identifier[9,12] name="log"
    body: BlockStatement[15,58]
      body: ExpressionStatement[18,56]
        expression: CallExpression[18,55]
          callee: MemberExpression[18,35]
            object: MemberExpression[18,29]
              object: Identifier[18,25] name="console"
              property: Identifier[26,29] name="log"
            property: Identifier[30,35] name="apply"
          arguments[0]: Identifier[36,43] name="console"
          arguments[1]: Identifier[45,54] name="arguments"
  body[1]: FunctionDeclaration[59,134]
    id: Identifier[68,72] name="pair"
    params: Identifier[73,74] name="a"
    body: BlockStatement[76,134]
      body[0]: VariableDeclaration[79,94] kind="var"
        declarations[0]: VariableDeclarator[83,84]
          id: Identifier[83,84] name="b"
        declarations[1]: VariableDeclarator[88,93]
          id: Identifier[88,89] name="c"
          init: Literal[92,93] value=1 raw="1"
      body[1]: ExpressionStatement[96,111]
        expression: CallExpression[96,110]
          callee: Identifier[96,99] name="log"
          arguments[0]: SequenceExpression[101,105]
            expressions[0]: Identifier[101,102] name="b"
            expressions[1]: Identifier[104,105] name="a"
          arguments[1]: Identifier[108,109] name="c"
      body[2]: ReturnStatement[113,132]
        argument: ArrayExpression[120,131]
          elements[0]: SequenceExpression[122,126]
            expressions[0]: Identifier[122,123] name="b"
            expressions[1]: Identifier[125,126] name="a"
          elements[1]: Identifier[129,130] name="c"
  body[2]: ExpressionStatement[135,165]
    expression: CallExpression[135,164]
      callee: MemberExpression[135,146]
        object: Identifier[135,142] name="console"
        property: Identifier[143,146] name="log"
      arguments[0]: CallExpression[147,154]
        callee: Identifier[147,151] name="pair"
        arguments: Literal[152,153] value=1 raw="1"
      arguments[1]: CallExpression[156,163]
        callee: Identifier[156,160] name="pair"
        arguments: Literal[161,162] value=2 raw="2"
  body[3]: FunctionDeclaration[166,233]
    id: Identifier[175,183] name="declared"
    params: Identifier[184,185] name="a"
    body: BlockStatement[187,233]
      body[0]: VariableDeclaration[190,199] kind="var"
        declarations[0]: VariableDeclarator[194,195]
          id: Identifier[194,195] name="b"
        declarations[1]: VariableDeclarator[197,198]
          id: Identifier[197,198] name="c"
      body[1]: VariableDeclaration[201,219] kind="var"
        declarations: VariableDeclarator[205,218]
          id: Identifier[205,206] name="d"
          init: SequenceExpression[210,217]
            expressions[0]: Identifier[210,211] name="b"
            expressions[1]: Identifier[213,214] name="c"
            expressions[2]: Identifier[216,217] name="a"
      body[2]: ExpressionStatement[221,231]
        expression: CallExpression[221,230]
          callee: Identifier[221,224] name="log"
          arguments[0]: Identifier[225,226] name="d"
          arguments[1]: Identifier[228,229] name="d"
  body[4]: ExpressionStatement[234,246]
    expression: CallExpression[234,245]
      callee: Identifier[234,242] name="declared"
      arguments: Literal[243,244] value=3 raw="3"
  body[5]: ExpressionStatement[247,259]
    expression: CallExpression[247,258]
      callee: Identifier[247,255] name="declared"
      arguments: Literal[256,257] value=4 raw="4"
  body[6]: FunctionDeclaration[260,328]
    id: Identifier[269,276] name="written"
    params: Identifier[277,278] name="a"
    body: BlockStatement[280,328]
      body[0]: VariableDeclaration[283,292] kind="var"
        declarations[0]: VariableDeclarator[287,288]
          id: Identifier[287,288] name="b"
        declarations[1]: VariableDeclarator[290,291]
          id: Identifier[290,291] name="c"
      body[1]: ExpressionStatement[294,309]
        expression: AssignmentExpression[294,308] operator="="
          left: Identifier[294,295] name="b"
          right: CallExpression[298,308]
            callee: Identifier[298,301] name="log"
            arguments: Literal[302,307] value="set" raw="\"set\""
      body[2]: ExpressionStatement[311,326]
        expression: CallExpression[311,325]
          callee: Identifier[311,314] name="log"
          arguments[0]: SequenceExpression[316,320]
            expressions[0]: Identifier[316,317] name="b"
            expressions[1]: Identifier[319,320] name="a"
          arguments[1]: Identifier[323,324] name="c"
  body[7]: ExpressionStatement[329,340]
    expression: CallExpression[329,339]
      callee: Identifier[329,336] name="written"
      arguments: Literal[337,338] value=6 raw="6"
  body[8]: ExpressionStatement[341,352]
    expression: CallExpression[341,351]
      callee: Identifier[341,348] name="written"
      arguments: Literal[349,350] value=7 raw="7"
  body[9]: FunctionDeclaration[353,458]
    id: Identifier[362,369] name="closure"
    params: Identifier[370,371] name="a"
    body: BlockStatement[373,458]
      body[0]: VariableDeclaration[376,391] kind="var"
        declarations[0]: VariableDeclarator[380,381]
          id: Identifier[380,381] name="b"
        declarations[1]: VariableDeclarator[385,390]
          id: Identifier[385,386] name="c"
          init: Literal[389,390] value=8 raw="8"
      body[1]: ExpressionStatement[393,408]
        expression: CallExpression[393,407]
          callee: Identifier[393,396] name="log"
          arguments[0]: SequenceExpression[398,402]
            expressions[0]: Identifier[398,399] name="b"
            expressions[1]: Identifier[401,402] name="a"
          arguments[1]: Identifier[405,406] name="c"
      body[2]: FunctionDeclaration[410,442]
        id: Identifier[419,423] name="read"
        body: BlockStatement[426,442]
          body: ReturnStatement[430,439]
            argument: Identifier[437,438] name="b"
      body[3]: ExpressionStatement[444,456]
        expression: CallExpression[444,455]
          callee: Identifier[444,447] name="log"
          arguments: CallExpression[448,454]
            callee: Identifier[448,452] name="read"
  body[10]: ExpressionStatement[459,470]
    expression: CallExpression[459,469]
      callee: Identifier[459,466] name="closure"
      arguments: Literal[467,468] value=9 raw="9"
  body[11]: ExpressionStatement[471,483]
    expression: CallExpression[471,482]
      callee: Identifier[471,478] name="closure"
      arguments: Literal[479,481] value=10 raw="10"
  body[12]: FunctionDeclaration[484,564]
    id: Identifier[493,502] name="evaluated"
    params: Identifier[503,504] name="a"
    body: BlockStatement[506,564]
      body[0]: VariableDeclaration[509,525] kind="var"
        declarations[0]: VariableDeclarator[513,514]
          id: Identifier[513,514] name="b"
        declarations[1]: VariableDeclarator[518,524]
          id: Identifier[518,519] name="c"
          init: Literal[522,524] value=11 raw="11"
      body[1]: ExpressionStatement[527,542]
        expression: CallExpression[527,541]
          callee: Identifier[527,531] name="eval"
          arguments: Literal[532,540] value="b = 12" raw="\"b = 12\""
      body[2]: ExpressionStatement[544,562]
        expression: CallExpression[544,561]
          callee: Identifier[544,547] name="log"
          arguments[0]: SequenceExpression[549,553]
            expressions[0]: Identifier[549,550] name="b"
            expressions[1]: Identifier[552,553] name="a"
          arguments[1]: Identifier[556,557] name="c"
          arguments[2]: Identifier[559,560] name="b"
  body[13]: ExpressionStatement[565,579]
    expression: CallExpression[565,578]
      callee: Identifier[565,574] name="evaluated"
      arguments: Literal[575,577] value=13 raw="13"
  body[14]: ExpressionStatement[580,594]
    expression: CallExpression[580,593]
      callee: Identifier[580,589] name="evaluated"
      arguments: Literal[590,592] value=14 raw="14"
```

## prints {"mode":"beautify"}: code

```
function log() {
  console.log.apply(console, arguments);
}
function pair(a) {
  var b, c = 1;
  log((b, a), c);
  return [(b, a), c];
}
console.log(pair(1), pair(2));
function declared(a) {
  var b, c;
  var d = (b, c, a);
  log(d, d);
}
declared(3);
declared(4);
function written(a) {
  var b, c;
  b = log("set");
  log((b, a), c);
}
written(6);
written(7);
function closure(a) {
  var b, c = 8;
  log((b, a), c);
  function read() {
    return b;
  }
  log(read());
}
closure(9);
closure(10);
function evaluated(a) {
  var b, c = 11;
  eval("b = 12");
  log((b, a), c, b);
}
evaluated(13);
evaluated(14);
```

## prints {"mode":"minify"}: code

```
function log(){console.log.apply(console,arguments)}function pair(a){var b,c=1;log((b,a),c);return[(b,a),c]}console.log(pair(1),pair(2));function declared(a){var b,c;var d=(b,c,a);log(d,d)}declared(3);declared(4);function written(a){var b,c;b=log("set");log((b,a),c)}written(6);written(7);function closure(a){var b,c=8;log((b,a),c);function read(){return b}log(read())}closure(9);closure(10);function evaluated(a){var b,c=11;eval("b = 12");log((b,a),c,b)}evaluated(13);evaluated(14);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function log(){console.log.apply(console,arguments)}function pair(a){log(a,1);return[a,1]}console.log(pair(1),pair(2));function declared(a){var d=a;log(d,d)}declared(3),declared(4);function written(a){log((log("set"),a),void 0)}written(6),written(7);function closure(a){log(a,8),log(void 0)}closure(9),closure(10);function evaluated(a){var b,c=11;eval("b = 12"),log(a,c,b)}evaluated(13),evaluated(14);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function log(){console.log.apply(console,arguments)}function pair(a){log(a,1);return[a,1]}console.log(pair(1),pair(2));function declared(a){var d=a;log(d,d)}declared(3),declared(4);function written(a){log("set"),log(a,void 0)}written(6),written(7);function closure(a){log(a,8),log(void 0)}closure(9),closure(10);function evaluated(a){var b,c=11;eval("b = 12"),log(a,c,b)}evaluated(13),evaluated(14);
```

## prints {"mode":"copy"}: code

```
function log() {
	console.log.apply(console, arguments);
}
function pair(a) {
	var b,
		c = 1;
	log((b, a), c);
	return [(b, a), c];
}
console.log(pair(1), pair(2));
function declared(a) {
	var b, c;
	var d = (b, c, a);
	log(d, d);
}
declared(3);
declared(4);
function written(a) {
	var b, c;
	b = log("set");
	log((b, a), c);
}
written(6);
written(7);
function closure(a) {
	var b,
		c = 8;
	log((b, a), c);
	function read() {
		return b;
	}
	log(read());
}
closure(9);
closure(10);
function evaluated(a) {
	var b,
		c = 11;
	eval("b = 12");
	log((b, a), c, b);
}
evaluated(13);
evaluated(14);

```
