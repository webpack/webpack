## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] function[14,22] ([23,24] )[24,25] {[26,27] return[30,36] string[37,43|38,42]="PASS" ;[43,44] }[46,47] .[47,48] name[48,52] ([52,53] )[53,54] )[55,56] ;[56,57] name[58,65] .[65,66] name[66,69] ([69,70] function[72,80] ([81,82] name[82,83] ,[83,84] name[85,86] )[86,87] {[88,89] return[92,98] name[99,100] +/-[101,102] name[103,104] +/-[105,106] name[107,116] .[116,117] name[117,123] ;[123,124] }[126,127] .[127,128] name[128,132] ([132,133] num[133,134] ,[134,135] num[136,137] ,[137,138] num[139,140] )[140,141] )[142,143] ;[143,144] name[145,152] .[152,153] name[153,156] ([156,157] function[159,167] ([168,169] )[169,170] {[171,172] return[175,181] typeof[182,188] this[189,193] ;[193,194] }[196,197] .[197,198] name[198,202] ([202,203] num[203,204] )[204,205] )[206,207] ;[207,208] name[209,216] .[216,217] name[217,220] ([220,221] function[223,231] ([232,233] )[233,234] {[235,236] return[239,245] name[246,250] ([250,251] string[251,264|252,263]="typeof this" )[264,265] ;[265,266] }[268,269] .[269,270] name[270,274] ([274,275] num[275,276] )[276,277] )[278,279] ;[279,280] name[281,288] .[288,289] name[289,292] ([292,293] function[295,303] ([304,305] )[305,306] {[307,308] return[311,317] ([318,319] ([319,320] )[320,321] =>[322,324] typeof[325,331] this[332,336] )[336,337] ([337,338] )[338,339] ;[339,340] }[342,343] .[343,344] name[344,348] ([348,349] num[349,350] )[350,351] )[352,353] ;[353,354] name[355,362] .[362,363] name[363,366] ([366,367] function[369,377] ([378,379] name[379,380] =[381,382] typeof[383,389] this[390,394] )[394,395] {[396,397] return[400,406] name[407,408] ;[408,409] }[411,412] .[412,413] name[413,417] ([417,418] num[418,419] )[419,420] )[421,422] ;[422,423] name[424,431] .[431,432] name[432,435] ([435,436] function[438,446] ([447,448] )[448,449] {[450,451] return[454,460] function[461,469] ([470,471] )[471,472] {[473,474] return[478,484] typeof[485,491] this[492,496] ;[496,497] }[500,501] ([501,502] )[502,503] ;[503,504] }[506,507] .[507,508] name[508,512] ([512,513] num[513,514] )[514,515] )[516,517] ;[517,518] var[519,522] name[523,524] =[525,526] num[527,528] ;[528,529] name[530,537] .[537,538] name[538,541] ([541,542] function[544,552] ([553,554] )[554,555] {[556,557] return[560,566] name[567,568] ++/--[568,570] ;[570,571] }[573,574] .[574,575] name[575,579] ([579,580] null[580,584] )[584,585] ,[585,586] name[588,589] )[590,591] ;[591,592] name[593,600] .[600,601] name[601,604] ([604,605] function[607,615] ([616,617] )[617,618] {[619,620] return[623,629] name[630,639] .[639,640] name[640,646] ;[646,647] }[649,650] .[650,651] name[651,655] ([655,656] name[656,663] ,[663,664] num[665,666] )[666,667] )[668,669] ;[669,670] name[671,678] .[678,679] name[679,682] ([682,683] function[685,693] ([694,695] )[695,696] {[697,698] return[701,707] name[708,717] .[717,718] name[718,724] ;[724,725] }[727,728] .[728,729] name[729,733] ([733,734] ...[734,737] [[737,738] num[738,739] ,[739,740] num[741,742] ][742,743] )[743,744] )[745,746] ;[746,747] ([748,749] function[749,757] ([758,759] name[759,760] ,[760,761] name[762,763] )[763,764] {[765,766] for[768,771] ([772,773] var[773,776] name[777,780] in[781,783] {[784,785] name[786,787] :[787,788] num[789,790] }[791,792] )[792,793] name[794,801] .[801,802] name[802,805] ([805,806] name[806,809] ,[809,810] name[811,812] ,[812,813] name[814,815] )[815,816] ;[816,817] }[818,819] )[819,820] .[820,821] name[821,825] ([825,826] num[826,827] ,[827,828] num[829,830] ,[830,831] num[832,833] )[833,834] ;[834,835] end=836
```

## parses: tree

```
Program[0,836] sourceType="module"
  body[0]: ExpressionStatement[0,57]
    expression: CallExpression[0,56]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: CallExpression[14,54]
        callee: MemberExpression[14,52]
          object: FunctionExpression[14,47]
            body: BlockStatement[26,47]
              body: ReturnStatement[30,44]
                argument: Literal[37,43] value="PASS" raw="\"PASS\""
          property: Identifier[48,52] name="call"
  body[1]: ExpressionStatement[58,144]
    expression: CallExpression[58,143]
      callee: MemberExpression[58,69]
        object: Identifier[58,65] name="console"
        property: Identifier[66,69] name="log"
      arguments: CallExpression[72,141]
        callee: MemberExpression[72,132]
          object: FunctionExpression[72,127]
            params[0]: Identifier[82,83] name="a"
            params[1]: Identifier[85,86] name="b"
            body: BlockStatement[88,127]
              body: ReturnStatement[92,124]
                argument: BinaryExpression[99,123] operator="+"
                  left: BinaryExpression[99,104] operator="+"
                    left: Identifier[99,100] name="a"
                    right: Identifier[103,104] name="b"
                  right: MemberExpression[107,123]
                    object: Identifier[107,116] name="arguments"
                    property: Identifier[117,123] name="length"
          property: Identifier[128,132] name="call"
        arguments[0]: Literal[133,134] value=0 raw="0"
        arguments[1]: Literal[136,137] value=1 raw="1"
        arguments[2]: Literal[139,140] value=2 raw="2"
  body[2]: ExpressionStatement[145,208]
    expression: CallExpression[145,207]
      callee: MemberExpression[145,156]
        object: Identifier[145,152] name="console"
        property: Identifier[153,156] name="log"
      arguments: CallExpression[159,205]
        callee: MemberExpression[159,202]
          object: FunctionExpression[159,197]
            body: BlockStatement[171,197]
              body: ReturnStatement[175,194]
                argument: UnaryExpression[182,193] prefix operator="typeof"
                  argument: ThisExpression[189,193]
          property: Identifier[198,202] name="call"
        arguments: Literal[203,204] value=1 raw="1"
  body[3]: ExpressionStatement[209,280]
    expression: CallExpression[209,279]
      callee: MemberExpression[209,220]
        object: Identifier[209,216] name="console"
        property: Identifier[217,220] name="log"
      arguments: CallExpression[223,277]
        callee: MemberExpression[223,274]
          object: FunctionExpression[223,269]
            body: BlockStatement[235,269]
              body: ReturnStatement[239,266]
                argument: CallExpression[246,265]
                  callee: Identifier[246,250] name="eval"
                  arguments: Literal[251,264] value="typeof this" raw="\"typeof this\""
          property: Identifier[270,274] name="call"
        arguments: Literal[275,276] value=1 raw="1"
  body[4]: ExpressionStatement[281,354]
    expression: CallExpression[281,353]
      callee: MemberExpression[281,292]
        object: Identifier[281,288] name="console"
        property: Identifier[289,292] name="log"
      arguments: CallExpression[295,351]
        callee: MemberExpression[295,348]
          object: FunctionExpression[295,343]
            body: BlockStatement[307,343]
              body: ReturnStatement[311,340]
                argument: CallExpression[318,339]
                  callee: ArrowFunctionExpression[319,336] expression
                    body: UnaryExpression[325,336] prefix operator="typeof"
                      argument: ThisExpression[332,336]
          property: Identifier[344,348] name="call"
        arguments: Literal[349,350] value=1 raw="1"
  body[5]: ExpressionStatement[355,423]
    expression: CallExpression[355,422]
      callee: MemberExpression[355,366]
        object: Identifier[355,362] name="console"
        property: Identifier[363,366] name="log"
      arguments: CallExpression[369,420]
        callee: MemberExpression[369,417]
          object: FunctionExpression[369,412]
            params: AssignmentPattern[379,394]
              left: Identifier[379,380] name="x"
              right: UnaryExpression[383,394] prefix operator="typeof"
                argument: ThisExpression[390,394]
            body: BlockStatement[396,412]
              body: ReturnStatement[400,409]
                argument: Identifier[407,408] name="x"
          property: Identifier[413,417] name="call"
        arguments: Literal[418,419] value=1 raw="1"
  body[6]: ExpressionStatement[424,518]
    expression: CallExpression[424,517]
      callee: MemberExpression[424,435]
        object: Identifier[424,431] name="console"
        property: Identifier[432,435] name="log"
      arguments: CallExpression[438,515]
        callee: MemberExpression[438,512]
          object: FunctionExpression[438,507]
            body: BlockStatement[450,507]
              body: ReturnStatement[454,504]
                argument: CallExpression[461,503]
                  callee: FunctionExpression[461,501]
                    body: BlockStatement[473,501]
                      body: ReturnStatement[478,497]
                        argument: UnaryExpression[485,496] prefix operator="typeof"
                          argument: ThisExpression[492,496]
          property: Identifier[508,512] name="call"
        arguments: Literal[513,514] value=1 raw="1"
  body[7]: VariableDeclaration[519,529] kind="var"
    declarations: VariableDeclarator[523,528]
      id: Identifier[523,524] name="n"
      init: Literal[527,528] value=0 raw="0"
  body[8]: ExpressionStatement[530,592]
    expression: CallExpression[530,591]
      callee: MemberExpression[530,541]
        object: Identifier[530,537] name="console"
        property: Identifier[538,541] name="log"
      arguments[0]: CallExpression[544,585]
        callee: MemberExpression[544,579]
          object: FunctionExpression[544,574]
            body: BlockStatement[556,574]
              body: ReturnStatement[560,571]
                argument: UpdateExpression[567,570] operator="++"
                  argument: Identifier[567,568] name="n"
          property: Identifier[575,579] name="call"
        arguments: Literal[580,584] raw="null"
      arguments[1]: Identifier[588,589] name="n"
  body[9]: ExpressionStatement[593,670]
    expression: CallExpression[593,669]
      callee: MemberExpression[593,604]
        object: Identifier[593,600] name="console"
        property: Identifier[601,604] name="log"
      arguments: CallExpression[607,667]
        callee: MemberExpression[607,655]
          object: FunctionExpression[607,650]
            body: BlockStatement[619,650]
              body: ReturnStatement[623,647]
                argument: MemberExpression[630,646]
                  object: Identifier[630,639] name="arguments"
                  property: Identifier[640,646] name="length"
          property: Identifier[651,655] name="call"
        arguments[0]: Identifier[656,663] name="console"
        arguments[1]: Literal[665,666] value=1 raw="1"
  body[10]: ExpressionStatement[671,747]
    expression: CallExpression[671,746]
      callee: MemberExpression[671,682]
        object: Identifier[671,678] name="console"
        property: Identifier[679,682] name="log"
      arguments: CallExpression[685,744]
        callee: MemberExpression[685,733]
          object: FunctionExpression[685,728]
            body: BlockStatement[697,728]
              body: ReturnStatement[701,725]
                argument: MemberExpression[708,724]
                  object: Identifier[708,717] name="arguments"
                  property: Identifier[718,724] name="length"
          property: Identifier[729,733] name="call"
        arguments: SpreadElement[734,743]
          argument: ArrayExpression[737,743]
            elements[0]: Literal[738,739] value=1 raw="1"
            elements[1]: Literal[741,742] value=2 raw="2"
  body[11]: ExpressionStatement[748,835]
    expression: CallExpression[748,834]
      callee: MemberExpression[748,825]
        object: FunctionExpression[749,819]
          params[0]: Identifier[759,760] name="a"
          params[1]: Identifier[762,763] name="b"
          body: BlockStatement[765,819]
            body: ForInStatement[768,817]
              left: VariableDeclaration[773,780] kind="var"
                declarations: VariableDeclarator[777,780]
                  id: Identifier[777,780] name="key"
              right: ObjectExpression[784,792]
                properties: Property[786,790] kind="init"
                  key: Identifier[786,787] name="a"
                  value: Literal[789,790] value=1 raw="1"
              body: ExpressionStatement[794,817]
                expression: CallExpression[794,816]
                  callee: MemberExpression[794,805]
                    object: Identifier[794,801] name="console"
                    property: Identifier[802,805] name="log"
                  arguments[0]: Identifier[806,809] name="key"
                  arguments[1]: Identifier[811,812] name="a"
                  arguments[2]: Identifier[814,815] name="b"
        property: Identifier[821,825] name="call"
      arguments[0]: Literal[826,827] value=0 raw="0"
      arguments[1]: Literal[829,830] value=1 raw="1"
      arguments[2]: Literal[832,833] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
