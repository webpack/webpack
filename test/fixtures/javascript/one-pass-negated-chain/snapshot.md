## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] ([11,12] function[12,20] ([21,22] )[22,23] {[24,25] for[27,30] ([31,32] var[32,35] name[36,39] in[40,42] {[43,44] name[45,46] :[46,47] num[48,49] }[50,51] )[51,52] name[53,54] ++/--[54,56] ;[56,57] return[59,65] function[66,74] ([75,76] name[76,77] )[77,78] {[79,80] name[83,90] .[90,91] name[91,94] ([94,95] string[95,103|96,102]="called" ,[103,104] name[105,106] ,[106,107] name[108,109] )[109,110] ;[110,111] }[113,114] ;[114,115] }[116,117] )[117,118] ([118,119] )[119,120] ([120,121] num[121,122] )[122,123] ;[123,124] ([125,126] function[126,134] ([135,136] )[136,137] {[138,139] for[141,144] ([145,146] var[146,149] name[150,153] in[154,156] {[157,158] name[159,160] :[160,161] num[162,163] }[164,165] )[165,166] name[167,168] ++/--[168,170] ;[170,171] return[173,179] {[180,181] name[184,187] name[188,189] ([189,190] )[190,191] {[192,193] name[197,204] .[204,205] name[205,208] ([208,209] string[209,217|210,216]="getter" )[217,218] ;[218,219] return[223,229] num[230,231] ;[231,232] }[235,236] }[238,239] ;[239,240] }[241,242] )[242,243] ([243,244] )[244,245] .[245,246] name[246,247] ;[247,248] ([249,250] function[250,258] ([259,260] )[260,261] {[262,263] for[265,268] ([269,270] var[270,273] name[274,277] in[278,280] {[281,282] name[283,284] :[284,285] num[286,287] }[288,289] )[289,290] name[291,292] ++/--[292,294] ;[294,295] return[297,303] [[304,305] function[308,316] ([317,318] )[318,319] {[320,321] name[325,332] .[332,333] name[333,336] ([336,337] string[337,346|338,345]="element" )[346,347] ;[347,348] }[351,352] ][354,355] ;[355,356] }[357,358] )[358,359] ([359,360] )[360,361] [[361,362] num[362,363] ][363,364] ([364,365] )[365,366] ;[366,367] ([368,369] function[369,377] ([378,379] )[379,380] {[381,382] for[384,387] ([388,389] var[389,392] name[393,396] in[397,399] {[400,401] name[402,403] :[403,404] num[405,406] }[407,408] )[408,409] name[410,411] ++/--[411,413] ;[413,414] return[416,422] {[423,424] name[427,428] :[428,429] function[430,438] ([439,440] )[440,441] {[442,443] name[447,454] .[454,455] name[455,458] ([458,459] string[459,467|460,466]="method" ,[467,468] this[469,473] .[473,474] name[474,475] )[475,476] ;[476,477] }[480,481] ,[481,482] name[485,486] :[486,487] num[488,489] }[491,492] ;[492,493] }[494,495] )[495,496] ([496,497] )[497,498] .[498,499] name[499,500] ([500,501] )[501,502] ;[502,503] if[504,506] ([507,508] name[508,509] )[509,510] ([512,513] function[513,521] ([522,523] )[523,524] {[525,526] return[529,535] function[536,544] ([545,546] )[546,547] {[548,549] name[553,560] .[560,561] name[561,564] ([564,565] string[565,569|566,568]="if" )[569,570] ;[570,571] }[574,575] ;[575,576] function[579,587] name[588,594] ([594,595] )[595,596] {[597,598] }[598,599] }[601,602] )[602,603] ([603,604] )[604,605] ([605,606] )[606,607] ;[607,608] ([609,610] function[610,618] ([619,620] )[620,621] {[622,623] for[625,628] ([629,630] var[630,633] name[634,637] in[638,640] {[641,642] name[643,644] :[644,645] num[646,647] }[648,649] )[649,650] name[651,652] ++/--[652,654] ;[654,655] return[657,663] name[664,671] .[671,672] name[672,675] ;[675,676] }[677,678] )[678,679] .[679,680] name[680,684] ([684,685] num[685,686] )[686,687] ([687,688] string[688,694|689,693]="call" )[694,695] ;[695,696] ([697,698] function[698,706] ([707,708] )[708,709] {[710,711] for[713,716] ([717,718] var[718,721] name[722,725] in[726,728] {[729,730] name[731,732] :[732,733] num[734,735] }[736,737] )[737,738] name[739,740] ++/--[740,742] ;[742,743] return[745,751] function[752,760] ([761,762] )[762,763] {[764,765] name[768,775] .[775,776] name[776,779] ([779,780] string[780,790|781,789]="optional" )[790,791] ;[791,792] }[794,795] ;[795,796] }[797,798] )[798,799] ([799,800] )[800,801] ?.[801,803] ([803,804] )[804,805] ;[805,806] name[807,814] .[814,815] name[815,818] ([818,819] name[819,820] )[820,821] ;[821,822] end=823
```

## parses: tree

```
Program[0,823] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="n"
      init: Literal[8,9] value=0 raw="0"
  body[1]: ExpressionStatement[11,124]
    expression: CallExpression[11,123]
      callee: CallExpression[11,120]
        callee: FunctionExpression[12,117]
          body: BlockStatement[24,117]
            body[0]: ForInStatement[27,57]
              left: VariableDeclaration[32,39] kind="var"
                declarations: VariableDeclarator[36,39]
                  id: Identifier[36,39] name="key"
              right: ObjectExpression[43,51]
                properties: Property[45,49] kind="init"
                  key: Identifier[45,46] name="a"
                  value: Literal[48,49] value=1 raw="1"
              body: ExpressionStatement[53,57]
                expression: UpdateExpression[53,56] operator="++"
                  argument: Identifier[53,54] name="n"
            body[1]: ReturnStatement[59,115]
              argument: FunctionExpression[66,114]
                params: Identifier[76,77] name="k"
                body: BlockStatement[79,114]
                  body: ExpressionStatement[83,111]
                    expression: CallExpression[83,110]
                      callee: MemberExpression[83,94]
                        object: Identifier[83,90] name="console"
                        property: Identifier[91,94] name="log"
                      arguments[0]: Literal[95,103] value="called" raw="\"called\""
                      arguments[1]: Identifier[105,106] name="k"
                      arguments[2]: Identifier[108,109] name="n"
      arguments: Literal[121,122] value=5 raw="5"
  body[2]: ExpressionStatement[125,248]
    expression: MemberExpression[125,247]
      object: CallExpression[125,245]
        callee: FunctionExpression[126,242]
          body: BlockStatement[138,242]
            body[0]: ForInStatement[141,171]
              left: VariableDeclaration[146,153] kind="var"
                declarations: VariableDeclarator[150,153]
                  id: Identifier[150,153] name="key"
              right: ObjectExpression[157,165]
                properties: Property[159,163] kind="init"
                  key: Identifier[159,160] name="a"
                  value: Literal[162,163] value=1 raw="1"
              body: ExpressionStatement[167,171]
                expression: UpdateExpression[167,170] operator="++"
                  argument: Identifier[167,168] name="n"
            body[1]: ReturnStatement[173,240]
              argument: ObjectExpression[180,239]
                properties: Property[184,236] kind="get"
                  key: Identifier[188,189] name="x"
                  value: FunctionExpression[189,236]
                    body: BlockStatement[192,236]
                      body[0]: ExpressionStatement[197,219]
                        expression: CallExpression[197,218]
                          callee: MemberExpression[197,208]
                            object: Identifier[197,204] name="console"
                            property: Identifier[205,208] name="log"
                          arguments: Literal[209,217] value="getter" raw="\"getter\""
                      body[1]: ReturnStatement[223,232]
                        argument: Literal[230,231] value=1 raw="1"
      property: Identifier[246,247] name="x"
  body[3]: ExpressionStatement[249,367]
    expression: CallExpression[249,366]
      callee: MemberExpression[249,364] computed
        object: CallExpression[249,361]
          callee: FunctionExpression[250,358]
            body: BlockStatement[262,358]
              body[0]: ForInStatement[265,295]
                left: VariableDeclaration[270,277] kind="var"
                  declarations: VariableDeclarator[274,277]
                    id: Identifier[274,277] name="key"
                right: ObjectExpression[281,289]
                  properties: Property[283,287] kind="init"
                    key: Identifier[283,284] name="a"
                    value: Literal[286,287] value=1 raw="1"
                body: ExpressionStatement[291,295]
                  expression: UpdateExpression[291,294] operator="++"
                    argument: Identifier[291,292] name="n"
              body[1]: ReturnStatement[297,356]
                argument: ArrayExpression[304,355]
                  elements: FunctionExpression[308,352]
                    body: BlockStatement[320,352]
                      body: ExpressionStatement[325,348]
                        expression: CallExpression[325,347]
                          callee: MemberExpression[325,336]
                            object: Identifier[325,332] name="console"
                            property: Identifier[333,336] name="log"
                          arguments: Literal[337,346] value="element" raw="\"element\""
        property: Literal[362,363] value=0 raw="0"
  body[4]: ExpressionStatement[368,503]
    expression: CallExpression[368,502]
      callee: MemberExpression[368,500]
        object: CallExpression[368,498]
          callee: FunctionExpression[369,495]
            body: BlockStatement[381,495]
              body[0]: ForInStatement[384,414]
                left: VariableDeclaration[389,396] kind="var"
                  declarations: VariableDeclarator[393,396]
                    id: Identifier[393,396] name="key"
                right: ObjectExpression[400,408]
                  properties: Property[402,406] kind="init"
                    key: Identifier[402,403] name="a"
                    value: Literal[405,406] value=1 raw="1"
                body: ExpressionStatement[410,414]
                  expression: UpdateExpression[410,413] operator="++"
                    argument: Identifier[410,411] name="n"
              body[1]: ReturnStatement[416,493]
                argument: ObjectExpression[423,492]
                  properties[0]: Property[427,481] kind="init"
                    key: Identifier[427,428] name="m"
                    value: FunctionExpression[430,481]
                      body: BlockStatement[442,481]
                        body: ExpressionStatement[447,477]
                          expression: CallExpression[447,476]
                            callee: MemberExpression[447,458]
                              object: Identifier[447,454] name="console"
                              property: Identifier[455,458] name="log"
                            arguments[0]: Literal[459,467] value="method" raw="\"method\""
                            arguments[1]: MemberExpression[469,475]
                              object: ThisExpression[469,473]
                              property: Identifier[474,475] name="v"
                  properties[1]: Property[485,489] kind="init"
                    key: Identifier[485,486] name="v"
                    value: Literal[488,489] value=7 raw="7"
        property: Identifier[499,500] name="m"
  body[5]: IfStatement[504,608]
    test: Identifier[508,509] name="n"
    consequent: ExpressionStatement[512,608]
      expression: CallExpression[512,607]
        callee: CallExpression[512,605]
          callee: FunctionExpression[513,602]
            body: BlockStatement[525,602]
              body[0]: ReturnStatement[529,576]
                argument: FunctionExpression[536,575]
                  body: BlockStatement[548,575]
                    body: ExpressionStatement[553,571]
                      expression: CallExpression[553,570]
                        callee: MemberExpression[553,564]
                          object: Identifier[553,560] name="console"
                          property: Identifier[561,564] name="log"
                        arguments: Literal[565,569] value="if" raw="\"if\""
              body[1]: FunctionDeclaration[579,599]
                id: Identifier[588,594] name="unused"
                body: BlockStatement[597,599]
  body[6]: ExpressionStatement[609,696]
    expression: CallExpression[609,695]
      callee: CallExpression[609,687]
        callee: MemberExpression[609,684]
          object: FunctionExpression[610,678]
            body: BlockStatement[622,678]
              body[0]: ForInStatement[625,655]
                left: VariableDeclaration[630,637] kind="var"
                  declarations: VariableDeclarator[634,637]
                    id: Identifier[634,637] name="key"
                right: ObjectExpression[641,649]
                  properties: Property[643,647] kind="init"
                    key: Identifier[643,644] name="a"
                    value: Literal[646,647] value=1 raw="1"
                body: ExpressionStatement[651,655]
                  expression: UpdateExpression[651,654] operator="++"
                    argument: Identifier[651,652] name="n"
              body[1]: ReturnStatement[657,676]
                argument: MemberExpression[664,675]
                  object: Identifier[664,671] name="console"
                  property: Identifier[672,675] name="log"
          property: Identifier[680,684] name="call"
        arguments: Literal[685,686] value=0 raw="0"
      arguments: Literal[688,694] value="call" raw="\"call\""
  body[7]: ExpressionStatement[697,806]
    expression: ChainExpression[697,805]
      expression: CallExpression[697,805] optional
        callee: CallExpression[697,801]
          callee: FunctionExpression[698,798]
            body: BlockStatement[710,798]
              body[0]: ForInStatement[713,743]
                left: VariableDeclaration[718,725] kind="var"
                  declarations: VariableDeclarator[722,725]
                    id: Identifier[722,725] name="key"
                right: ObjectExpression[729,737]
                  properties: Property[731,735] kind="init"
                    key: Identifier[731,732] name="a"
                    value: Literal[734,735] value=1 raw="1"
                body: ExpressionStatement[739,743]
                  expression: UpdateExpression[739,742] operator="++"
                    argument: Identifier[739,740] name="n"
              body[1]: ReturnStatement[745,796]
                argument: FunctionExpression[752,795]
                  body: BlockStatement[764,795]
                    body: ExpressionStatement[768,792]
                      expression: CallExpression[768,791]
                        callee: MemberExpression[768,779]
                          object: Identifier[768,775] name="console"
                          property: Identifier[776,779] name="log"
                        arguments: Literal[780,790] value="optional" raw="\"optional\""
  body[8]: ExpressionStatement[807,822]
    expression: CallExpression[807,821]
      callee: MemberExpression[807,818]
        object: Identifier[807,814] name="console"
        property: Identifier[815,818] name="log"
      arguments: Identifier[819,820] name="n"
