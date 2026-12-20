## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] )[16,17] {[18,19] const[21,26] name[27,28] =[29,30] string[31,36|32,35]="abc" ;[36,37] return[39,45] name[46,47] [[47,48] num[48,49] ][49,50] ;[50,51] }[52,53] function[54,62] name[63,72] ([72,73] )[73,74] {[75,76] const[78,83] name[84,85] =[86,87] string[88,93|89,92]="abc" ;[93,94] return[96,102] name[103,104] [[104,105] string[105,108|106,107]="1" ][108,109] ;[109,110] }[111,112] function[113,121] name[122,132] ([132,133] )[133,134] {[135,136] const[138,143] name[144,145] =[146,147] string[148,153|149,152]="abc" ;[153,154] return[156,162] name[163,164] [[164,165] num[165,166] ][166,167] ;[167,168] }[169,170] function[171,179] name[180,191] ([191,192] )[192,193] {[194,195] const[197,202] name[203,204] =[205,206] string[207,212|208,211]="abc" ;[212,213] return[215,221] name[222,223] [[223,224] num[224,225] ][225,226] ==/!=/===/!==[227,230] string[231,234|232,233]="b" ;[234,235] }[236,237] function[238,246] name[247,257] ([257,258] )[258,259] {[260,261] const[263,268] name[269,270] =[271,272] string[273,278|274,277]="abc" ;[278,279] return[281,287] typeof[288,294] name[295,296] [[296,297] num[297,298] ][298,299] ;[299,300] }[301,302] function[303,311] name[312,328] ([328,329] )[329,330] {[331,332] const[334,339] name[340,341] =[342,343] string[344,349|345,348]="abc" ;[349,350] return[352,358] typeof[359,365] name[366,367] [[367,368] num[368,369] ][369,370] ;[370,371] }[372,373] function[374,382] name[383,392] ([392,393] )[393,394] {[395,396] const[398,403] name[404,405] =[406,407] [[408,409] num[409,410] ,[410,411] num[412,413] ][413,414] ;[414,415] return[417,423] name[424,425] [[425,426] num[426,427] ][427,428] ;[428,429] }[430,431] function[432,440] name[441,450] ([450,451] )[451,452] {[453,454] const[456,461] name[462,463] =[464,465] [[466,467] num[467,468] ,[468,469] ,[470,471] num[472,473] ][473,474] ;[474,475] return[477,483] name[484,485] [[485,486] num[486,487] ][487,488] ;[488,489] }[490,491] function[492,500] name[501,516] ([516,517] )[517,518] {[519,520] const[522,527] name[528,529] =[530,531] [[532,533] name[533,540] .[540,541] name[541,544] ([544,545] string[545,551|546,550]="side" )[551,552] ,[552,553] num[554,555] ][555,556] ;[556,557] return[559,565] name[566,567] [[567,568] num[568,569] ][569,570] ;[570,571] }[572,573] function[574,582] name[583,599] ([599,600] )[600,601] {[602,603] const[605,610] name[611,612] =[613,614] string[615,620|616,619]="abc" ;[620,621] return[623,629] delete[630,636] name[637,638] [[638,639] num[639,640] ][640,641] ;[641,642] }[643,644] name[645,652] .[652,653] name[653,656] ([656,657] name[659,665] ([665,666] )[666,667] ,[667,668] name[670,679] ([679,680] )[680,681] ,[681,682] name[684,694] ([694,695] )[695,696] ,[696,697] name[699,710] ([710,711] )[711,712] ,[712,713] name[715,725] ([725,726] )[726,727] ,[727,728] name[730,746] ([746,747] )[747,748] ,[748,749] name[751,760] ([760,761] )[761,762] ,[762,763] name[765,774] ([774,775] )[775,776] ,[776,777] name[779,794] ([794,795] )[795,796] ,[796,797] name[799,815] ([815,816] )[816,817] )[818,819] ;[819,820] end=821
```

## parses: tree

```
Program[0,821] sourceType="module"
  body[0]: FunctionDeclaration[0,53]
    id: Identifier[9,15] name="charAt"
    body: BlockStatement[18,53]
      body[0]: VariableDeclaration[21,37] kind="const"
        declarations: VariableDeclarator[27,36]
          id: Identifier[27,28] name="s"
          init: Literal[31,36] value="abc" raw="\"abc\""
      body[1]: ReturnStatement[39,51]
        argument: MemberExpression[46,50] computed
          object: Identifier[46,47] name="s"
          property: Literal[48,49] value=1 raw="1"
  body[1]: FunctionDeclaration[54,112]
    id: Identifier[63,72] name="charAtKey"
    body: BlockStatement[75,112]
      body[0]: VariableDeclaration[78,94] kind="const"
        declarations: VariableDeclarator[84,93]
          id: Identifier[84,85] name="s"
          init: Literal[88,93] value="abc" raw="\"abc\""
      body[1]: ReturnStatement[96,110]
        argument: MemberExpression[103,109] computed
          object: Identifier[103,104] name="s"
          property: Literal[105,108] value="1" raw="\"1\""
  body[2]: FunctionDeclaration[113,170]
    id: Identifier[122,132] name="pastString"
    body: BlockStatement[135,170]
      body[0]: VariableDeclaration[138,154] kind="const"
        declarations: VariableDeclarator[144,153]
          id: Identifier[144,145] name="s"
          init: Literal[148,153] value="abc" raw="\"abc\""
      body[1]: ReturnStatement[156,168]
        argument: MemberExpression[163,167] computed
          object: Identifier[163,164] name="s"
          property: Literal[165,166] value=5 raw="5"
  body[3]: FunctionDeclaration[171,237]
    id: Identifier[180,191] name="compareChar"
    body: BlockStatement[194,237]
      body[0]: VariableDeclaration[197,213] kind="const"
        declarations: VariableDeclarator[203,212]
          id: Identifier[203,204] name="s"
          init: Literal[207,212] value="abc" raw="\"abc\""
      body[1]: ReturnStatement[215,235]
        argument: BinaryExpression[222,234] operator="==="
          left: MemberExpression[222,226] computed
            object: Identifier[222,223] name="s"
            property: Literal[224,225] value=1 raw="1"
          right: Literal[231,234] value="b" raw="\"b\""
  body[4]: FunctionDeclaration[238,302]
    id: Identifier[247,257] name="typeofChar"
    body: BlockStatement[260,302]
      body[0]: VariableDeclaration[263,279] kind="const"
        declarations: VariableDeclarator[269,278]
          id: Identifier[269,270] name="s"
          init: Literal[273,278] value="abc" raw="\"abc\""
      body[1]: ReturnStatement[281,300]
        argument: UnaryExpression[288,299] prefix operator="typeof"
          argument: MemberExpression[295,299] computed
            object: Identifier[295,296] name="s"
            property: Literal[297,298] value=1 raw="1"
  body[5]: FunctionDeclaration[303,373]
    id: Identifier[312,328] name="typeofPastString"
    body: BlockStatement[331,373]
      body[0]: VariableDeclaration[334,350] kind="const"
        declarations: VariableDeclarator[340,349]
          id: Identifier[340,341] name="s"
          init: Literal[344,349] value="abc" raw="\"abc\""
      body[1]: ReturnStatement[352,371]
        argument: UnaryExpression[359,370] prefix operator="typeof"
          argument: MemberExpression[366,370] computed
            object: Identifier[366,367] name="s"
            property: Literal[368,369] value=5 raw="5"
  body[6]: FunctionDeclaration[374,431]
    id: Identifier[383,392] name="pastArray"
    body: BlockStatement[395,431]
      body[0]: VariableDeclaration[398,415] kind="const"
        declarations: VariableDeclarator[404,414]
          id: Identifier[404,405] name="a"
          init: ArrayExpression[408,414]
            elements[0]: Literal[409,410] value=1 raw="1"
            elements[1]: Literal[412,413] value=2 raw="2"
      body[1]: ReturnStatement[417,429]
        argument: MemberExpression[424,428] computed
          object: Identifier[424,425] name="a"
          property: Literal[426,427] value=5 raw="5"
  body[7]: FunctionDeclaration[432,491]
    id: Identifier[441,450] name="arrayHole"
    body: BlockStatement[453,491]
      body[0]: VariableDeclaration[456,475] kind="const"
        declarations: VariableDeclarator[462,474]
          id: Identifier[462,463] name="a"
          init: ArrayExpression[466,474]
            elements[0]: Literal[467,468] value=1 raw="1"
            elements[1]: null
            elements[2]: Literal[472,473] value=3 raw="3"
      body[1]: ReturnStatement[477,489]
        argument: MemberExpression[484,488] computed
          object: Identifier[484,485] name="a"
          property: Literal[486,487] value=1 raw="1"
  body[8]: FunctionDeclaration[492,573]
    id: Identifier[501,516] name="sideEffectArray"
    body: BlockStatement[519,573]
      body[0]: VariableDeclaration[522,557] kind="const"
        declarations: VariableDeclarator[528,556]
          id: Identifier[528,529] name="a"
          init: ArrayExpression[532,556]
            elements[0]: CallExpression[533,552]
              callee: MemberExpression[533,544]
                object: Identifier[533,540] name="console"
                property: Identifier[541,544] name="log"
              arguments: Literal[545,551] value="side" raw="\"side\""
            elements[1]: Literal[554,555] value=2 raw="2"
      body[1]: ReturnStatement[559,571]
        argument: MemberExpression[566,570] computed
          object: Identifier[566,567] name="a"
          property: Literal[568,569] value=5 raw="5"
  body[9]: FunctionDeclaration[574,644]
    id: Identifier[583,599] name="deletePastString"
    body: BlockStatement[602,644]
      body[0]: VariableDeclaration[605,621] kind="const"
        declarations: VariableDeclarator[611,620]
          id: Identifier[611,612] name="s"
          init: Literal[615,620] value="abc" raw="\"abc\""
      body[1]: ReturnStatement[623,642]
        argument: UnaryExpression[630,641] prefix operator="delete"
          argument: MemberExpression[637,641] computed
            object: Identifier[637,638] name="s"
            property: Literal[639,640] value=5 raw="5"
  body[10]: ExpressionStatement[645,820]
    expression: CallExpression[645,819]
      callee: MemberExpression[645,656]
        object: Identifier[645,652] name="console"
        property: Identifier[653,656] name="log"
      arguments[0]: CallExpression[659,667]
        callee: Identifier[659,665] name="charAt"
      arguments[1]: CallExpression[670,681]
        callee: Identifier[670,679] name="charAtKey"
      arguments[2]: CallExpression[684,696]
        callee: Identifier[684,694] name="pastString"
      arguments[3]: CallExpression[699,712]
        callee: Identifier[699,710] name="compareChar"
      arguments[4]: CallExpression[715,727]
        callee: Identifier[715,725] name="typeofChar"
      arguments[5]: CallExpression[730,748]
        callee: Identifier[730,746] name="typeofPastString"
      arguments[6]: CallExpression[751,762]
        callee: Identifier[751,760] name="pastArray"
      arguments[7]: CallExpression[765,776]
        callee: Identifier[765,774] name="arrayHole"
      arguments[8]: CallExpression[779,796]
        callee: Identifier[779,794] name="sideEffectArray"
      arguments[9]: CallExpression[799,817]
        callee: Identifier[799,815] name="deletePastString"
