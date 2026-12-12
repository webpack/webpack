## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,18] )[18,19] {[20,21] var[23,26] name[27,31] =[32,33] function[34,42] ([43,44] name[44,48] )[48,49] {[50,51] var[54,57] name[58,62] =[63,64] name[65,69] .[69,70] name[70,74] ;[74,75] return[78,84] name[85,89] &&[90,92] name[93,97] .[97,98] name[98,99] ==/!=/===/!==[100,102] name[103,107] .[107,108] name[108,109] ;[109,110] }[112,113] ;[113,114] while[116,121] ([122,123] name[123,127] ([127,128] name[128,132] )[132,133] )[133,134] name[135,139] =[140,141] name[142,146] .[146,147] name[147,151] ;[151,152] return[154,160] name[161,165] ;[165,166] }[167,168] name[169,176] .[176,177] name[177,180] ([180,181] name[181,185] ([185,186] {[186,187] name[188,189] :[189,190] num[191,192] ,[192,193] name[194,195] :[195,196] num[197,198] ,[198,199] name[200,204] :[204,205] {[206,207] name[208,209] :[209,210] string[211,218|212,217]="hello" }[219,220] }[221,222] )[222,223] .[223,224] name[224,225] ,[225,226] name[227,231] ([231,232] {[232,233] name[234,235] :[235,236] string[237,244|238,243]="world" }[245,246] )[246,247] .[247,248] name[248,249] )[249,250] ;[250,251] function[253,261] name[262,267] ([267,268] name[268,272] )[272,273] {[274,275] var[277,280] name[281,285] =[286,287] function[288,296] ([297,298] )[298,299] {[300,301] return[304,310] name[311,315] .[315,316] name[316,322] ;[322,323] }[325,326] ;[326,327] var[329,332] name[333,334] =[335,336] num[337,338] ;[338,339] while[341,346] ([347,348] name[348,349] </>/<=/>=[350,351] name[352,356] ([356,357] )[357,358] )[358,359] name[360,361] ++/--[361,363] ;[363,364] return[366,372] name[373,374] ;[374,375] }[376,377] name[378,385] .[385,386] name[386,389] ([389,390] name[390,395] ([395,396] [[396,397] num[397,398] ,[398,399] num[400,401] ,[401,402] num[403,404] ][404,405] )[405,406] )[406,407] ;[407,408] function[410,418] name[419,423] ([423,424] name[424,428] )[428,429] {[430,431] var[433,436] name[437,440] =[441,442] ([443,444] )[444,445] =>[446,448] name[449,453] .[453,454] name[454,458] ([458,459] name[459,463] .[463,464] name[464,470] )[470,471] ;[471,472] for[474,477] ([478,479] ;[479,480] name[481,485] .[485,486] name[486,492] </>/<=/>=[493,494] num[495,496] ;[496,497] )[498,499] name[500,503] ([503,504] )[504,505] ;[505,506] return[508,514] name[515,519] .[519,520] name[520,524] ([524,525] )[525,526] ;[526,527] }[528,529] name[530,537] .[537,538] name[538,541] ([541,542] name[542,546] ([546,547] [[547,548] ][548,549] )[549,550] )[550,551] ;[551,552] function[554,562] name[563,571] ([571,572] name[572,573] )[573,574] {[575,576] var[578,581] name[582,587] =[588,589] num[590,591] ;[591,592] while[594,599] ([600,601] name[601,602] </>/<=/>=[603,604] name[605,610] )[610,611] name[612,613] ++/--[613,615] ;[615,616] return[618,624] name[625,626] ;[626,627] }[628,629] name[630,637] .[637,638] name[638,641] ([641,642] name[642,650] ([650,651] num[651,652] )[652,653] )[653,654] ;[654,655] function[657,665] name[666,671] ([671,672] name[672,676] )[676,677] {[678,679] var[681,684] name[685,689] =[690,691] function[692,700] ([701,702] name[702,706] )[706,707] {[708,709] name[712,719] .[719,720] name[720,723] ([723,724] string[724,730|725,729]="item" ,[730,731] name[732,736] )[736,737] ;[737,738] }[740,741] ;[741,742] for[744,747] ([748,749] var[749,752] name[753,754] =[755,756] num[757,758] ;[758,759] name[760,761] </>/<=/>=[762,763] name[764,768] .[768,769] name[769,775] ;[775,776] name[777,778] ++/--[778,780] )[780,781] name[782,786] ([786,787] name[787,791] [[791,792] name[792,793] ][793,794] )[794,795] ;[795,796] }[797,798] name[799,804] ([804,805] [[805,806] num[806,807] ,[807,808] num[809,810] ][810,811] )[811,812] ;[812,813] end=814
```

## parses: tree

```
Program[0,814] sourceType="module"
  body[0]: FunctionDeclaration[0,168]
    id: Identifier[9,13] name="last"
    params: Identifier[14,18] name="node"
    body: BlockStatement[20,168]
      body[0]: VariableDeclaration[23,114] kind="var"
        declarations: VariableDeclarator[27,113]
          id: Identifier[27,31] name="next"
          init: FunctionExpression[34,113]
            params: Identifier[44,48] name="item"
            body: BlockStatement[50,113]
              body[0]: VariableDeclaration[54,75] kind="var"
                declarations: VariableDeclarator[58,74]
                  id: Identifier[58,62] name="data"
                  init: MemberExpression[65,74]
                    object: Identifier[65,69] name="item"
                    property: Identifier[70,74] name="data"
              body[1]: ReturnStatement[78,110]
                argument: LogicalExpression[85,109] operator="&&"
                  left: Identifier[85,89] name="data"
                  right: BinaryExpression[93,109] operator="!="
                    left: MemberExpression[93,99]
                      object: Identifier[93,97] name="data"
                      property: Identifier[98,99] name="a"
                    right: MemberExpression[103,109]
                      object: Identifier[103,107] name="data"
                      property: Identifier[108,109] name="b"
      body[1]: WhileStatement[116,152]
        test: CallExpression[123,133]
          callee: Identifier[123,127] name="next"
          arguments: Identifier[128,132] name="node"
        body: ExpressionStatement[135,152]
          expression: AssignmentExpression[135,151] operator="="
            left: Identifier[135,139] name="node"
            right: MemberExpression[142,151]
              object: Identifier[142,146] name="node"
              property: Identifier[147,151] name="data"
      body[2]: ReturnStatement[154,166]
        argument: Identifier[161,165] name="node"
  body[1]: ExpressionStatement[169,251]
    expression: CallExpression[169,250]
      callee: MemberExpression[169,180]
        object: Identifier[169,176] name="console"
        property: Identifier[177,180] name="log"
      arguments[0]: MemberExpression[181,225]
        object: CallExpression[181,223]
          callee: Identifier[181,185] name="last"
          arguments: ObjectExpression[186,222]
            properties[0]: Property[188,192] kind="init"
              key: Identifier[188,189] name="a"
              value: Literal[191,192] value=1 raw="1"
            properties[1]: Property[194,198] kind="init"
              key: Identifier[194,195] name="b"
              value: Literal[197,198] value=2 raw="2"
            properties[2]: Property[200,220] kind="init"
              key: Identifier[200,204] name="data"
              value: ObjectExpression[206,220]
                properties: Property[208,218] kind="init"
                  key: Identifier[208,209] name="a"
                  value: Literal[211,218] value="hello" raw="\"hello\""
        property: Identifier[224,225] name="a"
      arguments[1]: MemberExpression[227,249]
        object: CallExpression[227,247]
          callee: Identifier[227,231] name="last"
          arguments: ObjectExpression[232,246]
            properties: Property[234,244] kind="init"
              key: Identifier[234,235] name="a"
              value: Literal[237,244] value="world" raw="\"world\""
        property: Identifier[248,249] name="a"
  body[2]: FunctionDeclaration[253,377]
    id: Identifier[262,267] name="count"
    params: Identifier[268,272] name="list"
    body: BlockStatement[274,377]
      body[0]: VariableDeclaration[277,327] kind="var"
        declarations: VariableDeclarator[281,326]
          id: Identifier[281,285] name="size"
          init: FunctionExpression[288,326]
            body: BlockStatement[300,326]
              body: ReturnStatement[304,323]
                argument: MemberExpression[311,322]
                  object: Identifier[311,315] name="list"
                  property: Identifier[316,322] name="length"
      body[1]: VariableDeclaration[329,339] kind="var"
        declarations: VariableDeclarator[333,338]
          id: Identifier[333,334] name="i"
          init: Literal[337,338] value=0 raw="0"
      body[2]: WhileStatement[341,364]
        test: BinaryExpression[348,358] operator="<"
          left: Identifier[348,349] name="i"
          right: CallExpression[352,358]
            callee: Identifier[352,356] name="size"
        body: ExpressionStatement[360,364]
          expression: UpdateExpression[360,363] operator="++"
            argument: Identifier[360,361] name="i"
      body[3]: ReturnStatement[366,375]
        argument: Identifier[373,374] name="i"
  body[3]: ExpressionStatement[378,408]
    expression: CallExpression[378,407]
      callee: MemberExpression[378,389]
        object: Identifier[378,385] name="console"
        property: Identifier[386,389] name="log"
      arguments: CallExpression[390,406]
        callee: Identifier[390,395] name="count"
        arguments: ArrayExpression[396,405]
          elements[0]: Literal[397,398] value=1 raw="1"
          elements[1]: Literal[400,401] value=2 raw="2"
          elements[2]: Literal[403,404] value=3 raw="3"
  body[4]: FunctionDeclaration[410,529]
    id: Identifier[419,423] name="grow"
    params: Identifier[424,428] name="list"
    body: BlockStatement[430,529]
      body[0]: VariableDeclaration[433,472] kind="var"
        declarations: VariableDeclarator[437,471]
          id: Identifier[437,440] name="add"
          init: ArrowFunctionExpression[443,471] expression
            body: CallExpression[449,471]
              callee: MemberExpression[449,458]
                object: Identifier[449,453] name="list"
                property: Identifier[454,458] name="push"
              arguments: MemberExpression[459,470]
                object: Identifier[459,463] name="list"
                property: Identifier[464,470] name="length"
      body[1]: ForStatement[474,506]
        test: BinaryExpression[481,496] operator="<"
          left: MemberExpression[481,492]
            object: Identifier[481,485] name="list"
            property: Identifier[486,492] name="length"
          right: Literal[495,496] value=3 raw="3"
        body: ExpressionStatement[500,506]
          expression: CallExpression[500,505]
            callee: Identifier[500,503] name="add"
      body[2]: ReturnStatement[508,527]
        argument: CallExpression[515,526]
          callee: MemberExpression[515,524]
            object: Identifier[515,519] name="list"
            property: Identifier[520,524] name="join"
  body[5]: ExpressionStatement[530,552]
    expression: CallExpression[530,551]
      callee: MemberExpression[530,541]
        object: Identifier[530,537] name="console"
        property: Identifier[538,541] name="log"
      arguments: CallExpression[542,550]
        callee: Identifier[542,546] name="grow"
        arguments: ArrayExpression[547,549]
  body[6]: FunctionDeclaration[554,629]
    id: Identifier[563,571] name="constant"
    params: Identifier[572,573] name="n"
    body: BlockStatement[575,629]
      body[0]: VariableDeclaration[578,592] kind="var"
        declarations: VariableDeclarator[582,591]
          id: Identifier[582,587] name="limit"
          init: Literal[590,591] value=5 raw="5"
      body[1]: WhileStatement[594,616]
        test: BinaryExpression[601,610] operator="<"
          left: Identifier[601,602] name="n"
          right: Identifier[605,610] name="limit"
        body: ExpressionStatement[612,616]
          expression: UpdateExpression[612,615] operator="++"
            argument: Identifier[612,613] name="n"
      body[2]: ReturnStatement[618,627]
        argument: Identifier[625,626] name="n"
  body[7]: ExpressionStatement[630,655]
    expression: CallExpression[630,654]
      callee: MemberExpression[630,641]
        object: Identifier[630,637] name="console"
        property: Identifier[638,641] name="log"
      arguments: CallExpression[642,653]
        callee: Identifier[642,650] name="constant"
        arguments: Literal[651,652] value=1 raw="1"
  body[8]: FunctionDeclaration[657,798]
    id: Identifier[666,671] name="apart"
    params: Identifier[672,676] name="list"
    body: BlockStatement[678,798]
      body[0]: VariableDeclaration[681,742] kind="var"
        declarations: VariableDeclarator[685,741]
          id: Identifier[685,689] name="show"
          init: FunctionExpression[692,741]
            params: Identifier[702,706] name="item"
            body: BlockStatement[708,741]
              body: ExpressionStatement[712,738]
                expression: CallExpression[712,737]
                  callee: MemberExpression[712,723]
                    object: Identifier[712,719] name="console"
                    property: Identifier[720,723] name="log"
                  arguments[0]: Literal[724,730] value="item" raw="\"item\""
                  arguments[1]: Identifier[732,736] name="item"
      body[1]: ForStatement[744,796]
        init: VariableDeclaration[749,758] kind="var"
          declarations: VariableDeclarator[753,758]
            id: Identifier[753,754] name="i"
            init: Literal[757,758] value=0 raw="0"
        test: BinaryExpression[760,775] operator="<"
          left: Identifier[760,761] name="i"
          right: MemberExpression[764,775]
            object: Identifier[764,768] name="list"
            property: Identifier[769,775] name="length"
        update: UpdateExpression[777,780] operator="++"
          argument: Identifier[777,778] name="i"
        body: ExpressionStatement[782,796]
          expression: CallExpression[782,795]
            callee: Identifier[782,786] name="show"
            arguments: MemberExpression[787,794] computed
              object: Identifier[787,791] name="list"
              property: Identifier[792,793] name="i"
  body[9]: ExpressionStatement[799,813]
    expression: CallExpression[799,812]
      callee: Identifier[799,804] name="apart"
      arguments: ArrayExpression[805,811]
        elements[0]: Literal[806,807] value=1 raw="1"
        elements[1]: Literal[809,810] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function last(node) {
  var next =
    function(item) {
      var data = item.data;
      return data && data.a != data.b;
    };
  while (next(node)) node = node.data;
  return node;
}
console.log(
  last({ a: 1, b: 2, data: { a: "hello" } }).a,
  last({ a: "world" }).a
);
function count(list) {
  var size =
    function() {
      return list.length;
    };
  var i = 0;
  while (i < size()) i++;
  return i;
}
console.log(count([1, 2, 3]));
function grow(list) {
  var add = () => list.push(list.length);
  for (;list.length < 3;) add();
  return list.join();
}
console.log(grow([]));
function constant(n) {
  var limit = 5;
  while (n < limit) n++;
  return n;
}
console.log(constant(1));
function apart(list) {
  var show =
    function(item) {
      console.log("item", item);
    };
  for (var i = 0; i < list.length; i++) show(list[i]);
}
apart([1, 2]);
```

## prints {"mode":"minify"}: code

```
function last(node){var next=function(item){var data=item.data;return data&&data.a!=data.b};while(next(node))node=node.data;return node}console.log(last({a:1,b:2,data:{a:"hello"}}).a,last({a:"world"}).a);function count(list){var size=function(){return list.length};var i=0;while(i<size())i++;return i}console.log(count([1,2,3]));function grow(list){var add=()=>list.push(list.length);for(;list.length<3;)add();return list.join()}console.log(grow([]));function constant(n){var limit=5;while(n<limit)n++;return n}console.log(constant(1));function apart(list){var show=function(item){console.log("item",item)};for(var i=0;i<list.length;i++)show(list[i])}apart([1,2]);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function last(node){for(var next=function(item){var data=item.data;return data&&data.a!=data.b};next(node);)node=node.data;return node}console.log(last({a:1,b:2,data:{a:"hello"}}).a,last({a:"world"}).a),console.log(function(list){for(var i=0;i<list.length;)i++;return i}([1,2,3])),console.log(function(list){for(;list.length<3;)list.push(list.length);return list.join()}([])),console.log(function(n){for(;n<5;)n++;return n}(1)),function(list){var show=function(item){console.log("item",item)};for(var i=0;i<list.length;i++)show(list[i])}([1,2]);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function last(node){for(var next=function(item){var data=item.data;return data&&data.a!=data.b};next(node);)node=node.data;return node}console.log(last({a:1,b:2,data:{a:"hello"}}).a,last({a:"world"}).a);function count(list){var i=0;while(i<list.length)i++;return i}console.log(count([1,2,3]));function grow(list){for(;list.length<3;)list.push(list.length);return list.join()}console.log(grow([]));function constant(n){while(n<5)n++;return n}console.log(constant(1));function apart(list){var show=function(item){console.log("item",item)};for(var i=0;i<list.length;i++)show(list[i])}apart([1,2]);
```

## prints {"mode":"copy"}: code

```
function last(node) {
	var next = function (item) {
		var data = item.data;
		return data && data.a != data.b;
	};
	while (next(node)) node = node.data;
	return node;
}
console.log(last({ a: 1, b: 2, data: { a: "hello" } }).a, last({ a: "world" }).a);

function count(list) {
	var size = function () {
		return list.length;
	};
	var i = 0;
	while (i < size()) i++;
	return i;
}
console.log(count([1, 2, 3]));

function grow(list) {
	var add = () => list.push(list.length);
	for (; list.length < 3; ) add();
	return list.join();
}
console.log(grow([]));

function constant(n) {
	var limit = 5;
	while (n < limit) n++;
	return n;
}
console.log(constant(1));

function apart(list) {
	var show = function (item) {
		console.log("item", item);
	};
	for (var i = 0; i < list.length; i++) show(list[i]);
}
apart([1, 2]);

```
