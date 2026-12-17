## tokenizes: tokens

```
comment[0,79|2,79|0,2]// for[80,83] ([84,85] var[85,88] name[89,90] =[91,92] num[93,94] ;[94,95] name[96,97] </>/<=/>=[98,99] num[100,101] ;[101,102] name[103,104] ++/--[104,106] )[106,107] {[108,109] name[111,118] .[118,119] name[119,122] ([122,123] name[123,124] )[124,125] ;[125,126] continue[128,136] ;[136,137] var[139,142] name[143,144] =[145,146] name[147,148] ;[148,149] }[150,151] name[152,159] .[159,160] name[160,163] ([163,164] name[164,165] )[165,166] ;[166,167] ([168,169] function[169,177] ([178,179] )[179,180] {[181,182] do[184,186] {[187,188] continue[191,199] ;[199,200] var[203,206] name[207,208] =[209,210] string[211,220|212,219]="defined" ;[220,221] }[223,224] while[225,230] ([231,232] name[232,233] &&[234,236] name[237,238] .[238,239] name[239,240] )[240,241] ;[241,242] name[244,251] .[251,252] name[252,255] ([255,256] name[256,257] )[257,258] ;[258,259] }[260,261] )[261,262] ([262,263] )[263,264] ;[264,265] var[266,269] name[270,271] =[272,273] num[274,275] ;[275,276] do[277,279] {[280,281] name[283,284] ++/--[284,286] ;[286,287] if[289,291] ([292,293] name[293,294] </>/<=/>=[295,296] num[297,298] )[298,299] continue[300,308] ;[308,309] name[311,318] .[318,319] name[319,322] ([322,323] string[323,326|324,325]="k" ,[326,327] name[328,329] )[329,330] ;[330,331] continue[333,341] ;[341,342] var[344,347] name[348,349] =[350,351] num[352,353] ;[353,354] }[355,356] while[357,362] ([363,364] name[364,365] </>/<=/>=[366,367] num[368,369] )[369,370] ;[370,371] name[372,379] .[379,380] name[380,383] ([383,384] name[384,385] )[385,386] ;[386,387] name[388,393] :[393,394] for[395,398] ([399,400] var[400,403] name[404,405] =[406,407] num[408,409] ;[409,410] name[411,412] </>/<=/>=[413,414] num[415,416] ;[416,417] name[418,419] ++/--[419,421] )[421,422] {[423,424] for[426,429] ([430,431] var[431,434] name[435,436] =[437,438] num[439,440] ;[440,441] name[442,443] </>/<=/>=[444,445] num[446,447] ;[447,448] name[449,450] ++/--[450,452] )[452,453] {[454,455] name[458,465] .[465,466] name[466,469] ([469,470] name[470,471] ,[471,472] name[473,474] )[474,475] ;[475,476] continue[479,487] name[488,493] ;[493,494] var[497,500] name[501,502] =[503,504] num[505,506] ;[506,507] }[509,510] }[511,512] name[513,520] .[520,521] name[521,524] ([524,525] name[525,526] )[526,527] ;[527,528] var[529,532] name[533,534] =[535,536] num[537,538] ;[538,539] while[540,545] ([546,547] name[547,548] </>/<=/>=[549,550] num[551,552] )[552,553] {[554,555] name[557,558] ++/--[558,560] ;[560,561] name[563,570] .[570,571] name[571,574] ([574,575] name[575,576] )[576,577] ;[577,578] continue[580,588] ;[588,589] function[591,599] name[600,601] ([601,602] )[602,603] {[604,605] }[605,606] }[607,608] end=609
```

## parses: tree