```

## prints {"mode":"beautify"}: code

```
function charAt() {
  const s = "abc";
  return s[1];
}
function charAtKey() {
  const s = "abc";
  return s["1"];
}
function pastString() {
  const s = "abc";
  return s[5];
}
function compareChar() {
  const s = "abc";
  return s[1] === "b";
}
function typeofChar() {
  const s = "abc";
  return typeof s[1];
}
function typeofPastString() {
  const s = "abc";
  return typeof s[5];
}
function pastArray() {
  const a = [1, 2];
  return a[5];
}
function arrayHole() {
  const a = [1, , 3];
  return a[1];
}
function sideEffectArray() {
  const a = [console.log("side"), 2];
  return a[5];
}
function deletePastString() {
  const s = "abc";
  return delete s[5];
}
console.log(
  charAt(),
  charAtKey(),
  pastString(),
  compareChar(),
  typeofChar(),
  typeofPastString(),
  pastArray(),
  arrayHole(),
  sideEffectArray(),
  deletePastString()
);
```

## prints {"mode":"minify"}: code

```
function charAt(){const s="abc";return s[1]}function charAtKey(){const s="abc";return s["1"]}function pastString(){const s="abc";return s[5]}function compareChar(){const s="abc";return s[1]==="b"}function typeofChar(){const s="abc";return typeof s[1]}function typeofPastString(){const s="abc";return typeof s[5]}function pastArray(){const a=[1,2];return a[5]}function arrayHole(){const a=[1,,3];return a[1]}function sideEffectArray(){const a=[console.log("side"),2];return a[5]}function deletePastString(){const s="abc";return delete s[5]}console.log(charAt(),charAtKey(),pastString(),compareChar(),typeofChar(),typeofPastString(),pastArray(),arrayHole(),sideEffectArray(),deletePastString());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log("b","b",void 0,!0,"string","undefined",void 0,void 0,[console.log("side"),2][5],delete"abc"[5]);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function charAt(){return"b"}function charAtKey(){return"b"}function pastString(){return void 0}function compareChar(){return!0}function typeofChar(){return"string"}function typeofPastString(){return"undefined"}function pastArray(){return void 0}function arrayHole(){return void 0}function sideEffectArray(){return[console.log("side"),2][5]}function deletePastString(){return delete"abc"[5]}console.log(charAt(),charAtKey(),pastString(),compareChar(),typeofChar(),typeofPastString(),pastArray(),arrayHole(),sideEffectArray(),deletePastString());
```

## prints {"mode":"copy"}: code

```
function charAt() {
	const s = "abc";
	return s[1];
}
function charAtKey() {
	const s = "abc";
	return s["1"];
}
function pastString() {
	const s = "abc";
	return s[5];
}
function compareChar() {
	const s = "abc";
	return s[1] === "b";
}
function typeofChar() {
	const s = "abc";
	return typeof s[1];
}
function typeofPastString() {
	const s = "abc";
	return typeof s[5];
}
function pastArray() {
	const a = [1, 2];
	return a[5];
}
function arrayHole() {
	const a = [1, , 3];
	return a[1];
}
function sideEffectArray() {
	const a = [console.log("side"), 2];
	return a[5];
}
function deletePastString() {
	const s = "abc";
	return delete s[5];
}
console.log(
	charAt(),
	charAtKey(),
	pastString(),
	compareChar(),
	typeofChar(),
	typeofPastString(),
	pastArray(),
	arrayHole(),
	sideEffectArray(),
	deletePastString()
);

```
