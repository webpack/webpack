## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] name[17,21] )[21,22] {[23,24] try[26,29] {[30,31] ([34,35] function[35,43] ([44,45] )[45,46] {[47,48] var[52,55] name[56,60] =[61,62] name[63,67] ;[67,68] if[72,74] ([75,76] name[76,80] )[80,81] name[82,89] .[89,90] name[90,93] ([93,94] string[94,96|95,95]="" +/-[97,98] name[99,103] ,[103,104] name[105,109] ,[109,110] name[111,115] )[115,116] ;[116,117] function[121,129] name[130,134] ([134,135] )[135,136] {[137,138] }[138,139] }[142,143] )[143,144] ([144,145] )[145,146] ;[146,147] name[150,157] .[157,158] name[158,161] ([161,162] string[162,169|163,168]="after" )[169,170] ;[170,171] }[173,174] catch[175,180] ([181,182] name[182,187] )[187,188] {[189,190] name[193,200] .[200,201] name[201,204] ([204,205] name[205,210] )[210,211] ;[211,212] }[214,215] }[216,217] name[218,225] ([225,226] num[226,227] )[227,228] ;[228,229] name[230,237] ([237,238] num[238,239] )[239,240] ;[240,241] function[242,250] name[251,257] ([257,258] name[258,262] )[262,263] {[264,265] name[267,270] name[271,276] =[277,278] name[279,283] ;[283,284] {[286,287] name[290,293] name[294,299] =[300,301] num[302,303] ;[303,304] ([307,308] function[308,316] ([317,318] )[318,319] {[320,321] function[325,333] name[334,338] ([338,339] )[339,340] {[341,342] }[342,343] for[347,350] ([351,352] var[352,355] name[356,360] =[361,362] num[363,364] ;[364,365] name[366,370] </>/<=/>=[371,372] name[373,377] ;[377,378] name[379,383] ++/--[383,385] )[385,386] name[387,394] .[394,395] name[395,398] ([398,399] name[399,403] )[403,404] ;[404,405] }[408,409] )[409,410] ([410,411] )[411,412] ;[412,413] name[416,423] .[423,424] name[424,427] ([427,428] ([428,429] )[429,430] =>[431,433] name[434,439] )[439,440] ;[440,441] }[443,444] name[446,453] .[453,454] name[454,457] ([457,458] name[458,463] ,[463,464] name[465,470] )[470,471] ;[471,472] }[473,474] name[475,481] ([481,482] num[482,483] )[483,484] ;[484,485] name[486,492] ([492,493] num[493,494] )[494,495] ;[495,496] function[497,505] name[506,510] ([510,511] name[511,515] )[515,516] {[517,518] ([520,521] function[521,529] ([530,531] )[531,532] {[533,534] var[537,540] name[541,545] =[546,547] name[548,552] ;[552,553] if[556,558] ([559,560] name[560,564] )[564,565] name[566,573] .[573,574] name[574,577] ([577,578] string[578,580|579,579]="" +/-[581,582] name[583,587] ,[587,588] name[589,593] ,[593,594] name[595,599] )[599,600] ;[600,601] function[604,612] name[613,617] ([617,618] )[618,619] {[620,621] }[621,622] }[624,625] )[625,626] ([626,627] )[627,628] ;[628,629] name[631,638] .[638,639] name[639,642] ([642,643] string[643,650|644,649]="after" )[650,651] ;[651,652] }[653,654] name[655,659] ([659,660] num[660,661] )[661,662] ;[662,663] name[664,668] ([668,669] num[669,670] )[670,671] ;[671,672] ([673,674] function[674,682] ([683,684] )[684,685] {[686,687] var[689,692] name[693,697] =[698,699] num[700,701] ;[701,702] if[704,706] ([707,708] name[708,718] .[718,719] name[719,726] )[726,727] name[728,732] =[733,734] num[735,736] ;[736,737] name[739,746] .[746,747] name[747,750] ([750,751] string[751,753|752,752]="" +/-[754,755] name[756,760] ,[760,761] name[762,766] )[766,767] ;[767,768] function[770,778] name[779,783] ([783,784] )[784,785] {[786,787] }[787,788] }[789,790] )[790,791] ([791,792] )[792,793] ;[793,794] end=795
```

## parses: tree

```
Program[0,795] sourceType="module"
  body[0]: FunctionDeclaration[0,217]
    id: Identifier[9,16] name="guarded"
    params: Identifier[17,21] name="item"
    body: BlockStatement[23,217]
      body: TryStatement[26,215]
        block: BlockStatement[30,174]
          body[0]: ExpressionStatement[34,147]
            expression: CallExpression[34,146]
              callee: FunctionExpression[35,143]
                body: BlockStatement[47,143]
                  body[0]: VariableDeclaration[52,68] kind="var"
                    declarations: VariableDeclarator[56,67]
                      id: Identifier[56,60] name="read"
                      init: Identifier[63,67] name="item"
                  body[1]: IfStatement[72,117]
                    test: Identifier[76,80] name="item"
                    consequent: ExpressionStatement[82,117]
                      expression: CallExpression[82,116]
                        callee: MemberExpression[82,93]
                          object: Identifier[82,89] name="console"
                          property: Identifier[90,93] name="log"
                        arguments[0]: BinaryExpression[94,103] operator="+"
                          left: Literal[94,96] raw="\"\""
                          right: Identifier[99,103] name="read"
                        arguments[1]: Identifier[105,109] name="item"
                        arguments[2]: Identifier[111,115] name="item"
                  body[2]: FunctionDeclaration[121,139]
                    id: Identifier[130,134] name="read"
                    body: BlockStatement[137,139]
          body[1]: ExpressionStatement[150,171]
            expression: CallExpression[150,170]
              callee: MemberExpression[150,161]
                object: Identifier[150,157] name="console"
                property: Identifier[158,161] name="log"
              arguments: Literal[162,169] value="after" raw="\"after\""
        handler: CatchClause[175,215]
          param: Identifier[182,187] name="error"
          body: BlockStatement[189,215]
            body: ExpressionStatement[193,212]
              expression: CallExpression[193,211]
                callee: MemberExpression[193,204]
                  object: Identifier[193,200] name="console"
                  property: Identifier[201,204] name="log"
                arguments: Identifier[205,210] name="error"
  body[1]: ExpressionStatement[218,229]
    expression: CallExpression[218,228]
      callee: Identifier[218,225] name="guarded"
      arguments: Literal[226,227] value=1 raw="1"
  body[2]: ExpressionStatement[230,241]
    expression: CallExpression[230,240]
      callee: Identifier[230,237] name="guarded"
      arguments: Literal[238,239] value=0 raw="0"
  body[3]: FunctionDeclaration[242,474]
    id: Identifier[251,257] name="scoped"
    params: Identifier[258,262] name="item"
    body: BlockStatement[264,474]
      body[0]: VariableDeclaration[267,284] kind="let"
        declarations: VariableDeclarator[271,283]
          id: Identifier[271,276] name="outer"
          init: Identifier[279,283] name="item"
      body[1]: BlockStatement[286,444]
        body[0]: VariableDeclaration[290,304] kind="let"
          declarations: VariableDeclarator[294,303]
            id: Identifier[294,299] name="outer"
            init: Literal[302,303] value=1 raw="1"
        body[1]: ExpressionStatement[307,413]
          expression: CallExpression[307,412]
            callee: FunctionExpression[308,409]
              body: BlockStatement[320,409]
                body[0]: FunctionDeclaration[325,343]
                  id: Identifier[334,338] name="read"
                  body: BlockStatement[341,343]
                body[1]: ForStatement[347,405]
                  init: VariableDeclaration[352,364] kind="var"
                    declarations: VariableDeclarator[356,364]
                      id: Identifier[356,360] name="read"
                      init: Literal[363,364] value=0 raw="0"
                  test: BinaryExpression[366,377] operator="<"
                    left: Identifier[366,370] name="read"
                    right: Identifier[373,377] name="item"
                  update: UpdateExpression[379,385] operator="++"
                    argument: Identifier[379,383] name="read"
                  body: ExpressionStatement[387,405]
                    expression: CallExpression[387,404]
                      callee: MemberExpression[387,398]
                        object: Identifier[387,394] name="console"
                        property: Identifier[395,398] name="log"
                      arguments: Identifier[399,403] name="read"
        body[2]: ExpressionStatement[416,441]
          expression: CallExpression[416,440]
            callee: MemberExpression[416,427]
              object: Identifier[416,423] name="console"
              property: Identifier[424,427] name="log"
            arguments: ArrowFunctionExpression[428,439] expression
              body: Identifier[434,439] name="outer"
      body[2]: ExpressionStatement[446,472]
        expression: CallExpression[446,471]
          callee: MemberExpression[446,457]
            object: Identifier[446,453] name="console"
            property: Identifier[454,457] name="log"
          arguments[0]: Identifier[458,463] name="outer"
          arguments[1]: Identifier[465,470] name="outer"
  body[4]: ExpressionStatement[475,485]
    expression: CallExpression[475,484]
      callee: Identifier[475,481] name="scoped"
      arguments: Literal[482,483] value=2 raw="2"
  body[5]: ExpressionStatement[486,496]
    expression: CallExpression[486,495]
      callee: Identifier[486,492] name="scoped"
      arguments: Literal[493,494] value=3 raw="3"
  body[6]: FunctionDeclaration[497,654]
    id: Identifier[506,510] name="held"
    params: Identifier[511,515] name="item"
    body: BlockStatement[517,654]
      body[0]: ExpressionStatement[520,629]
        expression: CallExpression[520,628]
          callee: FunctionExpression[521,625]
            body: BlockStatement[533,625]
              body[0]: VariableDeclaration[537,553] kind="var"
                declarations: VariableDeclarator[541,552]
                  id: Identifier[541,545] name="read"
                  init: Identifier[548,552] name="item"
              body[1]: IfStatement[556,601]
                test: Identifier[560,564] name="item"
                consequent: ExpressionStatement[566,601]
                  expression: CallExpression[566,600]
                    callee: MemberExpression[566,577]
                      object: Identifier[566,573] name="console"
                      property: Identifier[574,577] name="log"
                    arguments[0]: BinaryExpression[578,587] operator="+"
                      left: Literal[578,580] raw="\"\""
                      right: Identifier[583,587] name="read"
                    arguments[1]: Identifier[589,593] name="item"
                    arguments[2]: Identifier[595,599] name="item"
              body[2]: FunctionDeclaration[604,622]
                id: Identifier[613,617] name="read"
                body: BlockStatement[620,622]
      body[1]: ExpressionStatement[631,652]
        expression: CallExpression[631,651]
          callee: MemberExpression[631,642]
            object: Identifier[631,638] name="console"
            property: Identifier[639,642] name="log"
          arguments: Literal[643,650] value="after" raw="\"after\""
  body[7]: ExpressionStatement[655,663]
    expression: CallExpression[655,662]
      callee: Identifier[655,659] name="held"
      arguments: Literal[660,661] value=1 raw="1"
  body[8]: ExpressionStatement[664,672]
    expression: CallExpression[664,671]
      callee: Identifier[664,668] name="held"
      arguments: Literal[669,670] value=0 raw="0"
  body[9]: ExpressionStatement[673,794]
    expression: CallExpression[673,793]
      callee: FunctionExpression[674,790]
        body: BlockStatement[686,790]
          body[0]: VariableDeclaration[689,702] kind="var"
            declarations: VariableDeclarator[693,701]
              id: Identifier[693,697] name="read"
              init: Literal[700,701] value=1 raw="1"
          body[1]: IfStatement[704,737]
            test: MemberExpression[708,726]
              object: Identifier[708,718] name="globalThis"
              property: Identifier[719,726] name="missing"
            consequent: ExpressionStatement[728,737]
              expression: AssignmentExpression[728,736] operator="="
                left: Identifier[728,732] name="read"
                right: Literal[735,736] value=2 raw="2"
          body[2]: ExpressionStatement[739,768]
            expression: CallExpression[739,767]
              callee: MemberExpression[739,750]
                object: Identifier[739,746] name="console"
                property: Identifier[747,750] name="log"
              arguments[0]: BinaryExpression[751,760] operator="+"
                left: Literal[751,753] raw="\"\""
                right: Identifier[756,760] name="read"
              arguments[1]: Identifier[762,766] name="read"
          body[3]: FunctionDeclaration[770,788]
            id: Identifier[779,783] name="read"
            body: BlockStatement[786,788]