```
Program[0,609] sourceType="module"
  body[0]: ForStatement[80,151]
    init: VariableDeclaration[85,94] kind="var"
      declarations: VariableDeclarator[89,94]
        id: Identifier[89,90] name="i"
        init: Literal[93,94] value=0 raw="0"
    test: BinaryExpression[96,101] operator="<"
      left: Identifier[96,97] name="i"
      right: Literal[100,101] value=3 raw="3"
    update: UpdateExpression[103,106] operator="++"
      argument: Identifier[103,104] name="i"
    body: BlockStatement[108,151]
      body[0]: ExpressionStatement[111,126]
        expression: CallExpression[111,125]
          callee: MemberExpression[111,122]
            object: Identifier[111,118] name="console"
            property: Identifier[119,122] name="log"
          arguments: Identifier[123,124] name="i"
      body[1]: ContinueStatement[128,137]
      body[2]: VariableDeclaration[139,149] kind="var"
        declarations: VariableDeclarator[143,148]
          id: Identifier[143,144] name="z"
          init: Identifier[147,148] name="i"
  body[1]: ExpressionStatement[152,167]
    expression: CallExpression[152,166]
      callee: MemberExpression[152,163]
        object: Identifier[152,159] name="console"
        property: Identifier[160,163] name="log"
      arguments: Identifier[164,165] name="z"
  body[2]: ExpressionStatement[168,265]
    expression: CallExpression[168,264]
      callee: FunctionExpression[169,261]
        body: BlockStatement[181,261]
          body[0]: DoWhileStatement[184,242]
            body: BlockStatement[187,224]
              body[0]: ContinueStatement[191,200]
              body[1]: VariableDeclaration[203,221] kind="var"
                declarations: VariableDeclarator[207,220]
                  id: Identifier[207,208] name="b"
                  init: Literal[211,220] value="defined" raw="\"defined\""
            test: LogicalExpression[232,240] operator="&&"
              left: Identifier[232,233] name="b"
              right: MemberExpression[237,240]
                object: Identifier[237,238] name="b"
                property: Identifier[239,240] name="c"
          body[1]: ExpressionStatement[244,259]
            expression: CallExpression[244,258]
              callee: MemberExpression[244,255]
                object: Identifier[244,251] name="console"
                property: Identifier[252,255] name="log"
              arguments: Identifier[256,257] name="b"
  body[3]: VariableDeclaration[266,276] kind="var"
    declarations: VariableDeclarator[270,275]
      id: Identifier[270,271] name="k"
      init: Literal[274,275] value=0 raw="0"
  body[4]: DoWhileStatement[277,371]
    body: BlockStatement[280,356]
      body[0]: ExpressionStatement[283,287]
        expression: UpdateExpression[283,286] operator="++"
          argument: Identifier[283,284] name="k"
      body[1]: IfStatement[289,309]
        test: BinaryExpression[293,298] operator="<"
          left: Identifier[293,294] name="k"
          right: Literal[297,298] value=3 raw="3"
        consequent: ContinueStatement[300,309]
      body[2]: ExpressionStatement[311,331]
        expression: CallExpression[311,330]
          callee: MemberExpression[311,322]
            object: Identifier[311,318] name="console"
            property: Identifier[319,322] name="log"
          arguments[0]: Literal[323,326] value="k" raw="\"k\""
          arguments[1]: Identifier[328,329] name="k"
      body[3]: ContinueStatement[333,342]
      body[4]: VariableDeclaration[344,354] kind="var"
        declarations: VariableDeclarator[348,353]
          id: Identifier[348,349] name="w"
          init: Literal[352,353] value=5 raw="5"
    test: BinaryExpression[364,369] operator="<"
      left: Identifier[364,365] name="k"
      right: Literal[368,369] value=5 raw="5"
  body[5]: ExpressionStatement[372,387]
    expression: CallExpression[372,386]
      callee: MemberExpression[372,383]
        object: Identifier[372,379] name="console"
        property: Identifier[380,383] name="log"
      arguments: Identifier[384,385] name="w"
  body[6]: LabeledStatement[388,512]
    label: Identifier[388,393] name="outer"
    body: ForStatement[395,512]
      init: VariableDeclaration[400,409] kind="var"
        declarations: VariableDeclarator[404,409]
          id: Identifier[404,405] name="a"
          init: Literal[408,409] value=0 raw="0"
      test: BinaryExpression[411,416] operator="<"
        left: Identifier[411,412] name="a"
        right: Literal[415,416] value=2 raw="2"
      update: UpdateExpression[418,421] operator="++"
        argument: Identifier[418,419] name="a"
      body: BlockStatement[423,512]
        body: ForStatement[426,510]
          init: VariableDeclaration[431,440] kind="var"
            declarations: VariableDeclarator[435,440]
              id: Identifier[435,436] name="c"
              init: Literal[439,440] value=0 raw="0"
          test: BinaryExpression[442,447] operator="<"
            left: Identifier[442,443] name="c"
            right: Literal[446,447] value=2 raw="2"
          update: UpdateExpression[449,452] operator="++"
            argument: Identifier[449,450] name="c"
          body: BlockStatement[454,510]
            body[0]: ExpressionStatement[458,476]
              expression: CallExpression[458,475]
                callee: MemberExpression[458,469]
                  object: Identifier[458,465] name="console"
                  property: Identifier[466,469] name="log"
                arguments[0]: Identifier[470,471] name="a"
                arguments[1]: Identifier[473,474] name="c"
            body[1]: ContinueStatement[479,494]
              label: Identifier[488,493] name="outer"
            body[2]: VariableDeclaration[497,507] kind="var"
              declarations: VariableDeclarator[501,506]
                id: Identifier[501,502] name="y"
                init: Literal[505,506] value=1 raw="1"
  body[7]: ExpressionStatement[513,528]
    expression: CallExpression[513,527]
      callee: MemberExpression[513,524]
        object: Identifier[513,520] name="console"
        property: Identifier[521,524] name="log"
      arguments: Identifier[525,526] name="y"
  body[8]: VariableDeclaration[529,539] kind="var"
    declarations: VariableDeclarator[533,538]
      id: Identifier[533,534] name="n"
      init: Literal[537,538] value=0 raw="0"
  body[9]: WhileStatement[540,608]
    test: BinaryExpression[547,552] operator="<"
      left: Identifier[547,548] name="n"
      right: Literal[551,552] value=2 raw="2"
    body: BlockStatement[554,608]
      body[0]: ExpressionStatement[557,561]
        expression: UpdateExpression[557,560] operator="++"
          argument: Identifier[557,558] name="n"
      body[1]: ExpressionStatement[563,578]
        expression: CallExpression[563,577]
          callee: MemberExpression[563,574]
            object: Identifier[563,570] name="console"
            property: Identifier[571,574] name="log"
          arguments: Identifier[575,576] name="n"
      body[2]: ContinueStatement[580,589]
      body[3]: FunctionDeclaration[591,606]
        id: Identifier[600,601] name="q"
        body: BlockStatement[604,606]
```