console.log(
  function () {
    return "PASS";
  }.call()
);
console.log(
  function (a, b) {
    return a + b + arguments.length;
  }.call(0, 1, 2)
);
console.log(
  function () {
    return typeof this;
  }.call(1)
);
console.log(
  function () {
    return eval("typeof this");
  }.call(1)
);
console.log(
  function () {
    return (() => typeof this)();
  }.call(1)
);
console.log(
  function (x = typeof this) {
    return x;
  }.call(1)
);
console.log(
  function () {
    return function () {
      return typeof this;
    }();
  }.call(1)
);
var n = 0;
console.log(
  function () {
    return n++;
  }.call(null),
  n
);
console.log(
  function () {
    return arguments.length;
  }.call(console, 1)
);
console.log(
  function () {
    return arguments.length;
  }.call(...[1, 2])
);
(
  function (a, b) {
    for (var key in { a: 1 }) console.log(key, a, b);
  }
).call(0, 1, 2);
```

## prints {"mode":"minify"}: code

```
console.log(function(){return"PASS"}.call());console.log(function(a,b){return a+b+arguments.length}.call(0,1,2));console.log(function(){return typeof this}.call(1));console.log(function(){return eval("typeof this")}.call(1));console.log(function(){return(()=>typeof this)()}.call(1));console.log(function(x=typeof this){return x}.call(1));console.log(function(){return function(){return typeof this}()}.call(1));var n=0;console.log(function(){return n++}.call(null),n);console.log(function(){return arguments.length}.call(console,1));console.log(function(){return arguments.length}.call(...[1,2]));(function(a,b){for(var key in{a:1})console.log(key,a,b)}).call(0,1,2);
```

## prints {"mode":"minify","compress":{"toplevel":true,"unsafe":true},"mangle":false}: code

```
console.log("PASS"),console.log(function(a,b){return a+b+arguments.length}(1,2)),console.log(function(){return typeof this}.call(1)),console.log(function(){return eval("typeof this")}.call(1)),console.log(function(){return typeof this}.call(1)),console.log(function(x=typeof this){return x}.call(1)),console.log(function(){return typeof this}());var n=0;console.log(n++,n),console.log(function(){return arguments.length}.call(console,1)),console.log(function(){return arguments.length}.call(1,2)),function(){for(var key in{a:1})console.log(key,1,2)}();
```

## prints {"mode":"minify","compress":{"unsafe":true},"mangle":false}: code

```
console.log("PASS"),console.log(function(a,b){return a+b+arguments.length}(1,2)),console.log(function(){return typeof this}.call(1)),console.log(function(){return eval("typeof this")}.call(1)),console.log(function(){return typeof this}.call(1)),console.log(function(x=typeof this){return x}.call(1)),console.log(function(){return typeof this}());var n=0;console.log(n++,n),console.log(function(){return arguments.length}.call(console,1)),console.log(function(){return arguments.length}.call(1,2)),function(){for(var key in{a:1})console.log(key,1,2)}();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log(function(){return"PASS"}.call()),console.log(function(a,b){return a+b+arguments.length}.call(0,1,2)),console.log(function(){return typeof this}.call(1)),console.log(function(){return eval("typeof this")}.call(1)),console.log(function(){return typeof this}.call(1)),console.log(function(x=typeof this){return x}.call(1)),console.log(function(){return function(){return typeof this}()}.call(1));var n=0;console.log(function(){return n++}.call(null),n),console.log(function(){return arguments.length}.call(console,1)),console.log(function(){return arguments.length}.call(1,2)),function(a,b){for(var key in{a:1})console.log(key,a,b)}.call(0,1,2);
```

## prints {"mode":"copy"}: code

```
console.log(
	function () {
		return "PASS";
	}.call()
);
console.log(
	function (a, b) {
		return a + b + arguments.length;
	}.call(0, 1, 2)
);
console.log(
	function () {
		return typeof this;
	}.call(1)
);
console.log(
	function () {
		return eval("typeof this");
	}.call(1)
);
console.log(
	function () {
		return (() => typeof this)();
	}.call(1)
);
console.log(
	function (x = typeof this) {
		return x;
	}.call(1)
);
console.log(
	function () {
		return function () {
			return typeof this;
		}();
	}.call(1)
);
var n = 0;
console.log(
	function () {
		return n++;
	}.call(null),
	n
);
console.log(
	function () {
		return arguments.length;
	}.call(console, 1)
);
console.log(
	function () {
		return arguments.length;
	}.call(...[1, 2])
);
(function (a, b) {
	for (var key in { a: 1 }) console.log(key, a, b);
}).call(0, 1, 2);

```