```

## prints {"mode":"beautify"}: code

```
function guarded(item) {
  try {
    (
      function () {
        var read = item;
        if (item) console.log("" + read, item, item);
        function read() {}
      }
    )();
    console.log("after");
  } catch (error) {
    console.log(error);
  }
}
guarded(1);
guarded(0);
function scoped(item) {
  let outer = item;
  {
    let outer = 1;
    (
      function () {
        function read() {}
        for (var read = 0; read < item; read++) console.log(read);
      }
    )();
    console.log(() => outer);
  }
  console.log(outer, outer);
}
scoped(2);
scoped(3);
function held(item) {
  (
    function () {
      var read = item;
      if (item) console.log("" + read, item, item);
      function read() {}
    }
  )();
  console.log("after");
}
held(1);
held(0);
(
  function () {
    var read = 1;
    if (globalThis.missing) read = 2;
    console.log("" + read, read);
    function read() {}
  }
)();
```

## prints {"mode":"minify"}: code

```
function guarded(item){try{(function(){var read=item;if(item)console.log(""+read,item,item);function read(){}})();console.log("after")}catch(error){console.log(error)}}guarded(1);guarded(0);function scoped(item){let outer=item;{let outer=1;(function(){function read(){}for(var read=0;read<item;read++)console.log(read)})();console.log(()=>outer)}console.log(outer,outer)}scoped(2);scoped(3);function held(item){(function(){var read=item;if(item)console.log(""+read,item,item);function read(){}})();console.log("after")}held(1);held(0);(function(){var read=1;if(globalThis.missing)read=2;console.log(""+read,read);function read(){}})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function guarded(item){try{!function(){var read=item;item&&console.log(""+read,item,item);function read(){}}(),console.log("after")}catch(error){console.log(error)}}guarded(1),guarded(0);function scoped(item){!function(){function read(){}for(var read=0;read<item;read++)console.log(read)}(),console.log(()=>1),console.log(item,item)}scoped(2),scoped(3);function held(item){var read=item;item&&console.log(""+read,item,item);function read(){}console.log("after")}held(1),held(0),function(){var read=1;if(globalThis.missing)read=2;console.log(""+read,read);function read(){}}();
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function guarded(e){try{!function(){var o=e;e&&console.log(""+o,e,e);function o(){}}(),console.log("after")}catch(e){console.log(e)}}guarded(1),guarded(0);function scoped(e){!function(){function o(){}for(var o=0;o<e;o++)console.log(o)}(),console.log(()=>1),console.log(e,e)}scoped(2),scoped(3);function held(e){var o=e;e&&console.log(""+o,e,e);function o(){}console.log("after")}held(1),held(0),function(){var e=1;if(globalThis.missing)e=2;console.log(""+e,e);function e(){}}();
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function guarded(item){try{!function(){var read=item;item&&console.log(""+read,item,item);function read(){}}(),console.log("after")}catch(error){console.log(error)}}guarded(1),guarded(0);function scoped(item){!function(){function read(){}for(var read=0;read<item;read++)console.log(read)}(),console.log(()=>1),console.log(item,item)}scoped(2),scoped(3);function held(item){var read=item;item&&console.log(""+read,item,item);function read(){}console.log("after")}held(1),held(0);var read=1;if(globalThis.missing)read=2;console.log(""+read,read);function read(){}
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
function e(e){try{!function(){var o=e;e&&console.log(""+o,e,e);function o(){}}(),console.log("after")}catch(e){console.log(e)}}e(1),e(0);function o(e){!function(){function o(){}for(var o=0;o<e;o++)console.log(o)}(),console.log(()=>1),console.log(e,e)}o(2),o(3);function r(e){var o=e;e&&console.log(""+o,e,e);function o(){}console.log("after")}r(1),r(0);var t=1;if(globalThis.missing)t=2;console.log(""+t,t);function t(){}
```

## prints {"mode":"copy"}: code

```
function guarded(item) {
	try {
		(function () {
			var read = item;
			if (item) console.log("" + read, item, item);
			function read() {}
		})();
		console.log("after");
	} catch (error) {
		console.log(error);
	}
}
guarded(1);
guarded(0);
function scoped(item) {
	let outer = item;
	{
		let outer = 1;
		(function () {
			function read() {}
			for (var read = 0; read < item; read++) console.log(read);
		})();
		console.log(() => outer);
	}
	console.log(outer, outer);
}
scoped(2);
scoped(3);
function held(item) {
	(function () {
		var read = item;
		if (item) console.log("" + read, item, item);
		function read() {}
	})();
	console.log("after");
}
held(1);
held(0);
(function () {
	var read = 1;
	if (globalThis.missing) read = 2;
	console.log("" + read, read);
	function read() {}
})();

```

## prints {"mode":"minify","sourceType":"module","compress":{},"mangle":false}: code

```
function guarded(item){try{!function(){var read=item;item&&console.log(""+read,item,item);function read(){}}(),console.log("after")}catch(error){console.log(error)}}guarded(1),guarded(0);function scoped(item){!function(){function read(){}for(var read=0;read<item;read++)console.log(read)}(),console.log(()=>1),console.log(item,item)}scoped(2),scoped(3);function held(item){var read=item;item&&console.log(""+read,item,item);function read(){}console.log("after")}held(1),held(0),function(){var read=1;if(globalThis.missing)read=2;console.log(""+read,read);function read(){}}();
```
