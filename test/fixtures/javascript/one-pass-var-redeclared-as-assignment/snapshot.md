## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] string[8,14|9,13]="FAIL" ;[14,15] try[16,19] {[20,21] throw[23,28] num[29,30] ;[30,31] }[32,33] catch[34,39] ([40,41] name[41,42] )[42,43] {[44,45] var[47,50] name[51,52] =[53,54] string[55,61|56,60]="PASS" ;[61,62] }[63,64] name[65,72] .[72,73] name[73,76] ([76,77] name[77,78] )[78,79] ;[79,80] function[82,90] name[91,96] ([96,97] name[97,101] )[101,102] {[103,104] var[106,109] name[110,115] =[116,117] num[118,119] ;[119,120] for[122,125] ([126,127] var[127,130] name[131,132] =[133,134] num[135,136] ;[136,137] name[138,139] </>/<=/>=[140,141] name[142,146] .[146,147] name[147,153] ;[153,154] name[155,156] ++/--[156,158] )[158,159] name[160,165] _=[166,168] name[169,173] [[173,174] name[174,175] ][175,176] ;[176,177] for[179,182] ([183,184] var[184,187] name[188,189] =[190,191] num[192,193] ;[193,194] name[195,196] </>/<=/>=[197,198] name[199,203] .[203,204] name[204,210] ;[210,211] name[212,213] ++/--[213,215] )[215,216] name[217,222] _=[223,225] name[226,230] [[230,231] name[231,232] ][232,233] ;[233,234] for[236,239] ([240,241] var[241,244] name[245,248] in[249,251] {[252,253] name[254,255] :[255,256] num[257,258] }[259,260] )[260,261] name[262,267] _=[268,270] name[271,274] ;[274,275] for[277,280] ([281,282] var[282,285] name[286,289] in[290,292] {[293,294] name[295,296] :[296,297] num[298,299] }[300,301] )[301,302] name[303,308] _=[309,311] name[312,315] ;[315,316] return[318,324] name[325,330] +/-[331,332] name[333,334] ;[334,335] }[336,337] name[338,345] .[345,346] name[346,349] ([349,350] name[350,355] ([355,356] [[356,357] num[357,358] ,[358,359] num[360,361] ,[361,362] num[363,364] ][364,365] )[365,366] )[366,367] ;[367,368] function[370,378] name[379,387] ([387,388] name[388,392] )[392,393] {[394,395] var[397,400] name[401,406] =[407,408] name[409,413] ?[414,415] num[416,417] :[418,419] num[420,421] ;[421,422] if[424,426] ([427,428] name[428,432] )[432,433] {[434,435] var[438,441] name[442,447] =[448,449] name[450,455] +/-[456,457] num[458,460] ;[460,461] }[463,464] return[466,472] name[473,478] ;[478,479] }[480,481] name[482,489] .[489,490] name[490,493] ([493,494] name[494,502] ([502,503] true[503,507] )[507,508] ,[508,509] name[510,518] ([518,519] false[519,524] )[524,525] )[525,526] ;[526,527] function[529,537] name[538,544] ([544,545] )[545,546] {[547,548] var[550,553] name[554,555] =[556,557] num[558,559] ;[559,560] try[562,565] {[566,567] throw[570,575] num[576,577] ;[577,578] }[580,581] catch[582,587] ([588,589] name[589,590] )[590,591] {[592,593] var[596,599] name[600,601] =[602,603] num[604,605] ;[605,606] name[609,616] .[616,617] name[617,620] ([620,621] name[621,622] )[622,623] ;[623,624] }[626,627] return[629,635] name[636,637] ;[637,638] }[639,640] name[641,648] .[648,649] name[649,652] ([652,653] name[653,659] ([659,660] )[660,661] )[661,662] ;[662,663] function[665,673] name[674,679] ([679,680] )[680,681] {[682,683] var[685,688] name[689,690] =[691,692] function[693,701] ([702,703] )[703,704] {[705,706] }[706,707] ;[707,708] if[710,712] ([713,714] name[714,715] )[715,716] {[717,718] var[721,724] name[725,726] =[727,728] function[729,737] ([738,739] )[739,740] {[741,742] }[742,743] ;[743,744] }[746,747] return[749,755] typeof[756,762] name[763,764] ;[764,765] }[766,767] name[768,775] .[775,776] name[776,779] ([779,780] name[780,785] ([785,786] )[786,787] )[787,788] ;[788,789] function[791,799] name[800,806] ([806,807] )[807,808] {[809,810] if[812,814] ([815,816] name[816,820] )[820,821] {[822,823] var[826,829] name[830,831] =[832,833] num[834,835] ;[835,836] }[838,839] var[841,844] name[845,846] =[847,848] name[849,850] +/-[851,852] num[853,854] ;[854,855] return[857,863] name[864,865] ;[865,866] }[867,868] name[869,876] .[876,877] name[877,880] ([880,881] name[881,887] ([887,888] )[888,889] )[889,890] ;[890,891] end=892
```

## parses: tree

```
Program[0,892] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="var"
    declarations: VariableDeclarator[4,14]
      id: Identifier[4,5] name="a"
      init: Literal[8,14] value="FAIL" raw="\"FAIL\""
  body[1]: TryStatement[16,64]
    block: BlockStatement[20,33]
      body: ThrowStatement[23,31]
        argument: Literal[29,30] value=1 raw="1"
    handler: CatchClause[34,64]
      param: Identifier[41,42] name="r"
      body: BlockStatement[44,64]
        body: VariableDeclaration[47,62] kind="var"
          declarations: VariableDeclarator[51,61]
            id: Identifier[51,52] name="a"
            init: Literal[55,61] value="PASS" raw="\"PASS\""
  body[2]: ExpressionStatement[65,80]
    expression: CallExpression[65,79]
      callee: MemberExpression[65,76]
        object: Identifier[65,72] name="console"
        property: Identifier[73,76] name="log"
      arguments: Identifier[77,78] name="a"
  body[3]: FunctionDeclaration[82,337]
    id: Identifier[91,96] name="loops"
    params: Identifier[97,101] name="list"
    body: BlockStatement[103,337]
      body[0]: VariableDeclaration[106,120] kind="var"
        declarations: VariableDeclarator[110,119]
          id: Identifier[110,115] name="total"
          init: Literal[118,119] value=0 raw="0"
      body[1]: ForStatement[122,177]
        init: VariableDeclaration[127,136] kind="var"
          declarations: VariableDeclarator[131,136]
            id: Identifier[131,132] name="i"
            init: Literal[135,136] value=0 raw="0"
        test: BinaryExpression[138,153] operator="<"
          left: Identifier[138,139] name="i"
          right: MemberExpression[142,153]
            object: Identifier[142,146] name="list"
            property: Identifier[147,153] name="length"
        update: UpdateExpression[155,158] operator="++"
          argument: Identifier[155,156] name="i"
        body: ExpressionStatement[160,177]
          expression: AssignmentExpression[160,176] operator="+="
            left: Identifier[160,165] name="total"
            right: MemberExpression[169,176] computed
              object: Identifier[169,173] name="list"
              property: Identifier[174,175] name="i"
      body[2]: ForStatement[179,234]
        init: VariableDeclaration[184,193] kind="var"
          declarations: VariableDeclarator[188,193]
            id: Identifier[188,189] name="i"
            init: Literal[192,193] value=0 raw="0"
        test: BinaryExpression[195,210] operator="<"
          left: Identifier[195,196] name="i"
          right: MemberExpression[199,210]
            object: Identifier[199,203] name="list"
            property: Identifier[204,210] name="length"
        update: UpdateExpression[212,215] operator="++"
          argument: Identifier[212,213] name="i"
        body: ExpressionStatement[217,234]
          expression: AssignmentExpression[217,233] operator="*="
            left: Identifier[217,222] name="total"
            right: MemberExpression[226,233] computed
              object: Identifier[226,230] name="list"
              property: Identifier[231,232] name="i"
      body[3]: ForInStatement[236,275]
        left: VariableDeclaration[241,248] kind="var"
          declarations: VariableDeclarator[245,248]
            id: Identifier[245,248] name="key"
        right: ObjectExpression[252,260]
          properties: Property[254,258] kind="init"
            key: Identifier[254,255] name="x"
            value: Literal[257,258] value=1 raw="1"
        body: ExpressionStatement[262,275]
          expression: AssignmentExpression[262,274] operator="+="
            left: Identifier[262,267] name="total"
            right: Identifier[271,274] name="key"
      body[4]: ForInStatement[277,316]
        left: VariableDeclaration[282,289] kind="var"
          declarations: VariableDeclarator[286,289]
            id: Identifier[286,289] name="key"
        right: ObjectExpression[293,301]
          properties: Property[295,299] kind="init"
            key: Identifier[295,296] name="y"
            value: Literal[298,299] value=2 raw="2"
        body: ExpressionStatement[303,316]
          expression: AssignmentExpression[303,315] operator="+="
            left: Identifier[303,308] name="total"
            right: Identifier[312,315] name="key"
      body[5]: ReturnStatement[318,335]
        argument: BinaryExpression[325,334] operator="+"
          left: Identifier[325,330] name="total"
          right: Identifier[333,334] name="i"
  body[4]: ExpressionStatement[338,368]
    expression: CallExpression[338,367]
      callee: MemberExpression[338,349]
        object: Identifier[338,345] name="console"
        property: Identifier[346,349] name="log"
      arguments: CallExpression[350,366]
        callee: Identifier[350,355] name="loops"
        arguments: ArrayExpression[356,365]
          elements[0]: Literal[357,358] value=1 raw="1"
          elements[1]: Literal[360,361] value=2 raw="2"
          elements[2]: Literal[363,364] value=3 raw="3"
  body[5]: FunctionDeclaration[370,481]
    id: Identifier[379,387] name="branches"
    params: Identifier[388,392] name="flag"
    body: BlockStatement[394,481]
      body[0]: VariableDeclaration[397,422] kind="var"
        declarations: VariableDeclarator[401,421]
          id: Identifier[401,406] name="value"
          init: ConditionalExpression[409,421]
            test: Identifier[409,413] name="flag"
            consequent: Literal[416,417] value=1 raw="1"
            alternate: Literal[420,421] value=2 raw="2"
      body[1]: IfStatement[424,464]
        test: Identifier[428,432] name="flag"
        consequent: BlockStatement[434,464]
          body: VariableDeclaration[438,461] kind="var"
            declarations: VariableDeclarator[442,460]
              id: Identifier[442,447] name="value"
              init: BinaryExpression[450,460] operator="+"
                left: Identifier[450,455] name="value"
                right: Literal[458,460] value=10 raw="10"
      body[2]: ReturnStatement[466,479]
        argument: Identifier[473,478] name="value"
  body[6]: ExpressionStatement[482,527]
    expression: CallExpression[482,526]
      callee: MemberExpression[482,493]
        object: Identifier[482,489] name="console"
        property: Identifier[490,493] name="log"
      arguments[0]: CallExpression[494,508]
        callee: Identifier[494,502] name="branches"
        arguments: Literal[503,507] value=true raw="true"
      arguments[1]: CallExpression[510,525]
        callee: Identifier[510,518] name="branches"
        arguments: Literal[519,524] value=false raw="false"
  body[7]: FunctionDeclaration[529,640]
    id: Identifier[538,544] name="caught"
    body: BlockStatement[547,640]
      body[0]: VariableDeclaration[550,560] kind="var"
        declarations: VariableDeclarator[554,559]
          id: Identifier[554,555] name="e"
          init: Literal[558,559] value=1 raw="1"
      body[1]: TryStatement[562,627]
        block: BlockStatement[566,581]
          body: ThrowStatement[570,578]
            argument: Literal[576,577] value=2 raw="2"
        handler: CatchClause[582,627]
          param: Identifier[589,590] name="e"
          body: BlockStatement[592,627]
            body[0]: VariableDeclaration[596,606] kind="var"
              declarations: VariableDeclarator[600,605]
                id: Identifier[600,601] name="e"
                init: Literal[604,605] value=3 raw="3"
            body[1]: ExpressionStatement[609,624]
              expression: CallExpression[609,623]
                callee: MemberExpression[609,620]
                  object: Identifier[609,616] name="console"
                  property: Identifier[617,620] name="log"
                arguments: Identifier[621,622] name="e"
      body[2]: ReturnStatement[629,638]
        argument: Identifier[636,637] name="e"
  body[8]: ExpressionStatement[641,663]
    expression: CallExpression[641,662]
      callee: MemberExpression[641,652]
        object: Identifier[641,648] name="console"
        property: Identifier[649,652] name="log"
      arguments: CallExpression[653,661]
        callee: Identifier[653,659] name="caught"
  body[9]: FunctionDeclaration[665,767]
    id: Identifier[674,679] name="named"
    body: BlockStatement[682,767]
      body[0]: VariableDeclaration[685,708] kind="var"
        declarations: VariableDeclarator[689,707]
          id: Identifier[689,690] name="f"
          init: FunctionExpression[693,707]
            body: BlockStatement[705,707]
      body[1]: IfStatement[710,747]
        test: Identifier[714,715] name="f"
        consequent: BlockStatement[717,747]
          body: VariableDeclaration[721,744] kind="var"
            declarations: VariableDeclarator[725,743]
              id: Identifier[725,726] name="f"
              init: FunctionExpression[729,743]
                body: BlockStatement[741,743]
      body[2]: ReturnStatement[749,765]
        argument: UnaryExpression[756,764] prefix operator="typeof"
          argument: Identifier[763,764] name="f"
  body[10]: ExpressionStatement[768,789]
    expression: CallExpression[768,788]
      callee: MemberExpression[768,779]
        object: Identifier[768,775] name="console"
        property: Identifier[776,779] name="log"
      arguments: CallExpression[780,787]
        callee: Identifier[780,785] name="named"
  body[11]: FunctionDeclaration[791,868]
    id: Identifier[800,806] name="nested"
    body: BlockStatement[809,868]
      body[0]: IfStatement[812,839]
        test: Identifier[816,820] name="Math"
        consequent: BlockStatement[822,839]
          body: VariableDeclaration[826,836] kind="var"
            declarations: VariableDeclarator[830,835]
              id: Identifier[830,831] name="n"
              init: Literal[834,835] value=1 raw="1"
      body[1]: VariableDeclaration[841,855] kind="var"
        declarations: VariableDeclarator[845,854]
          id: Identifier[845,846] name="n"
          init: BinaryExpression[849,854] operator="+"
            left: Identifier[849,850] name="n"
            right: Literal[853,854] value=1 raw="1"
      body[2]: ReturnStatement[857,866]
        argument: Identifier[864,865] name="n"
  body[12]: ExpressionStatement[869,891]
    expression: CallExpression[869,890]
      callee: MemberExpression[869,880]
        object: Identifier[869,876] name="console"
        property: Identifier[877,880] name="log"
      arguments: CallExpression[881,889]
        callee: Identifier[881,887] name="nested"
