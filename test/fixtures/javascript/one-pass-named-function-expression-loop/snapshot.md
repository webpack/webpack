## tokenizes: tokens

```
function[0,8] name[9,17] ([17,18] )[18,19] {[20,21] const[23,28] name[29,30] =[31,32] function[33,41] name[42,46] ([46,47] )[47,48] {[49,50] return[53,59] name[60,64] ;[64,65] }[67,68] ;[68,69] const[71,76] name[77,84] =[85,86] [[87,88] ][88,89] ;[89,90] for[92,95] ([96,97] name[97,100] name[101,102] =[103,104] num[105,106] ;[106,107] name[108,109] </>/<=/>=[110,111] num[112,113] ;[113,114] name[115,116] ++/--[116,118] )[118,119] name[120,127] .[127,128] name[128,132] ([132,133] name[133,134] ([134,135] )[135,136] )[136,137] ;[137,138] return[140,146] name[147,154] [[154,155] num[155,156] ][156,157] ==/!=/===/!==[158,161] name[162,169] [[169,170] num[170,171] ][171,172] ;[172,173] }[174,175] name[176,183] .[183,184] name[184,187] ([187,188] name[188,196] ([196,197] )[197,198] )[198,199] ;[199,200] function[201,209] name[210,218] ([218,219] )[219,220] {[221,222] name[224,227] name[228,229] =[230,231] function[232,240] name[241,245] ([245,246] )[246,247] {[248,249] return[252,258] name[259,263] ;[263,264] }[266,267] ;[267,268] const[270,275] name[276,283] =[284,285] [[286,287] ][287,288] ;[288,289] name[291,294] name[295,296] =[297,298] num[299,300] ;[300,301] while[303,308] ([309,310] name[310,311] ++/--[311,313] </>/<=/>=[314,315] num[316,317] )[317,318] name[319,326] .[326,327] name[327,331] ([331,332] name[332,333] ([333,334] )[334,335] )[335,336] ;[336,337] return[339,345] name[346,353] [[353,354] num[354,355] ][355,356] ==/!=/===/!==[357,360] name[361,368] [[368,369] num[369,370] ][370,371] ;[371,372] }[373,374] name[375,382] .[382,383] name[383,386] ([386,387] name[387,395] ([395,396] )[396,397] )[397,398] ;[398,399] function[400,408] name[409,414] ([414,415] )[415,416] {[417,418] var[420,423] name[424,425] =[426,427] function[428,436] name[437,441] ([441,442] )[442,443] {[444,445] return[448,454] name[455,459] ;[459,460] }[462,463] ;[463,464] var[466,469] name[470,477] =[478,479] [[480,481] ][481,482] ;[482,483] for[485,488] ([489,490] var[490,493] name[494,495] =[496,497] num[498,499] ;[499,500] name[501,502] </>/<=/>=[503,504] num[505,506] ;[506,507] name[508,509] ++/--[509,511] )[511,512] name[513,520] .[520,521] name[521,525] ([525,526] name[526,527] ([527,528] )[528,529] )[529,530] ;[530,531] return[533,539] name[540,547] [[547,548] num[548,549] ][549,550] ==/!=/===/!==[551,554] name[555,562] [[562,563] num[563,564] ][564,565] ;[565,566] }[567,568] name[569,576] .[576,577] name[577,580] ([580,581] name[581,586] ([586,587] )[587,588] )[588,589] ;[589,590] function[591,599] name[600,606] ([606,607] )[607,608] {[609,610] var[612,615] name[616,617] =[618,619] function[620,628] name[629,633] ([633,634] )[634,635] {[636,637] return[640,646] name[647,651] ;[651,652] }[654,655] ;[655,656] var[658,661] name[662,669] =[670,671] [[672,673] ][673,674] ;[674,675] function[677,685] name[686,689] ([689,690] )[690,691] {[692,693] name[696,703] .[703,704] name[704,708] ([708,709] name[709,710] ([710,711] )[711,712] )[712,713] ;[713,714] }[716,717] name[719,722] ([722,723] )[723,724] ;[724,725] name[727,730] ([730,731] )[731,732] ;[732,733] return[735,741] name[742,749] [[749,750] num[750,751] ][751,752] ==/!=/===/!==[753,756] name[757,764] [[764,765] num[765,766] ][766,767] ;[767,768] }[769,770] name[771,778] .[778,779] name[779,782] ([782,783] name[783,789] ([789,790] )[790,791] )[791,792] ;[792,793] function[794,802] name[803,807] ([807,808] )[808,809] {[810,811] const[813,818] name[819,820] =[821,822] function[823,831] name[832,836] ([836,837] )[837,838] {[839,840] return[843,849] typeof[850,856] name[857,861] ;[861,862] }[864,865] ;[865,866] return[868,874] name[875,876] ([876,877] )[877,878] ;[878,879] }[880,881] name[882,889] .[889,890] name[890,893] ([893,894] name[894,898] ([898,899] )[899,900] )[900,901] ;[901,902] end=903
```

