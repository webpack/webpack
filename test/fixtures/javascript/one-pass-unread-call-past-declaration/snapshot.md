## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] string[8,15|9,14]="outer" ;[15,16] ([17,18] function[18,26] ([27,28] name[28,29] )[29,30] {[31,32] var[34,37] name[38,39] =[40,41] string[42,48|43,47]="GOOD" +/-[49,50] name[51,52] ,[52,53] name[56,57] =[58,59] string[60,65|61,64]="BAD" ,[65,66] name[69,70] =[71,72] string[73,76|74,75]="!" ,[76,77] name[80,81] =[82,83] name[84,85] ;[85,86] name[88,95] .[95,96] name[96,99] ([99,100] name[100,101] +/-[102,103] name[104,105] )[105,106] ;[106,107] }[108,109] )[109,110] ([110,111] string[111,114|112,113]="!" )[114,115] ,[115,116] ([118,119] function[119,127] ([128,129] )[129,130] {[131,132] var[135,138] name[139,140] ;[140,141] name[144,151] .[151,152] name[152,155] ([155,156] typeof[156,162] name[163,164] ,[164,165] name[166,167] )[167,168] ;[168,169] }[171,172] )[172,173] ([173,174] )[174,175] ;[175,176] ([177,178] function[178,186] ([187,188] )[188,189] {[190,191] var[193,196] name[197,198] =[199,200] num[201,202] ;[202,203] name[205,212] .[212,213] name[213,216] ([216,217] name[217,218] )[218,219] ;[219,220] }[221,222] )[222,223] ([223,224] )[224,225] ,[225,226] name[227,234] .[234,235] name[235,238] ([238,239] name[239,240] )[240,241] ;[241,242] var[243,246] name[247,250] =[251,252] [[253,254] ][254,255] ;[255,256] ([257,258] function[258,266] ([267,268] )[268,269] {[270,271] var[273,276] name[277,278] =[279,280] num[281,282] ;[282,283] name[285,288] .[288,289] name[289,293] ([293,294] function[294,302] ([303,304] )[304,305] {[306,307] return[310,316] name[317,318] ++/--[318,320] ;[320,321] }[323,324] )[324,325] ;[325,326] }[327,328] )[328,329] ([329,330] )[330,331] ,[331,332] name[333,340] .[340,341] name[341,344] ([344,345] name[345,348] [[348,349] num[349,350] ][350,351] ([351,352] )[352,353] ,[353,354] name[355,358] [[358,359] num[359,360] ][360,361] ([361,362] )[362,363] )[363,364] ;[364,365] ([366,367] function[367,375] ([376,377] )[377,378] {[379,380] var[382,385] name[386,387] =[388,389] num[390,391] ;[391,392] return[394,400] ;[400,401] name[403,410] .[410,411] name[411,414] ([414,415] name[415,416] )[416,417] ;[417,418] }[419,420] )[420,421] ([421,422] )[422,423] ,[423,424] name[425,432] .[432,433] name[433,436] ([436,437] string[437,440|438,439]="k" )[440,441] ;[441,442] ([443,444] function[444,452] ([453,454] )[454,455] {[456,457] var[459,462] name[463,464] =[465,466] num[467,468] ;[468,469] if[471,473] ([474,475] name[475,476] )[476,477] return[478,484] ;[484,485] name[487,494] .[494,495] name[495,498] ([498,499] string[499,502|500,501]="l" )[502,503] ;[503,504] }[505,506] )[506,507] ([507,508] )[508,509] ,[509,510] name[511,518] .[518,519] name[519,522] ([522,523] string[523,532|524,531]="after l" )[532,533] ;[533,534] ([535,536] function[536,544] ([545,546] )[546,547] {[548,549] var[551,554] name[555,556] =[557,558] num[559,560] ;[560,561] name[563,564] ;[564,565] }[566,567] )[567,568] ([568,569] )[569,570] ,[570,571] name[572,579] .[579,580] name[580,583] ([583,584] string[584,587|585,586]="m" )[587,588] ;[588,589] ([590,591] function[591,599] ([600,601] )[601,602] {[603,604] var[606,609] name[610,611] =[612,613] num[614,615] ;[615,616] name[618,625] .[625,626] name[626,629] ([629,630] name[630,639] .[639,640] name[640,646] ,[646,647] name[648,649] )[649,650] ;[650,651] }[652,653] )[653,654] ([654,655] num[655,656] )[656,657] ,[657,658] name[659,666] .[666,667] name[667,670] ([670,671] string[671,674|672,673]="n" )[674,675] ;[675,676] var[677,680] name[681,682] =[683,684] [[685,686] ([688,689] function[689,697] ([698,699] )[699,700] {[701,702] var[705,708] name[709,710] =[711,712] num[713,714] ;[714,715] name[718,725] .[725,726] name[726,729] ([729,730] name[730,731] )[731,732] ;[732,733] }[735,736] )[736,737] ([737,738] )[738,739] ,[739,740] num[742,743] ][744,745] ;[745,746] name[747,754] .[754,755] name[755,758] ([758,759] name[759,760] )[760,761] ;[761,762] end=763
```

## parses: tree

```
Program[0,763] sourceType="module"
  body[0]: VariableDeclaration[0,16] kind="var"
    declarations: VariableDeclarator[4,15]
      id: Identifier[4,5] name="a"
      init: Literal[8,15] value="outer" raw="\"outer\""
  body[1]: ExpressionStatement[17,176]
    expression: SequenceExpression[17,175]
      expressions[0]: CallExpression[17,115]
        callee: FunctionExpression[18,109]
          params: Identifier[28,29] name="x"
          body: BlockStatement[31,109]
            body[0]: VariableDeclaration[34,86] kind="var"
              declarations[0]: VariableDeclarator[38,52]
                id: Identifier[38,39] name="b"
                init: BinaryExpression[42,52] operator="+"
                  left: Literal[42,48] value="GOOD" raw="\"GOOD\""
                  right: Identifier[51,52] name="x"
              declarations[1]: VariableDeclarator[56,65]
                id: Identifier[56,57] name="e"
                init: Literal[60,65] value="BAD" raw="\"BAD\""
              declarations[2]: VariableDeclarator[69,76]
                id: Identifier[69,70] name="k"
                init: Literal[73,76] value="!" raw="\"!\""
              declarations[3]: VariableDeclarator[80,85]
                id: Identifier[80,81] name="e"
                init: Identifier[84,85] name="b"
            body[1]: ExpressionStatement[88,107]
              expression: CallExpression[88,106]
                callee: MemberExpression[88,99]
                  object: Identifier[88,95] name="console"
                  property: Identifier[96,99] name="log"
                arguments: BinaryExpression[100,105] operator="+"
                  left: Identifier[100,101] name="e"
                  right: Identifier[104,105] name="k"
        arguments: Literal[111,114] value="!" raw="\"!\""
      expressions[1]: CallExpression[118,175]
        callee: FunctionExpression[119,172]
          body: BlockStatement[131,172]
            body[0]: VariableDeclaration[135,141] kind="var"
              declarations: VariableDeclarator[139,140]
                id: Identifier[139,140] name="c"
            body[1]: ExpressionStatement[144,169]
              expression: CallExpression[144,168]
                callee: MemberExpression[144,155]
                  object: Identifier[144,151] name="console"
                  property: Identifier[152,155] name="log"
                arguments[0]: UnaryExpression[156,164] prefix operator="typeof"
                  argument: Identifier[163,164] name="c"
                arguments[1]: Identifier[166,167] name="a"
  body[2]: ExpressionStatement[177,242]
    expression: SequenceExpression[177,241]
      expressions[0]: CallExpression[177,225]
        callee: FunctionExpression[178,222]
          body: BlockStatement[190,222]
            body[0]: VariableDeclaration[193,203] kind="var"
              declarations: VariableDeclarator[197,202]
                id: Identifier[197,198] name="a"
                init: Literal[201,202] value=1 raw="1"
            body[1]: ExpressionStatement[205,220]
              expression: CallExpression[205,219]
                callee: MemberExpression[205,216]
                  object: Identifier[205,212] name="console"
                  property: Identifier[213,216] name="log"
                arguments: Identifier[217,218] name="a"
      expressions[1]: CallExpression[227,241]
        callee: MemberExpression[227,238]
          object: Identifier[227,234] name="console"
          property: Identifier[235,238] name="log"
        arguments: Identifier[239,240] name="a"
  body[3]: VariableDeclaration[243,256] kind="var"
    declarations: VariableDeclarator[247,255]
      id: Identifier[247,250] name="fns"
      init: ArrayExpression[253,255]
  body[4]: ExpressionStatement[257,365]
    expression: SequenceExpression[257,364]
      expressions[0]: CallExpression[257,331]
        callee: FunctionExpression[258,328]
          body: BlockStatement[270,328]
            body[0]: VariableDeclaration[273,283] kind="var"
              declarations: VariableDeclarator[277,282]
                id: Identifier[277,278] name="f"
                init: Literal[281,282] value=6 raw="6"
            body[1]: ExpressionStatement[285,326]
              expression: CallExpression[285,325]
                callee: MemberExpression[285,293]
                  object: Identifier[285,288] name="fns"
                  property: Identifier[289,293] name="push"
                arguments: FunctionExpression[294,324]
                  body: BlockStatement[306,324]
                    body: ReturnStatement[310,321]
                      argument: UpdateExpression[317,320] operator="++"
                        argument: Identifier[317,318] name="f"
      expressions[1]: CallExpression[333,364]
        callee: MemberExpression[333,344]
          object: Identifier[333,340] name="console"
          property: Identifier[341,344] name="log"
        arguments[0]: CallExpression[345,353]
          callee: MemberExpression[345,351] computed
            object: Identifier[345,348] name="fns"
            property: Literal[349,350] value=0 raw="0"
        arguments[1]: CallExpression[355,363]
          callee: MemberExpression[355,361] computed
            object: Identifier[355,358] name="fns"
            property: Literal[359,360] value=0 raw="0"
  body[5]: ExpressionStatement[366,442]
    expression: SequenceExpression[366,441]
      expressions[0]: CallExpression[366,423]
        callee: FunctionExpression[367,420]
          body: BlockStatement[379,420]
            body[0]: VariableDeclaration[382,392] kind="var"
              declarations: VariableDeclarator[386,391]
                id: Identifier[386,387] name="k"
                init: Literal[390,391] value=2 raw="2"
            body[1]: ReturnStatement[394,401]
            body[2]: ExpressionStatement[403,418]
              expression: CallExpression[403,417]
                callee: MemberExpression[403,414]
                  object: Identifier[403,410] name="console"
                  property: Identifier[411,414] name="log"
                arguments: Identifier[415,416] name="k"
      expressions[1]: CallExpression[425,441]
        callee: MemberExpression[425,436]
          object: Identifier[425,432] name="console"
          property: Identifier[433,436] name="log"
        arguments: Literal[437,440] value="k" raw="\"k\""
  body[6]: ExpressionStatement[443,534]
    expression: SequenceExpression[443,533]
      expressions[0]: CallExpression[443,509]
        callee: FunctionExpression[444,506]
          body: BlockStatement[456,506]
            body[0]: VariableDeclaration[459,469] kind="var"
              declarations: VariableDeclarator[463,468]
                id: Identifier[463,464] name="l"
                init: Literal[467,468] value=1 raw="1"
            body[1]: IfStatement[471,485]
              test: Identifier[475,476] name="l"
              consequent: ReturnStatement[478,485]
            body[2]: ExpressionStatement[487,504]
              expression: CallExpression[487,503]
                callee: MemberExpression[487,498]
                  object: Identifier[487,494] name="console"
                  property: Identifier[495,498] name="log"
                arguments: Literal[499,502] value="l" raw="\"l\""
      expressions[1]: CallExpression[511,533]
        callee: MemberExpression[511,522]
          object: Identifier[511,518] name="console"
          property: Identifier[519,522] name="log"
        arguments: Literal[523,532] value="after l" raw="\"after l\""
  body[7]: ExpressionStatement[535,589]
    expression: SequenceExpression[535,588]
      expressions[0]: CallExpression[535,570]
        callee: FunctionExpression[536,567]
          body: BlockStatement[548,567]
            body[0]: VariableDeclaration[551,561] kind="var"
              declarations: VariableDeclarator[555,560]
                id: Identifier[555,556] name="m"
                init: Literal[559,560] value=1 raw="1"
            body[1]: ExpressionStatement[563,565]
              expression: Identifier[563,564] name="m"
      expressions[1]: CallExpression[572,588]
        callee: MemberExpression[572,583]
          object: Identifier[572,579] name="console"
          property: Identifier[580,583] name="log"
        arguments: Literal[584,587] value="m" raw="\"m\""
  body[8]: ExpressionStatement[590,676]
    expression: SequenceExpression[590,675]
      expressions[0]: CallExpression[590,657]
        callee: FunctionExpression[591,653]
          body: BlockStatement[603,653]
            body[0]: VariableDeclaration[606,616] kind="var"
              declarations: VariableDeclarator[610,615]
                id: Identifier[610,611] name="n"
                init: Literal[614,615] value=3 raw="3"
            body[1]: ExpressionStatement[618,651]
              expression: CallExpression[618,650]
                callee: MemberExpression[618,629]
                  object: Identifier[618,625] name="console"
                  property: Identifier[626,629] name="log"
                arguments[0]: MemberExpression[630,646]
                  object: Identifier[630,639] name="arguments"
                  property: Identifier[640,646] name="length"
                arguments[1]: Identifier[648,649] name="n"
        arguments: Literal[655,656] value=1 raw="1"
      expressions[1]: CallExpression[659,675]
        callee: MemberExpression[659,670]
          object: Identifier[659,666] name="console"
          property: Identifier[667,670] name="log"
        arguments: Literal[671,674] value="n" raw="\"n\""
  body[9]: VariableDeclaration[677,746] kind="var"
    declarations: VariableDeclarator[681,745]
      id: Identifier[681,682] name="x"
      init: ArrayExpression[685,745]
        elements[0]: CallExpression[688,739]
          callee: FunctionExpression[689,736]
            body: BlockStatement[701,736]
              body[0]: VariableDeclaration[705,715] kind="var"
                declarations: VariableDeclarator[709,714]
                  id: Identifier[709,710] name="o"
                  init: Literal[713,714] value=1 raw="1"
              body[1]: ExpressionStatement[718,733]
                expression: CallExpression[718,732]
                  callee: MemberExpression[718,729]
                    object: Identifier[718,725] name="console"
                    property: Identifier[726,729] name="log"
                  arguments: Identifier[730,731] name="o"
        elements[1]: Literal[742,743] value=2 raw="2"
  body[10]: ExpressionStatement[747,762]
    expression: CallExpression[747,761]
      callee: MemberExpression[747,758]
        object: Identifier[747,754] name="console"
        property: Identifier[755,758] name="log"
      arguments: Identifier[759,760] name="x"