## prints {"mode":"beautify"}: code

```
for (var i = 0; i < 3; i++) {
  console.log(i);
  continue;
  var z = i;
}
console.log(z);
(
  function () {
    do {
      continue;
      var b = "defined";
    } while (b && b.c);
    console.log(b);
  }
)();
var k = 0;
do {
  k++;
  if (k < 3) continue;
  console.log("k", k);
  continue;
  var w = 5;
} while (k < 5);
console.log(w);
outer: for (var a = 0; a < 2; a++) {
  for (var c = 0; c < 2; c++) {
    console.log(a, c);
    continue outer;
    var y = 1;
  }
}
console.log(y);
var n = 0;
while (n < 2) {
  n++;
  console.log(n);
  continue;
  function q() {}
}
```

## prints {"mode":"minify"}: code

```
for(var i=0;i<3;i++){console.log(i);continue;var z=i}console.log(z);(function(){do{continue;var b="defined"}while(b&&b.c);console.log(b)})();var k=0;do{k++;if(k<3)continue;console.log("k",k);continue;var w=5}while(k<5);console.log(w);outer:for(var a=0;a<2;a++){for(var c=0;c<2;c++){console.log(a,c);continue outer;var y=1}}console.log(y);var n=0;while(n<2){n++;console.log(n);continue;function q(){}}
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
for(var i=0;i<3;i++){console.log(i);var z}console.log(z);do{var b}while(b);console.log(b);var k=0;do{k++;if(k<3)continue;console.log("k",k);var w}while(k<5);console.log(w);outer:for(var a=0;a<2;a++)for(var c=0;c<2;c++){console.log(a,c);continue outer;var y}console.log(y);for(var n=0;n<2;)n++,console.log(n);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
for(var i=0;i<3;i++){console.log(i);var z}console.log(z),function(){do{var b}while(b);console.log(b)}();var k=0;do{k++;if(k<3)continue;console.log("k",k);var w}while(k<5);console.log(w);outer:for(var a=0;a<2;a++)for(var c=0;c<2;c++){console.log(a,c);continue outer;var y}console.log(y);for(var n=0;n<2;){n++,console.log(n);continue;function q(){}}
```

## prints {"mode":"copy"}: code

```
// A `continue` ending what runs of a loop's body, only a `var` after it, goes.
for (var i = 0; i < 3; i++) {
	console.log(i);
	continue;
	var z = i;
}
console.log(z);
(function () {
	do {
		continue;
		var b = "defined";
	} while (b && b.c);
	console.log(b);
})();
var k = 0;
do {
	k++;
	if (k < 3) continue;
	console.log("k", k);
	continue;
	var w = 5;
} while (k < 5);
console.log(w);
outer: for (var a = 0; a < 2; a++) {
	for (var c = 0; c < 2; c++) {
		console.log(a, c);
		continue outer;
		var y = 1;
	}
}
console.log(y);
var n = 0;
while (n < 2) {
	n++;
	console.log(n);
	continue;
	function q() {}
}

```
