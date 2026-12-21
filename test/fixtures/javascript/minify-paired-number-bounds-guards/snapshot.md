## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,22] )[22,23] {[24,25] name[27,34] .[34,35] name[35,38] ([38,39] name[39,45] .[45,46] name[46,55] )[55,56] ;[56,57] name[59,66] .[66,67] name[67,70] ([70,71] name[71,77] .[77,78] name[78,87] )[87,88] ;[88,89] }[90,91] function[92,100] name[101,110] ([110,111] name[111,116] )[116,117] {[118,119] name[121,128] .[128,129] name[129,132] ([132,133] string[133,144|134,143]="different" ,[144,145] name[146,151] )[151,152] ;[152,153] }[154,155] function[156,164] name[165,172] ([172,173] )[173,174] {[175,176] name[178,185] .[185,186] name[186,189] ([189,190] string[190,199|191,198]="barrier" )[199,200] ;[200,201] }[202,203] name[204,210] ([210,211] {[211,212] name[213,222] :[222,223] num[224,225] ,[225,226] name[227,236] :[236,237] num[238,239] }[240,241] )[241,242] ;[242,243] name[244,251] .[251,252] name[252,255] ([255,256] name[256,262] .[262,263] name[263,272] )[272,273] ;[273,274] name[275,282] .[282,283] name[283,286] ([286,287] name[287,293] .[293,294] name[294,303] )[303,304] ;[304,305] name[306,315] ([315,316] name[316,322] .[322,323] name[323,332] )[332,333] ;[333,334] name[335,342] .[342,343] name[343,346] ([346,347] name[347,353] .[353,354] name[354,363] ,[363,364] num[365,366] )[366,367] ;[367,368] name[369,376] .[376,377] name[377,380] ([380,381] name[381,387] .[387,388] name[388,397] ,[397,398] num[399,400] )[400,401] ;[401,402] name[403,410] .[410,411] name[411,414] ([414,415] name[415,421] .[421,422] name[422,431] )[431,432] ;[432,433] name[434,441] ([441,442] )[442,443] ;[443,444] name[445,452] .[452,453] name[453,456] ([456,457] name[457,463] .[463,464] name[464,473] )[473,474] ;[474,475] name[476,483] .[483,484] name[484,487] ([487,488] name[488,494] [[494,495] string[495,506|496,505]="MAX_VALUE" ][506,507] )[507,508] ;[508,509] name[510,517] .[517,518] name[518,521] ([521,522] name[522,528] [[528,529] string[529,540|530,539]="MIN_VALUE" ][540,541] )[541,542] ;[542,543] name[544,551] [[551,552] string[552,557|553,556]="log" ][557,558] ([558,559] name[559,565] .[565,566] name[566,575] )[575,576] ;[576,577] name[578,585] [[585,586] string[586,591|587,590]="log" ][591,592] ([592,593] name[593,599] .[599,600] name[600,609] )[609,610] ;[610,611] name[612,619] .[619,620] name[620,623] ([623,624] name[624,630] .[630,631] name[631,640] )[640,641] ;[641,642] name[643,650] .[650,651] name[651,654] ([654,655] comment[655,672|657,670|655,657]/* name[673,679] .[679,680] name[680,689] )[689,690] ;[690,691] var[692,695] name[696,700] =[701,702] {[703,704] name[706,710] :[710,711] function[712,720] ([721,722] name[722,727] )[727,728] {[729,730] name[733,740] .[740,741] name[741,744] ([744,745] string[745,751|746,750]="sink" ,[751,752] name[753,758] )[758,759] ;[759,760] }[762,763] }[764,765] ;[765,766] name[767,771] .[771,772] name[772,776] ([776,777] name[777,783] .[783,784] name[784,793] )[793,794] ;[794,795] name[796,800] .[800,801] name[801,805] ([805,806] name[806,812] .[812,813] name[813,822] )[822,823] ;[823,824] ([825,826] name[826,830] .[830,831] name[831,835] ||[836,838] name[839,848] )[848,849] ([849,850] name[850,856] .[856,857] name[857,866] )[866,867] ;[867,868] ([869,870] name[870,874] .[874,875] name[875,879] ||[880,882] name[883,892] )[892,893] ([893,894] name[894,900] .[900,901] name[901,910] )[910,911] ;[911,912] end=913
```

## parses: tree

```
Program[0,913] sourceType="module"
  body[0]: FunctionDeclaration[0,91]
    id: Identifier[9,15] name="shadow"
    params: Identifier[16,22] name="Number"
    body: BlockStatement[24,91]
      body[0]: ExpressionStatement[27,57]
        expression: CallExpression[27,56]
          callee: MemberExpression[27,38]
            object: Identifier[27,34] name="console"
            property: Identifier[35,38] name="log"
          arguments: MemberExpression[39,55]
            object: Identifier[39,45] name="Number"
            property: Identifier[46,55] name="MAX_VALUE"
      body[1]: ExpressionStatement[59,89]
        expression: CallExpression[59,88]
          callee: MemberExpression[59,70]
            object: Identifier[59,66] name="console"
            property: Identifier[67,70] name="log"
          arguments: MemberExpression[71,87]
            object: Identifier[71,77] name="Number"
            property: Identifier[78,87] name="MIN_VALUE"
  body[1]: FunctionDeclaration[92,155]
    id: Identifier[101,110] name="different"
    params: Identifier[111,116] name="value"
    body: BlockStatement[118,155]
      body: ExpressionStatement[121,153]
        expression: CallExpression[121,152]
          callee: MemberExpression[121,132]
            object: Identifier[121,128] name="console"
            property: Identifier[129,132] name="log"
          arguments[0]: Literal[133,144] value="different" raw="\"different\""
          arguments[1]: Identifier[146,151] name="value"
  body[2]: FunctionDeclaration[156,203]
    id: Identifier[165,172] name="barrier"
    body: BlockStatement[175,203]
      body: ExpressionStatement[178,201]
        expression: CallExpression[178,200]
          callee: MemberExpression[178,189]
            object: Identifier[178,185] name="console"
            property: Identifier[186,189] name="log"
          arguments: Literal[190,199] value="barrier" raw="\"barrier\""
  body[3]: ExpressionStatement[204,243]
    expression: CallExpression[204,242]
      callee: Identifier[204,210] name="shadow"
      arguments: ObjectExpression[211,241]
        properties[0]: Property[213,225] kind="init"
          key: Identifier[213,222] name="MAX_VALUE"
          value: Literal[224,225] value=7 raw="7"
        properties[1]: Property[227,239] kind="init"
          key: Identifier[227,236] name="MIN_VALUE"
          value: Literal[238,239] value=3 raw="3"
  body[4]: ExpressionStatement[244,274]
    expression: CallExpression[244,273]
      callee: MemberExpression[244,255]
        object: Identifier[244,251] name="console"
        property: Identifier[252,255] name="log"
      arguments: MemberExpression[256,272]
        object: Identifier[256,262] name="Number"
        property: Identifier[263,272] name="MIN_VALUE"
  body[5]: ExpressionStatement[275,305]
    expression: CallExpression[275,304]
      callee: MemberExpression[275,286]
        object: Identifier[275,282] name="console"
        property: Identifier[283,286] name="log"
      arguments: MemberExpression[287,303]
        object: Identifier[287,293] name="Number"
        property: Identifier[294,303] name="MAX_VALUE"
  body[6]: ExpressionStatement[306,334]
    expression: CallExpression[306,333]
      callee: Identifier[306,315] name="different"
      arguments: MemberExpression[316,332]
        object: Identifier[316,322] name="Number"
        property: Identifier[323,332] name="MIN_VALUE"
  body[7]: ExpressionStatement[335,368]
    expression: CallExpression[335,367]
      callee: MemberExpression[335,346]
        object: Identifier[335,342] name="console"
        property: Identifier[343,346] name="log"
      arguments[0]: MemberExpression[347,363]
        object: Identifier[347,353] name="Number"
        property: Identifier[354,363] name="MAX_VALUE"
      arguments[1]: Literal[365,366] value=0 raw="0"
  body[8]: ExpressionStatement[369,402]
    expression: CallExpression[369,401]
      callee: MemberExpression[369,380]
        object: Identifier[369,376] name="console"
        property: Identifier[377,380] name="log"
      arguments[0]: MemberExpression[381,397]
        object: Identifier[381,387] name="Number"
        property: Identifier[388,397] name="MIN_VALUE"
      arguments[1]: Literal[399,400] value=0 raw="0"
  body[9]: ExpressionStatement[403,433]
    expression: CallExpression[403,432]
      callee: MemberExpression[403,414]
        object: Identifier[403,410] name="console"
        property: Identifier[411,414] name="log"
      arguments: MemberExpression[415,431]
        object: Identifier[415,421] name="Number"
        property: Identifier[422,431] name="MAX_VALUE"
  body[10]: ExpressionStatement[434,444]
    expression: CallExpression[434,443]
      callee: Identifier[434,441] name="barrier"
  body[11]: ExpressionStatement[445,475]
    expression: CallExpression[445,474]
      callee: MemberExpression[445,456]
        object: Identifier[445,452] name="console"
        property: Identifier[453,456] name="log"
      arguments: MemberExpression[457,473]
        object: Identifier[457,463] name="Number"
        property: Identifier[464,473] name="MIN_VALUE"
  body[12]: ExpressionStatement[476,509]
    expression: CallExpression[476,508]
      callee: MemberExpression[476,487]
        object: Identifier[476,483] name="console"
        property: Identifier[484,487] name="log"
      arguments: MemberExpression[488,507] computed
        object: Identifier[488,494] name="Number"
        property: Literal[495,506] value="MAX_VALUE" raw="\"MAX_VALUE\""
  body[13]: ExpressionStatement[510,543]
    expression: CallExpression[510,542]
      callee: MemberExpression[510,521]
        object: Identifier[510,517] name="console"
        property: Identifier[518,521] name="log"
      arguments: MemberExpression[522,541] computed
        object: Identifier[522,528] name="Number"
        property: Literal[529,540] value="MIN_VALUE" raw="\"MIN_VALUE\""
  body[14]: ExpressionStatement[544,577]
    expression: CallExpression[544,576]
      callee: MemberExpression[544,558] computed
        object: Identifier[544,551] name="console"
        property: Literal[552,557] value="log" raw="\"log\""
      arguments: MemberExpression[559,575]
        object: Identifier[559,565] name="Number"
        property: Identifier[566,575] name="MAX_VALUE"
  body[15]: ExpressionStatement[578,611]
    expression: CallExpression[578,610]
      callee: MemberExpression[578,592] computed
        object: Identifier[578,585] name="console"
        property: Literal[586,591] value="log" raw="\"log\""
      arguments: MemberExpression[593,609]
        object: Identifier[593,599] name="Number"
        property: Identifier[600,609] name="MIN_VALUE"
  body[16]: ExpressionStatement[612,642]
    expression: CallExpression[612,641]
      callee: MemberExpression[612,623]
        object: Identifier[612,619] name="console"
        property: Identifier[620,623] name="log"
      arguments: MemberExpression[624,640]
        object: Identifier[624,630] name="Number"
        property: Identifier[631,640] name="MAX_VALUE"
  body[17]: ExpressionStatement[643,691]
    expression: CallExpression[643,690]
      callee: MemberExpression[643,654]
        object: Identifier[643,650] name="console"
        property: Identifier[651,654] name="log"
      arguments: MemberExpression[673,689]
        object: Identifier[673,679] name="Number"
        property: Identifier[680,689] name="MIN_VALUE"
  body[18]: VariableDeclaration[692,766] kind="var"
    declarations: VariableDeclarator[696,765]
      id: Identifier[696,700] name="sink"
      init: ObjectExpression[703,765]
        properties: Property[706,763] kind="init"
          key: Identifier[706,710] name="take"
          value: FunctionExpression[712,763]
            params: Identifier[722,727] name="value"
            body: BlockStatement[729,763]
              body: ExpressionStatement[733,760]
                expression: CallExpression[733,759]
                  callee: MemberExpression[733,744]
                    object: Identifier[733,740] name="console"
                    property: Identifier[741,744] name="log"
                  arguments[0]: Literal[745,751] value="sink" raw="\"sink\""
                  arguments[1]: Identifier[753,758] name="value"
  body[19]: ExpressionStatement[767,795]
    expression: CallExpression[767,794]
      callee: MemberExpression[767,776]
        object: Identifier[767,771] name="sink"
        property: Identifier[772,776] name="take"
      arguments: MemberExpression[777,793]
        object: Identifier[777,783] name="Number"
        property: Identifier[784,793] name="MAX_VALUE"
  body[20]: ExpressionStatement[796,824]
    expression: CallExpression[796,823]
      callee: MemberExpression[796,805]
        object: Identifier[796,800] name="sink"
        property: Identifier[801,805] name="take"
      arguments: MemberExpression[806,822]
        object: Identifier[806,812] name="Number"
        property: Identifier[813,822] name="MIN_VALUE"
  body[21]: ExpressionStatement[825,868]
    expression: CallExpression[825,867]
      callee: LogicalExpression[826,848] operator="||"
        left: MemberExpression[826,835]
          object: Identifier[826,830] name="sink"
          property: Identifier[831,835] name="take"
        right: Identifier[839,848] name="different"
      arguments: MemberExpression[850,866]
        object: Identifier[850,856] name="Number"
        property: Identifier[857,866] name="MAX_VALUE"
  body[22]: ExpressionStatement[869,912]
    expression: CallExpression[869,911]
      callee: LogicalExpression[870,892] operator="||"
        left: MemberExpression[870,879]
          object: Identifier[870,874] name="sink"
          property: Identifier[875,879] name="take"
        right: Identifier[883,892] name="different"
      arguments: MemberExpression[894,910]
        object: Identifier[894,900] name="Number"
        property: Identifier[901,910] name="MIN_VALUE"