```

## prints {"mode":"beautify"}: code

```
var a = "FAIL";
try {
  throw 1;
} catch (r) {
  var a = "PASS";
}
console.log(a);

function loops(list) {
  var total = 0;
  for (var i = 0; i < list.length; i++) total += list[i];
  for (var i = 0; i < list.length; i++) total *= list[i];
  for (var key in { x: 1 }) total += key;
  for (var key in { y: 2 }) total += key;
  return total + i;
}
console.log(loops([1, 2, 3]));

function branches(flag) {
  var value = flag ? 1 : 2;
  if (flag) {
    var value = value + 10;
  }
  return value;
}
console.log(branches(true), branches(false));

function caught() {
  var e = 1;
  try {
    throw 2;
  } catch (e) {
    var e = 3;
    console.log(e);
  }
  return e;
}
console.log(caught());

function named() {
  var f = function () {};
  if (f) {
    var f = function () {};
  }
  return typeof f;
}
console.log(named());

function nested() {
  if (Math) {
    var n = 1;
  }
  var n = n + 1;
  return n;
}
console.log(nested());
```

## prints {"mode":"minify"}: code

```
var a="FAIL";try{throw 1}catch(r){var a="PASS"}console.log(a);function loops(list){var total=0;for(var i=0;i<list.length;i++)total+=list[i];for(var i=0;i<list.length;i++)total*=list[i];for(var key in{x:1})total+=key;for(var key in{y:2})total+=key;return total+i}console.log(loops([1,2,3]));function branches(flag){var value=flag?1:2;if(flag){var value=value+10}return value}console.log(branches(true),branches(false));function caught(){var e=1;try{throw 2}catch(e){var e=3;console.log(e)}return e}console.log(caught());function named(){var f=function(){};if(f){var f=function(){}}return typeof f}console.log(named());function nested(){if(Math){var n=1}var n=n+1;return n}console.log(nested());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var a="FAIL";try{throw 1}catch(r){a="PASS"}console.log(a),console.log(function(list){for(var total=0,i=0;i<list.length;i++)total+=list[i];for(var i=0;i<list.length;i++)total*=list[i];for(var key in{x:1})total+=key;for(var key in{y:2})total+=key;return total+i}([1,2,3]));function branches(flag){var value=flag?1:2;if(flag)value=value+10;return value}console.log(branches(!0),branches(!1)),console.log(function(){try{throw 2}catch(e){var e=3;console.log(e)}return 1}()),console.log(function(){var f=function(){};if(f)f=function(){};return typeof f}()),console.log(function(){if(Math)n=1;var n=n+1;return n}());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var a="FAIL";try{throw 1}catch(r){a="PASS"}console.log(a);function loops(list){for(var total=0,i=0;i<list.length;i++)total+=list[i];for(var i=0;i<list.length;i++)total*=list[i];for(var key in{x:1})total+=key;for(var key in{y:2})total+=key;return total+i}console.log(loops([1,2,3]));function branches(flag){var value=flag?1:2;if(flag)value=value+10;return value}console.log(branches(!0),branches(!1));function caught(){try{throw 2}catch(e){var e=3;console.log(e)}return 1}console.log(caught());function named(){var f=function(){};if(f)f=function(){};return typeof f}console.log(named());function nested(){if(Math)n=1;var n=n+1;return n}console.log(nested());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var a="FAIL";try{throw 1}catch(o){a="PASS"}console.log(a);function loops(o){for(var t=0,a=0;a<o.length;a++)t+=o[a];for(var a=0;a<o.length;a++)t*=o[a];for(var n in{x:1})t+=n;for(var n in{y:2})t+=n;return t+a}console.log(loops([1,2,3]));function branches(o){var t=o?1:2;if(o)t=t+10;return t}console.log(branches(!0),branches(!1));function caught(){try{throw 2}catch(o){var o=3;console.log(o)}return 1}console.log(caught());function named(){var o=function(){};if(o)o=function(){};return typeof o}console.log(named());function nested(){if(Math)o=1;var o=o+1;return o}console.log(nested());
```

## prints {"mode":"copy"}: code

```
var a = "FAIL";
try {
	throw 1;
} catch (r) {
	var a = "PASS";
}
console.log(a);

function loops(list) {
	var total = 0;
	for (var i = 0; i < list.length; i++) total += list[i];
	for (var i = 0; i < list.length; i++) total *= list[i];
	for (var key in { x: 1 }) total += key;
	for (var key in { y: 2 }) total += key;
	return total + i;
}
console.log(loops([1, 2, 3]));

function branches(flag) {
	var value = flag ? 1 : 2;
	if (flag) {
		var value = value + 10;
	}
	return value;
}
console.log(branches(true), branches(false));

function caught() {
	var e = 1;
	try {
		throw 2;
	} catch (e) {
		var e = 3;
		console.log(e);
	}
	return e;
}
console.log(caught());

function named() {
	var f = function () {};
	if (f) {
		var f = function () {};
	}
	return typeof f;
}
console.log(named());

function nested() {
	if (Math) {
		var n = 1;
	}
	var n = n + 1;
	return n;
}
console.log(nested());

```