## parses: tree

```
Program[0,903] sourceType="module"
  body[0]: FunctionDeclaration[0,175]
    id: Identifier[9,17] name="constant"
    body: BlockStatement[20,175]
      body[0]: VariableDeclaration[23,69] kind="const"
        declarations: VariableDeclarator[29,68]
          id: Identifier[29,30] name="f"
          init: FunctionExpression[33,68]
            id: Identifier[42,46] name="self"
            body: BlockStatement[49,68]
              body: ReturnStatement[53,65]
                argument: Identifier[60,64] name="self"
      body[1]: VariableDeclaration[71,90] kind="const"
        declarations: VariableDeclarator[77,89]
          id: Identifier[77,84] name="results"
          init: ArrayExpression[87,89]
      body[2]: ForStatement[92,138]
        init: VariableDeclaration[97,106] kind="let"
          declarations: VariableDeclarator[101,106]
            id: Identifier[101,102] name="i"
            init: Literal[105,106] value=0 raw="0"
        test: BinaryExpression[108,113] operator="<"
          left: Identifier[108,109] name="i"
          right: Literal[112,113] value=2 raw="2"
        update: UpdateExpression[115,118] operator="++"
          argument: Identifier[115,116] name="i"
        body: ExpressionStatement[120,138]
          expression: CallExpression[120,137]
            callee: MemberExpression[120,132]
              object: Identifier[120,127] name="results"
              property: Identifier[128,132] name="push"
            arguments: CallExpression[133,136]
              callee: Identifier[133,134] name="f"
      body[3]: ReturnStatement[140,173]
        argument: BinaryExpression[147,172] operator="==="
          left: MemberExpression[147,157] computed
            object: Identifier[147,154] name="results"
            property: Literal[155,156] value=0 raw="0"
          right: MemberExpression[162,172] computed
            object: Identifier[162,169] name="results"
            property: Literal[170,171] value=1 raw="1"
  body[1]: ExpressionStatement[176,200]
    expression: CallExpression[176,199]
      callee: MemberExpression[176,187]
        object: Identifier[176,183] name="console"
        property: Identifier[184,187] name="log"
      arguments: CallExpression[188,198]
        callee: Identifier[188,196] name="constant"
  body[2]: FunctionDeclaration[201,374]
    id: Identifier[210,218] name="changing"
    body: BlockStatement[221,374]
      body[0]: VariableDeclaration[224,268] kind="let"
        declarations: VariableDeclarator[228,267]
          id: Identifier[228,229] name="f"
          init: FunctionExpression[232,267]
            id: Identifier[241,245] name="self"
            body: BlockStatement[248,267]
              body: ReturnStatement[252,264]
                argument: Identifier[259,263] name="self"
      body[1]: VariableDeclaration[270,289] kind="const"
        declarations: VariableDeclarator[276,288]
          id: Identifier[276,283] name="results"
          init: ArrayExpression[286,288]
      body[2]: VariableDeclaration[291,301] kind="let"
        declarations: VariableDeclarator[295,300]
          id: Identifier[295,296] name="i"
          init: Literal[299,300] value=0 raw="0"
      body[3]: WhileStatement[303,337]
        test: BinaryExpression[310,317] operator="<"
          left: UpdateExpression[310,313] operator="++"
            argument: Identifier[310,311] name="i"
          right: Literal[316,317] value=2 raw="2"
        body: ExpressionStatement[319,337]
          expression: CallExpression[319,336]
            callee: MemberExpression[319,331]
              object: Identifier[319,326] name="results"
              property: Identifier[327,331] name="push"
            arguments: CallExpression[332,335]
              callee: Identifier[332,333] name="f"
      body[4]: ReturnStatement[339,372]
        argument: BinaryExpression[346,371] operator="==="
          left: MemberExpression[346,356] computed
            object: Identifier[346,353] name="results"
            property: Literal[354,355] value=0 raw="0"
          right: MemberExpression[361,371] computed
            object: Identifier[361,368] name="results"
            property: Literal[369,370] value=1 raw="1"
  body[3]: ExpressionStatement[375,399]
    expression: CallExpression[375,398]
      callee: MemberExpression[375,386]
        object: Identifier[375,382] name="console"
        property: Identifier[383,386] name="log"
      arguments: CallExpression[387,397]
        callee: Identifier[387,395] name="changing"
  body[4]: FunctionDeclaration[400,568]
    id: Identifier[409,414] name="plain"
    body: BlockStatement[417,568]
      body[0]: VariableDeclaration[420,464] kind="var"
        declarations: VariableDeclarator[424,463]
          id: Identifier[424,425] name="f"
          init: FunctionExpression[428,463]
            id: Identifier[437,441] name="self"
            body: BlockStatement[444,463]
              body: ReturnStatement[448,460]
                argument: Identifier[455,459] name="self"
      body[1]: VariableDeclaration[466,483] kind="var"
        declarations: VariableDeclarator[470,482]
          id: Identifier[470,477] name="results"
          init: ArrayExpression[480,482]
      body[2]: ForStatement[485,531]
        init: VariableDeclaration[490,499] kind="var"
          declarations: VariableDeclarator[494,499]
            id: Identifier[494,495] name="i"
            init: Literal[498,499] value=0 raw="0"
        test: BinaryExpression[501,506] operator="<"
          left: Identifier[501,502] name="i"
          right: Literal[505,506] value=2 raw="2"
        update: UpdateExpression[508,511] operator="++"
          argument: Identifier[508,509] name="i"
        body: ExpressionStatement[513,531]
          expression: CallExpression[513,530]
            callee: MemberExpression[513,525]
              object: Identifier[513,520] name="results"
              property: Identifier[521,525] name="push"
            arguments: CallExpression[526,529]
              callee: Identifier[526,527] name="f"
      body[3]: ReturnStatement[533,566]
        argument: BinaryExpression[540,565] operator="==="
          left: MemberExpression[540,550] computed
            object: Identifier[540,547] name="results"
            property: Literal[548,549] value=0 raw="0"
          right: MemberExpression[555,565] computed
            object: Identifier[555,562] name="results"
            property: Literal[563,564] value=1 raw="1"
  body[5]: ExpressionStatement[569,590]
    expression: CallExpression[569,589]
      callee: MemberExpression[569,580]
        object: Identifier[569,576] name="console"
        property: Identifier[577,580] name="log"
      arguments: CallExpression[581,588]
        callee: Identifier[581,586] name="plain"
  body[6]: FunctionDeclaration[591,770]
    id: Identifier[600,606] name="nested"
    body: BlockStatement[609,770]
      body[0]: VariableDeclaration[612,656] kind="var"
        declarations: VariableDeclarator[616,655]
          id: Identifier[616,617] name="f"
          init: FunctionExpression[620,655]
            id: Identifier[629,633] name="self"
            body: BlockStatement[636,655]
              body: ReturnStatement[640,652]
                argument: Identifier[647,651] name="self"
      body[1]: VariableDeclaration[658,675] kind="var"
        declarations: VariableDeclarator[662,674]
          id: Identifier[662,669] name="results"
          init: ArrayExpression[672,674]
      body[2]: FunctionDeclaration[677,717]
        id: Identifier[686,689] name="run"
        body: BlockStatement[692,717]
          body: ExpressionStatement[696,714]
            expression: CallExpression[696,713]
              callee: MemberExpression[696,708]
                object: Identifier[696,703] name="results"
                property: Identifier[704,708] name="push"
              arguments: CallExpression[709,712]
                callee: Identifier[709,710] name="f"
      body[3]: ExpressionStatement[719,725]
        expression: CallExpression[719,724]
          callee: Identifier[719,722] name="run"
      body[4]: ExpressionStatement[727,733]
        expression: CallExpression[727,732]
          callee: Identifier[727,730] name="run"
      body[5]: ReturnStatement[735,768]
        argument: BinaryExpression[742,767] operator="==="
          left: MemberExpression[742,752] computed
            object: Identifier[742,749] name="results"
            property: Literal[750,751] value=0 raw="0"
          right: MemberExpression[757,767] computed
            object: Identifier[757,764] name="results"
            property: Literal[765,766] value=1 raw="1"
  body[7]: ExpressionStatement[771,793]
    expression: CallExpression[771,792]
      callee: MemberExpression[771,782]
        object: Identifier[771,778] name="console"
        property: Identifier[779,782] name="log"
      arguments: CallExpression[783,791]
        callee: Identifier[783,789] name="nested"
  body[8]: FunctionDeclaration[794,881]
    id: Identifier[803,807] name="once"
    body: BlockStatement[810,881]
      body[0]: VariableDeclaration[813,866] kind="const"
        declarations: VariableDeclarator[819,865]
          id: Identifier[819,820] name="f"
          init: FunctionExpression[823,865]
            id: Identifier[832,836] name="self"
            body: BlockStatement[839,865]
              body: ReturnStatement[843,862]
                argument: UnaryExpression[850,861] prefix operator="typeof"
                  argument: Identifier[857,861] name="self"
      body[1]: ReturnStatement[868,879]
        argument: CallExpression[875,878]
          callee: Identifier[875,876] name="f"
  body[9]: ExpressionStatement[882,902]
    expression: CallExpression[882,901]
      callee: MemberExpression[882,893]
        object: Identifier[882,889] name="console"
        property: Identifier[890,893] name="log"
      arguments: CallExpression[894,900]
        callee: Identifier[894,898] name="once"
```