```

## prints {"mode":"beautify"}: code

```
function shadow(Number) {
  console.log(Number.MAX_VALUE);
  console.log(Number.MIN_VALUE);
}
function different(value) {
  console.log("different", value);
}
function barrier() {
  console.log("barrier");
}
shadow({ MAX_VALUE: 7, MIN_VALUE: 3 });
console.log(Number.MIN_VALUE);
console.log(Number.MAX_VALUE);
different(Number.MIN_VALUE);
console.log(Number.MAX_VALUE, 0);
console.log(Number.MIN_VALUE, 0);
console.log(Number.MAX_VALUE);
barrier();
console.log(Number.MIN_VALUE);
console.log(Number["MAX_VALUE"]);
console.log(Number["MIN_VALUE"]);
console["log"](Number.MAX_VALUE);
console["log"](Number.MIN_VALUE);
console.log(Number.MAX_VALUE);
console.log(Number.MIN_VALUE);
var sink = {
  take: function (value) {
    console.log("sink", value);
  },
};
sink.take(Number.MAX_VALUE);
sink.take(Number.MIN_VALUE);
(sink.take || different)(Number.MAX_VALUE);
(sink.take || different)(Number.MIN_VALUE);
```

## prints {"mode":"minify"}: code

```
function shadow(Number){console.log(Number.MAX_VALUE);console.log(Number.MIN_VALUE)}function different(value){console.log("different",value)}function barrier(){console.log("barrier")}shadow({MAX_VALUE:7,MIN_VALUE:3});console.log(Number.MIN_VALUE);console.log(Number.MAX_VALUE);different(Number.MIN_VALUE);console.log(Number.MAX_VALUE,0);console.log(Number.MIN_VALUE,0);console.log(Number.MAX_VALUE);barrier();console.log(Number.MIN_VALUE);console.log(Number["MAX_VALUE"]);console.log(Number["MIN_VALUE"]);console["log"](Number.MAX_VALUE);console["log"](Number.MIN_VALUE);console.log(Number.MAX_VALUE);console.log(Number.MIN_VALUE);var sink={take:function(value){console.log("sink",value)}};sink.take(Number.MAX_VALUE);sink.take(Number.MIN_VALUE);(sink.take||different)(Number.MAX_VALUE);(sink.take||different)(Number.MIN_VALUE);
```

## prints {"mode":"minify","compress":{"inline":false},"mangle":false,"ecma":2020,"format":{"comments":"all"}}: code

```
function shadow(Number){console.log(Number.MAX_VALUE),console.log(Number.MIN_VALUE)}function different(value){console.log(`different`,value)}function barrier(){console.log(`barrier`)}shadow({MAX_VALUE:7,MIN_VALUE:3}),console.log(5e-324),console.log(Number.MAX_VALUE),different(5e-324),console.log(Number.MAX_VALUE,0),console.log(5e-324,0),console.log(Number.MAX_VALUE),barrier(),console.log(5e-324),console.log(Number.MAX_VALUE),console.log(Number.MIN_VALUE),console.log(Number.MAX_VALUE),console.log(5e-324),console.log(Number.MAX_VALUE),console.log(/*! keep bound */Number.MIN_VALUE);var sink={take:function(value){console.log(`sink`,value)}};sink.take(Number.MAX_VALUE),sink.take(5e-324),(sink.take||different)(Number.MAX_VALUE),(sink.take||different)(5e-324);
```

## prints {"mode":"minify","compress":false,"mangle":false,"ecma":2020}: code

```
function shadow(Number){console.log(Number.MAX_VALUE);console.log(Number.MIN_VALUE)}function different(value){console.log("different",value)}function barrier(){console.log("barrier")}shadow({MAX_VALUE:7,MIN_VALUE:3});console.log(Number.MIN_VALUE);console.log(Number.MAX_VALUE);different(Number.MIN_VALUE);console.log(Number.MAX_VALUE,0);console.log(Number.MIN_VALUE,0);console.log(Number.MAX_VALUE);barrier();console.log(Number.MIN_VALUE);console.log(Number["MAX_VALUE"]);console.log(Number["MIN_VALUE"]);console["log"](Number.MAX_VALUE);console["log"](Number.MIN_VALUE);console.log(Number.MAX_VALUE);console.log(/*! keep bound */Number.MIN_VALUE);var sink={take:function(value){console.log("sink",value)}};sink.take(Number.MAX_VALUE);sink.take(Number.MIN_VALUE);(sink.take||different)(Number.MAX_VALUE);(sink.take||different)(Number.MIN_VALUE);
```

## prints {"mode":"copy"}: code

```
function shadow(Number) {
	console.log(Number.MAX_VALUE);
	console.log(Number.MIN_VALUE);
}
function different(value) {
	console.log("different", value);
}
function barrier() {
	console.log("barrier");
}
shadow({ MAX_VALUE: 7, MIN_VALUE: 3 });
console.log(Number.MIN_VALUE);
console.log(Number.MAX_VALUE);
different(Number.MIN_VALUE);
console.log(Number.MAX_VALUE, 0);
console.log(Number.MIN_VALUE, 0);
console.log(Number.MAX_VALUE);
barrier();
console.log(Number.MIN_VALUE);
console.log(Number["MAX_VALUE"]);
console.log(Number["MIN_VALUE"]);
console["log"](Number.MAX_VALUE);
console["log"](Number.MIN_VALUE);
console.log(Number.MAX_VALUE);
console.log(/*! keep bound */ Number.MIN_VALUE);
var sink = {
	take: function (value) {
		console.log("sink", value);
	}
};
sink.take(Number.MAX_VALUE);
sink.take(Number.MIN_VALUE);
(sink.take || different)(Number.MAX_VALUE);
(sink.take || different)(Number.MIN_VALUE);

```

## prints {"mode":"minify","compress":{"inline":false},"mangle":false,"ecma":2020,"format":{"comments":"all","ecma":2020}}: code

```
function shadow(Number){console.log(Number.MAX_VALUE),console.log(Number.MIN_VALUE)}function different(value){console.log(`different`,value)}function barrier(){console.log(`barrier`)}shadow({MAX_VALUE:7,MIN_VALUE:3}),console.log(5e-324),console.log(Number.MAX_VALUE),different(5e-324),console.log(Number.MAX_VALUE,0),console.log(5e-324,0),console.log(Number.MAX_VALUE),barrier(),console.log(5e-324),console.log(Number.MAX_VALUE),console.log(Number.MIN_VALUE),console.log(Number.MAX_VALUE),console.log(5e-324),console.log(Number.MAX_VALUE),console.log(/*! keep bound */Number.MIN_VALUE);var sink={take:function(value){console.log(`sink`,value)}};sink.take(Number.MAX_VALUE),sink.take(5e-324),(sink.take||different)(Number.MAX_VALUE),(sink.take||different)(5e-324);
```
