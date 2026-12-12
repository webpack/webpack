## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,18] ,[18,19] name[20,28] )[28,29] {[30,31] var[33,36] name[37,38] =[39,40] num[41,42] ;[42,43] while[45,50] ([51,52] name[52,53] </>/<=/>=[54,55] name[56,60] .[60,61] name[61,67] )[67,68] {[69,70] name[73,81] ([81,82] name[82,86] [[86,87] name[87,88] ++/--[88,90] ][90,91] )[91,92] ;[92,93] }[95,96] }[97,98] function[99,107] name[108,117] ([117,118] name[118,123] ,[123,124] name[125,133] )[133,134] {[135,136] if[138,140] ([141,142] name[142,147] .[147,148] name[148,155] ([155,156] name[156,161] )[161,162] )[162,163] {[164,165] var[168,171] name[172,173] =[174,175] num[176,177] ;[177,178] while[181,186] ([187,188] name[188,189] </>/<=/>=[190,191] name[192,197] .[197,198] name[198,204] )[204,205] {[206,207] name[211,219] ([219,220] name[220,225] [[225,226] name[226,227] ++/--[227,229] ][229,230] )[230,231] ;[231,232] }[235,236] }[238,239] else[240,244] name[245,253] ([253,254] name[254,259] )[259,260] ;[260,261] }[262,263] function[264,272] name[273,282] ([282,283] name[283,284] )[284,285] {[286,287] name[289,290] ++/--[290,292] ;[292,293] while[295,300] ([301,302] name[302,303] </>/<=/>=[304,305] num[306,307] )[307,308] name[309,316] .[316,317] name[317,320] ([320,321] name[321,322] ++/--[322,324] )[324,325] ;[325,326] }[327,328] function[329,337] name[338,347] ([347,348] name[348,352] )[352,353] {[354,355] var[357,360] name[361,362] =[363,364] name[365,369] .[369,370] name[370,376] ;[376,377] while[379,384] ([385,386] name[386,387] ++/--[387,389] )[389,390] name[391,398] .[398,399] name[399,402] ([402,403] name[403,407] [[407,408] name[408,409] ][409,410] )[410,411] ;[411,412] }[413,414] function[415,423] name[424,437] ([437,438] name[438,442] )[442,443] {[444,445] var[447,450] name[451,452] =[453,454] num[455,456] ;[456,457] while[459,464] ([465,466] name[469,470] </>/<=/>=[471,472] name[475,479] .[479,480] name[480,486] ([486,487] function[487,495] ([496,497] name[497,498] )[498,499] {[500,501] return[505,511] name[512,513] ++/--[513,515] </>/<=/>=[516,517] num[518,519] ;[519,520] }[523,524] )[524,525] .[525,526] name[526,532] )[534,535] name[538,539] ++/--[539,541] ;[541,542] return[544,550] name[551,552] ;[552,553] }[554,555] name[556,560] ([560,561] [[561,562] num[562,563] ,[563,564] num[565,566] ][566,567] ,[567,568] name[569,576] .[576,577] name[577,580] )[580,581] ;[581,582] name[583,592] ([592,593] [[593,594] num[594,595] ,[595,596] num[597,598] ][598,599] ,[599,600] name[601,608] .[608,609] name[609,612] )[612,613] ;[613,614] name[615,624] ([624,625] num[625,626] ,[626,627] name[628,635] .[635,636] name[636,639] )[639,640] ;[640,641] name[642,651] ([651,652] num[652,653] )[653,654] ;[654,655] name[656,665] ([665,666] [[666,667] num[667,668] ,[668,669] num[670,671] ][671,672] )[672,673] ;[673,674] name[675,682] .[682,683] name[683,686] ([686,687] name[687,700] ([700,701] [[701,702] num[702,703] ,[703,704] num[705,706] ,[706,707] num[708,709] ][709,710] )[710,711] )[711,712] ;[712,713] end=714
```

## parses: tree

```
Program[0,714] sourceType="module"
  body[0]: FunctionDeclaration[0,98]
    id: Identifier[9,13] name="each"
    params[0]: Identifier[14,18] name="list"
    params[1]: Identifier[20,28] name="callback"
    body: BlockStatement[30,98]
      body[0]: VariableDeclaration[33,43] kind="var"
        declarations: VariableDeclarator[37,42]
          id: Identifier[37,38] name="i"
          init: Literal[41,42] value=0 raw="0"
      body[1]: WhileStatement[45,96]
        test: BinaryExpression[52,67] operator="<"
          left: Identifier[52,53] name="i"
          right: MemberExpression[56,67]
            object: Identifier[56,60] name="list"
            property: Identifier[61,67] name="length"
        body: BlockStatement[69,96]
          body: ExpressionStatement[73,93]
            expression: CallExpression[73,92]
              callee: Identifier[73,81] name="callback"
              arguments: MemberExpression[82,91] computed
                object: Identifier[82,86] name="list"
                property: UpdateExpression[87,90] operator="++"
                  argument: Identifier[87,88] name="i"
  body[1]: FunctionDeclaration[99,263]
    id: Identifier[108,117] name="eachOrOne"
    params[0]: Identifier[118,123] name="value"
    params[1]: Identifier[125,133] name="callback"
    body: BlockStatement[135,263]
      body: IfStatement[138,261]
        test: CallExpression[142,162]
          callee: MemberExpression[142,155]
            object: Identifier[142,147] name="Array"
            property: Identifier[148,155] name="isArray"
          arguments: Identifier[156,161] name="value"
        consequent: BlockStatement[164,239]
          body[0]: VariableDeclaration[168,178] kind="var"
            declarations: VariableDeclarator[172,177]
              id: Identifier[172,173] name="i"
              init: Literal[176,177] value=0 raw="0"
          body[1]: WhileStatement[181,236]
            test: BinaryExpression[188,204] operator="<"
              left: Identifier[188,189] name="i"
              right: MemberExpression[192,204]
                object: Identifier[192,197] name="value"
                property: Identifier[198,204] name="length"
            body: BlockStatement[206,236]
              body: ExpressionStatement[211,232]
                expression: CallExpression[211,231]
                  callee: Identifier[211,219] name="callback"
                  arguments: MemberExpression[220,230] computed
                    object: Identifier[220,225] name="value"
                    property: UpdateExpression[226,229] operator="++"
                      argument: Identifier[226,227] name="i"
        alternate: ExpressionStatement[245,261]
          expression: CallExpression[245,260]
            callee: Identifier[245,253] name="callback"
            arguments: Identifier[254,259] name="value"
  body[2]: FunctionDeclaration[264,328]
    id: Identifier[273,282] name="countDown"
    params: Identifier[283,284] name="n"
    body: BlockStatement[286,328]
      body[0]: ExpressionStatement[289,293]
        expression: UpdateExpression[289,292] operator="--"
          argument: Identifier[289,290] name="n"
      body[1]: WhileStatement[295,326]
        test: BinaryExpression[302,307] operator=">"
          left: Identifier[302,303] name="n"
          right: Literal[306,307] value=0 raw="0"
        body: ExpressionStatement[309,326]
          expression: CallExpression[309,325]
            callee: MemberExpression[309,320]
              object: Identifier[309,316] name="console"
              property: Identifier[317,320] name="log"
            arguments: UpdateExpression[321,324] operator="--"
              argument: Identifier[321,322] name="n"
  body[3]: FunctionDeclaration[329,414]
    id: Identifier[338,347] name="lastFirst"
    params: Identifier[348,352] name="list"
    body: BlockStatement[354,414]
      body[0]: VariableDeclaration[357,377] kind="var"
        declarations: VariableDeclarator[361,376]
          id: Identifier[361,362] name="i"
          init: MemberExpression[365,376]
            object: Identifier[365,369] name="list"
            property: Identifier[370,376] name="length"
      body[1]: WhileStatement[379,412]
        test: UpdateExpression[386,389] operator="--"
          argument: Identifier[386,387] name="i"
        body: ExpressionStatement[391,412]
          expression: CallExpression[391,411]
            callee: MemberExpression[391,402]
              object: Identifier[391,398] name="console"
              property: Identifier[399,402] name="log"
            arguments: MemberExpression[403,410] computed
              object: Identifier[403,407] name="list"
              property: Identifier[408,409] name="i"
  body[4]: FunctionDeclaration[415,555]
    id: Identifier[424,437] name="countPositive"
    params: Identifier[438,442] name="list"
    body: BlockStatement[444,555]
      body[0]: VariableDeclaration[447,457] kind="var"
        declarations: VariableDeclarator[451,456]
          id: Identifier[451,452] name="n"
          init: Literal[455,456] value=0 raw="0"
      body[1]: WhileStatement[459,542]
        test: BinaryExpression[469,532] operator="<"
          left: Identifier[469,470] name="n"
          right: MemberExpression[475,532]
            object: CallExpression[475,525]
              callee: MemberExpression[475,486]
                object: Identifier[475,479] name="list"
                property: Identifier[480,486] name="filter"
              arguments: FunctionExpression[487,524]
                params: Identifier[497,498] name="x"
                body: BlockStatement[500,524]
                  body: ReturnStatement[505,520]
                    argument: BinaryExpression[512,519] operator=">"
                      left: UpdateExpression[512,515] operator="--"
                        argument: Identifier[512,513] name="x"
                      right: Literal[518,519] value=0 raw="0"
            property: Identifier[526,532] name="length"
        body: ExpressionStatement[538,542]
          expression: UpdateExpression[538,541] operator="++"
            argument: Identifier[538,539] name="n"
      body[2]: ReturnStatement[544,553]
        argument: Identifier[551,552] name="n"
  body[5]: ExpressionStatement[556,582]
    expression: CallExpression[556,581]
      callee: Identifier[556,560] name="each"
      arguments[0]: ArrayExpression[561,567]
        elements[0]: Literal[562,563] value=1 raw="1"
        elements[1]: Literal[565,566] value=2 raw="2"
      arguments[1]: MemberExpression[569,580]
        object: Identifier[569,576] name="console"
        property: Identifier[577,580] name="log"
  body[6]: ExpressionStatement[583,614]
    expression: CallExpression[583,613]
      callee: Identifier[583,592] name="eachOrOne"
      arguments[0]: ArrayExpression[593,599]
        elements[0]: Literal[594,595] value=3 raw="3"
        elements[1]: Literal[597,598] value=4 raw="4"
      arguments[1]: MemberExpression[601,612]
        object: Identifier[601,608] name="console"
        property: Identifier[609,612] name="log"
  body[7]: ExpressionStatement[615,641]
    expression: CallExpression[615,640]
      callee: Identifier[615,624] name="eachOrOne"
      arguments[0]: Literal[625,626] value=5 raw="5"
      arguments[1]: MemberExpression[628,639]
        object: Identifier[628,635] name="console"
        property: Identifier[636,639] name="log"
  body[8]: ExpressionStatement[642,655]
    expression: CallExpression[642,654]
      callee: Identifier[642,651] name="countDown"
      arguments: Literal[652,653] value=3 raw="3"
  body[9]: ExpressionStatement[656,674]
    expression: CallExpression[656,673]
      callee: Identifier[656,665] name="lastFirst"
      arguments: ArrayExpression[666,672]
        elements[0]: Literal[667,668] value=6 raw="6"
        elements[1]: Literal[670,671] value=7 raw="7"
  body[10]: ExpressionStatement[675,713]
    expression: CallExpression[675,712]
      callee: MemberExpression[675,686]
        object: Identifier[675,682] name="console"
        property: Identifier[683,686] name="log"
      arguments: CallExpression[687,711]
        callee: Identifier[687,700] name="countPositive"
        arguments: ArrayExpression[701,710]
          elements[0]: Literal[702,703] value=1 raw="1"
          elements[1]: Literal[705,706] value=0 raw="0"
          elements[2]: Literal[708,709] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function each(list, callback) {
  var i = 0;
  while (i < list.length) {
    callback(list[i++]);
  }
}
function eachOrOne(value, callback) {
  if (Array.isArray(value)) {
    var i = 0;
    while (i < value.length) {
      callback(value[i++]);
    }
  } else callback(value);
}
function countDown(n) {
  n--;
  while (n > 0) console.log(n--);
}
function lastFirst(list) {
  var i = list.length;
  while (i--) console.log(list[i]);
}
function countPositive(list) {
  var n = 0;
  while (
    n <
      list.filter(
        function(x) {
          return x-- > 0;
        }
      )
        .length
  ) n++;
  return n;
}
each([1, 2], console.log);
eachOrOne([3, 4], console.log);
eachOrOne(5, console.log);
countDown(3);
lastFirst([6, 7]);
console.log(countPositive([1, 0, 2]));
```

## prints {"mode":"minify"}: code

```
function each(list,callback){var i=0;while(i<list.length){callback(list[i++])}}function eachOrOne(value,callback){if(Array.isArray(value)){var i=0;while(i<value.length){callback(value[i++])}}else callback(value)}function countDown(n){n--;while(n>0)console.log(n--)}function lastFirst(list){var i=list.length;while(i--)console.log(list[i])}function countPositive(list){var n=0;while(n<list.filter(function(x){return x-- >0}).length)n++;return n}each([1,2],console.log);eachOrOne([3,4],console.log);eachOrOne(5,console.log);countDown(3);lastFirst([6,7]);console.log(countPositive([1,0,2]));
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function each(l,n){for(var i=0;i<l.length;)n(l[i++])}function eachOrOne(l,n){if(Array.isArray(l))for(var i=0;i<l.length;)n(l[i++]);else n(l)}function countDown(l){l--;while(l>0)console.log(l--)}function lastFirst(l){var n=l.length;while(n--)console.log(l[n])}function countPositive(l){for(var n=0;n<l.filter(function(l){return l-- >0}).length;)n++;return n}each([1,2],console.log),eachOrOne([3,4],console.log),eachOrOne(5,console.log),countDown(3),lastFirst([6,7]),console.log(countPositive([1,0,2]));
```

## prints {"mode":"copy"}: code

```
function each(list, callback) {
	var i = 0;
	while (i < list.length) {
		callback(list[i++]);
	}
}
function eachOrOne(value, callback) {
	if (Array.isArray(value)) {
		var i = 0;
		while (i < value.length) {
			callback(value[i++]);
		}
	} else callback(value);
}
function countDown(n) {
	n--;
	while (n > 0) console.log(n--);
}
function lastFirst(list) {
	var i = list.length;
	while (i--) console.log(list[i]);
}
function countPositive(list) {
	var n = 0;
	while (
		n <
		list.filter(function (x) {
			return x-- > 0;
		}).length
	)
		n++;
	return n;
}
each([1, 2], console.log);
eachOrOne([3, 4], console.log);
eachOrOne(5, console.log);
countDown(3);
lastFirst([6, 7]);
console.log(countPositive([1, 0, 2]));

```