```

## prints {"mode":"beautify"}: code

```
var n = 0;
(
  function() {
    for (var key in { a: 1 }) n++;
    return function(k) {
      console.log("called", k, n);
    };
  }
)()(5);
(
  function() {
    for (var key in { a: 1 }) n++;
    return {
      get x() {
        console.log("getter");
        return 1;
      }
    };
  }
)()
  .x;
(
  function() {
    for (var key in { a: 1 }) n++;
    return [
      function() {
        console.log("element");
      }
    ];
  }
)()[0]();
(
  function() {
    for (var key in { a: 1 }) n++;
    return {
      m: function() {
        console.log("method", this.v);
      },
      v: 7
    };
  }
)()
  .m();
if (n) (
  function() {
    return function() {
      console.log("if");
    };
    function unused() {}
  }
)()();
(
  function() {
    for (var key in { a: 1 }) n++;
    return console.log;
  }
).call(0)("call");
(
  function() {
    for (var key in { a: 1 }) n++;
    return function() {
      console.log("optional");
    };
  }
)()?.();
console.log(n);
```

## prints {"mode":"minify"}: code

```
var n=0;(function(){for(var key in{a:1})n++;return function(k){console.log("called",k,n)}})()(5);(function(){for(var key in{a:1})n++;return{get x(){console.log("getter");return 1}}})().x;(function(){for(var key in{a:1})n++;return[function(){console.log("element")}]})()[0]();(function(){for(var key in{a:1})n++;return{m:function(){console.log("method",this.v)},v:7}})().m();if(n)(function(){return function(){console.log("if")};function unused(){}})()();(function(){for(var key in{a:1})n++;return console.log}).call(0)("call");(function(){for(var key in{a:1})n++;return function(){console.log("optional")}})()?.();console.log(n);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var n=0;(function(){for(var key in{a:1})n++;return function(k){console.log("called",k,n)}})()(5);(function(){for(var key in{a:1})n++;return{get x(){return console.log("getter"),1}}})().x;(function(){for(var key in{a:1})n++;return[function(){console.log("element")}]})()[0]();(function(){for(var key in{a:1})n++;return{m:function(){console.log("method",this.v)},v:7}})().m();n&&(function(){console.log("if")})(),function(){for(var key in{a:1})n++;return console.log}.call(0)("call"),function(){for(var key in{a:1})n++;return function(){console.log("optional")}}()?.(),console.log(n);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var n=0;(function(){for(var key in{a:1})n++;return function(k){console.log("called",k,n)}})()(5);(function(){for(var key in{a:1})n++;return{get x(){return console.log("getter"),1}}})().x;(function(){for(var key in{a:1})n++;return[function(){console.log("element")}]})()[0]();(function(){for(var key in{a:1})n++;return{m:function(){console.log("method",this.v)},v:7}})().m();n&&(function(){console.log("if")})(),function(){for(var key in{a:1})n++;return console.log}.call(0)("call"),function(){for(var key in{a:1})n++;return function(){console.log("optional")}}()?.(),console.log(n);
```

## prints {"mode":"copy"}: code

```
var n = 0;
(function () {
	for (var key in { a: 1 }) n++;
	return function (k) {
		console.log("called", k, n);
	};
})()(5);
(function () {
	for (var key in { a: 1 }) n++;
	return {
		get x() {
			console.log("getter");
			return 1;
		}
	};
})().x;
(function () {
	for (var key in { a: 1 }) n++;
	return [
		function () {
			console.log("element");
		}
	];
})()[0]();
(function () {
	for (var key in { a: 1 }) n++;
	return {
		m: function () {
			console.log("method", this.v);
		},
		v: 7
	};
})().m();
if (n)
	(function () {
		return function () {
			console.log("if");
		};
		function unused() {}
	})()();
(function () {
	for (var key in { a: 1 }) n++;
	return console.log;
}).call(0)("call");
(function () {
	for (var key in { a: 1 }) n++;
	return function () {
		console.log("optional");
	};
})()?.();
console.log(n);

```