## prints {"mode":"beautify"}: code

```
function constant() {
  const f =
    function self() {
      return self;
    };
  const results = [];
  for (let i = 0; i < 2; i++) results.push(f());
  return results[0] === results[1];
}
console.log(constant());
function changing() {
  let f =
    function self() {
      return self;
    };
  const results = [];
  let i = 0;
  while (i++ < 2) results.push(f());
  return results[0] === results[1];
}
console.log(changing());
function plain() {
  var f =
    function self() {
      return self;
    };
  var results = [];
  for (var i = 0; i < 2; i++) results.push(f());
  return results[0] === results[1];
}
console.log(plain());
function nested() {
  var f =
    function self() {
      return self;
    };
  var results = [];
  function run() {
    results.push(f());
  }
  run();
  run();
  return results[0] === results[1];
}
console.log(nested());
function once() {
  const f =
    function self() {
      return typeof self;
    };
  return f();
}
console.log(once());
```

## prints {"mode":"minify"}: code

```
function constant(){const f=function self(){return self};const results=[];for(let i=0;i<2;i++)results.push(f());return results[0]===results[1]}console.log(constant());function changing(){let f=function self(){return self};const results=[];let i=0;while(i++<2)results.push(f());return results[0]===results[1]}console.log(changing());function plain(){var f=function self(){return self};var results=[];for(var i=0;i<2;i++)results.push(f());return results[0]===results[1]}console.log(plain());function nested(){var f=function self(){return self};var results=[];function run(){results.push(f())}run();run();return results[0]===results[1]}console.log(nested());function once(){const f=function self(){return typeof self};return f()}console.log(once());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(function(){let f=function self(){return self},results=[];for(let i=0;i<2;i++)results.push(f());return results[0]===results[1]}()),console.log(function(){let f=function self(){return self},results=[],i=0;for(;i++<2;)results.push(f());return results[0]===results[1]}()),console.log(function(){var f=function self(){return self},results=[];for(var i=0;i<2;i++)results.push(f());return results[0]===results[1]}()),console.log(function(){var f=function self(){return self},results=[];function run(){results.push(f())}return run(),run(),results[0]===results[1]}()),console.log(function self(){return typeof self}());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function constant(){let f=function self(){return self},results=[];for(let i=0;i<2;i++)results.push(f());return results[0]===results[1]}console.log(constant());function changing(){let f=function self(){return self},results=[],i=0;for(;i++<2;)results.push(f());return results[0]===results[1]}console.log(changing());function plain(){var f=function self(){return self},results=[];for(var i=0;i<2;i++)results.push(f());return results[0]===results[1]}console.log(plain());function nested(){var f=function self(){return self},results=[];function run(){results.push(f())}return run(),run(),results[0]===results[1]}console.log(nested());function once(){return function self(){return typeof self}()}console.log(once());
```

## prints {"mode":"copy"}: code

```
function constant() {
	const f = function self() {
		return self;
	};
	const results = [];
	for (let i = 0; i < 2; i++) results.push(f());
	return results[0] === results[1];
}
console.log(constant());
function changing() {
	let f = function self() {
		return self;
	};
	const results = [];
	let i = 0;
	while (i++ < 2) results.push(f());
	return results[0] === results[1];
}
console.log(changing());
function plain() {
	var f = function self() {
		return self;
	};
	var results = [];
	for (var i = 0; i < 2; i++) results.push(f());
	return results[0] === results[1];
}
console.log(plain());
function nested() {
	var f = function self() {
		return self;
	};
	var results = [];
	function run() {
		results.push(f());
	}
	run();
	run();
	return results[0] === results[1];
}
console.log(nested());
function once() {
	const f = function self() {
		return typeof self;
	};
	return f();
}
console.log(once());

```