```

## prints {"mode":"beautify"}: code

```
var a = "outer";
(
  function(x) {
    var b = "GOOD" + x, e = "BAD", k = "!", e = b;
    console.log(e + k);
  }
)("!"),
function() {
  var c;
  console.log(typeof c, a);
}();
(
  function() {
    var a = 1;
    console.log(a);
  }
)(),
console.log(a);
var fns = [];
(
  function() {
    var f = 6;
    fns.push(
      function() {
        return f++;
      }
    );
  }
)(),
console.log(fns[0](), fns[0]());
(
  function() {
    var k = 2;
    return;
    console.log(k);
  }
)(),
console.log("k");
(
  function() {
    var l = 1;
    if (l) return;
    console.log("l");
  }
)(),
console.log("after l");
(
  function() {
    var m = 1;
    m;
  }
)(),
console.log("m");
(
  function() {
    var n = 3;
    console.log(arguments.length, n);
  }
)(1),
console.log("n");
var x =
  [
    function() {
      var o = 1;
      console.log(o);
    }(),
    2
  ];
console.log(x);
```

## prints {"mode":"minify"}: code

```
var a="outer";(function(x){var b="GOOD"+x,e="BAD",k="!",e=b;console.log(e+k)})("!"),function(){var c;console.log(typeof c,a)}();(function(){var a=1;console.log(a)})(),console.log(a);var fns=[];(function(){var f=6;fns.push(function(){return f++})})(),console.log(fns[0](),fns[0]());(function(){var k=2;return;console.log(k)})(),console.log("k");(function(){var l=1;if(l)return;console.log("l")})(),console.log("after l");(function(){var m=1;m})(),console.log("m");(function(){var n=3;console.log(arguments.length,n)})(1),console.log("n");var x=[function(){var o=1;console.log(o)}(),2];console.log(x);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var a="outer";console.log("GOOD!!"),console.log("undefined",a),console.log(1),console.log("outer");var fns=[];(function(){var f=6;fns.push(function(){return f++})})(),console.log(fns[0](),fns[0]());console.log("k"),function(){}(),console.log("after l"),console.log("m"),function(){console.log(arguments.length,3)}(1),console.log("n");var x=[function(){console.log(1)}(),2];console.log(x);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var a="outer";console.log("GOOD!!"),console.log("undefined",a),console.log(1),console.log(a);var fns=[];(function(){var f=6;fns.push(function(){return f++})})(),console.log(fns[0](),fns[0]());console.log("k"),function(){}(),console.log("after l"),console.log("m"),function(){console.log(arguments.length,3)}(1),console.log("n");var x=[function(){console.log(1)}(),2];console.log(x);
```

## prints {"mode":"copy"}: code

```
var a = "outer";
(function (x) {
	var b = "GOOD" + x,
		e = "BAD",
		k = "!",
		e = b;
	console.log(e + k);
})("!"),
	(function () {
		var c;
		console.log(typeof c, a);
	})();
(function () {
	var a = 1;
	console.log(a);
})(), console.log(a);
var fns = [];
(function () {
	var f = 6;
	fns.push(function () {
		return f++;
	});
})(), console.log(fns[0](), fns[0]());
(function () {
	var k = 2;
	return;
	console.log(k);
})(), console.log("k");
(function () {
	var l = 1;
	if (l) return;
	console.log("l");
})(), console.log("after l");
(function () {
	var m = 1;
	m;
})(), console.log("m");
(function () {
	var n = 3;
	console.log(arguments.length, n);
})(1), console.log("n");
var x = [
	(function () {
		var o = 1;
		console.log(o);
	})(),
	2
];
console.log(x);

```
