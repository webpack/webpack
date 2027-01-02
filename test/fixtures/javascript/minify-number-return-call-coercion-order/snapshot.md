## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] const[16,21] name[22,27] =[28,29] [[30,31] ][31,32] ;[32,33] function[35,43] name[44,51] ([51,52] name[52,57] =[58,59] ([60,61] name[61,66] .[66,67] name[67,71] ([71,72] string[72,81|73,80]="default" )[81,82] ,[82,83] num[84,85] )[85,86] )[86,87] {[88,89] return[90,96] name[97,102] *[103,104] num[105,106] ;[106,107] }[108,109] function[111,119] name[120,125] ([125,126] )[126,127] {[128,129] return[130,136] num[137,138] ;[138,139] }[140,141] const[143,148] name[149,157] =[158,159] {[160,161] name[164,167] name[168,173] ([173,174] )[174,175] {[176,177] name[181,186] .[186,187] name[187,191] ([191,192] string[192,197|193,196]="get" )[197,198] ;[198,199] return[203,209] {[210,211] name[212,219] :[219,220] function[221,229] ([230,231] )[231,232] {[233,234] name[235,240] .[240,241] name[241,245] ([245,246] string[246,255|247,254]="convert" )[255,256] ;[256,257] return[258,264] num[265,266] ;[266,267] }[268,269] }[270,271] ;[271,272] }[275,276] }[278,279] ;[279,280] name[282,289] .[289,290] name[290,293] ([293,294] name[294,301] ([301,302] name[302,310] .[310,311] name[311,316] )[316,317] ==/!=/===/!==[318,321] name[322,327] ([327,328] name[328,333] .[333,334] name[334,338] ([338,339] string[339,346|340,345]="right" )[346,347] )[347,348] ,[348,349] name[350,355] .[355,356] name[356,360] ([360,361] string[361,364|362,363]="," )[364,365] )[365,366] ;[366,367] name[369,374] .[374,375] name[375,381] =[382,383] num[384,385] ;[385,386] name[388,395] .[395,396] name[396,399] ([399,400] name[400,407] ([407,408] name[408,417] )[417,418] ==/!=/===/!==[419,422] name[423,428] ([428,429] name[429,434] .[434,435] name[435,439] ([439,440] string[440,447|441,446]="right" )[447,448] )[448,449] ,[449,450] name[451,456] .[456,457] name[457,461] ([461,462] string[462,465|463,464]="," )[465,466] )[466,467] ;[467,468] name[470,475] .[475,476] name[476,482] =[483,484] num[485,486] ;[486,487] try[489,492] {[493,494] name[497,504] .[504,505] name[505,508] ([508,509] name[509,516] ([516,517] {[517,518] name[519,526] :[526,527] function[528,536] ([537,538] )[538,539] {[540,541] name[542,547] .[547,548] name[548,552] ([552,553] string[553,561|554,560]="bigint" )[561,562] ;[562,563] return[564,570] num[571,573]=2n ;[573,574] }[575,576] }[577,578] )[578,579] ==/!=/===/!==[580,583] name[584,589] ([589,590] name[590,595] .[595,596] name[596,600] ([600,601] string[601,612|602,611]="unreached" )[612,613] )[613,614] )[614,615] ;[615,616] }[618,619] catch[620,625] ([626,627] name[627,632] )[632,633] {[634,635] name[636,643] .[643,644] name[644,647] ([647,648] name[648,653] .[653,654] name[654,658] ,[658,659] name[660,665] .[665,666] name[666,670] ([670,671] string[671,674|672,673]="," )[674,675] )[675,676] ;[676,677] }[678,679] name[681,686] .[686,687] name[687,693] =[694,695] num[696,697] ;[697,698] try[700,703] {[704,705] name[708,715] .[715,716] name[716,719] ([719,720] name[720,727] ([727,728] {[728,729] name[730,737] :[737,738] function[739,747] ([748,749] )[749,750] {[751,752] name[753,758] .[758,759] name[759,763] ([763,764] string[764,772|765,771]="symbol" )[772,773] ;[773,774] return[775,781] name[782,788] ([788,789] )[789,790] ;[790,791] }[792,793] }[794,795] )[795,796] ==/!=/===/!==[797,800] name[801,806] ([806,807] name[807,812] .[812,813] name[813,817] ([817,818] string[818,829|819,828]="unreached" )[829,830] )[830,831] )[831,832] ;[832,833] }[835,836] catch[837,842] ([843,844] name[844,849] )[849,850] {[851,852] name[853,860] .[860,861] name[861,864] ([864,865] name[865,870] .[870,871] name[871,875] ,[875,876] name[877,882] .[882,883] name[883,887] ([887,888] string[888,891|889,890]="," )[891,892] )[892,893] ;[893,894] }[895,896] }[897,898] )[898,899] ([899,900] )[900,901] ;[901,902] end=903
```

## parses: tree

```
Program[0,903] sourceType="module"
  body: ExpressionStatement[0,902]
    expression: CallExpression[0,901]
      callee: FunctionExpression[1,898]
        body: BlockStatement[13,898]
          body[0]: VariableDeclaration[16,33] kind="const"
            declarations: VariableDeclarator[22,32]
              id: Identifier[22,27] name="order"
              init: ArrayExpression[30,32]
          body[1]: FunctionDeclaration[35,109]
            id: Identifier[44,51] name="numeric"
            params: AssignmentPattern[52,86]
              left: Identifier[52,57] name="value"
              right: SequenceExpression[61,85]
                expressions[0]: CallExpression[61,82]
                  callee: MemberExpression[61,71]
                    object: Identifier[61,66] name="order"
                    property: Identifier[67,71] name="push"
                  arguments: Literal[72,81] value="default" raw="\"default\""
                expressions[1]: Literal[84,85] value=2 raw="2"
            body: BlockStatement[88,109]
              body: ReturnStatement[90,107]
                argument: BinaryExpression[97,106] operator="*"
                  left: Identifier[97,102] name="value"
                  right: Literal[105,106] value=1 raw="1"
          body[2]: FunctionDeclaration[111,141]
            id: Identifier[120,125] name="right"
            body: BlockStatement[128,141]
              body: ReturnStatement[130,139]
                argument: Literal[137,138] value=2 raw="2"
          body[3]: VariableDeclaration[143,280] kind="const"
            declarations: VariableDeclarator[149,279]
              id: Identifier[149,157] name="argument"
              init: ObjectExpression[160,279]
                properties: Property[164,276] kind="get"
                  key: Identifier[168,173] name="value"
                  value: FunctionExpression[173,276]
                    body: BlockStatement[176,276]
                      body[0]: ExpressionStatement[181,199]
                        expression: CallExpression[181,198]
                          callee: MemberExpression[181,191]
                            object: Identifier[181,186] name="order"
                            property: Identifier[187,191] name="push"
                          arguments: Literal[192,197] value="get" raw="\"get\""
                      body[1]: ReturnStatement[203,272]
                        argument: ObjectExpression[210,271]
                          properties: Property[212,269] kind="init"
                            key: Identifier[212,219] name="valueOf"
                            value: FunctionExpression[221,269]
                              body: BlockStatement[233,269]
                                body[0]: ExpressionStatement[235,257]
                                  expression: CallExpression[235,256]
                                    callee: MemberExpression[235,245]
                                      object: Identifier[235,240] name="order"
                                      property: Identifier[241,245] name="push"
                                    arguments: Literal[246,255] value="convert" raw="\"convert\""
                                body[1]: ReturnStatement[258,267]
                                  argument: Literal[265,266] value=2 raw="2"
          body[4]: ExpressionStatement[282,367]
            expression: CallExpression[282,366]
              callee: MemberExpression[282,293]
                object: Identifier[282,289] name="console"
                property: Identifier[290,293] name="log"
              arguments[0]: BinaryExpression[294,348] operator="==="
                left: CallExpression[294,317]
                  callee: Identifier[294,301] name="numeric"
                  arguments: MemberExpression[302,316]
                    object: Identifier[302,310] name="argument"
                    property: Identifier[311,316] name="value"
                right: CallExpression[322,348]
                  callee: Identifier[322,327] name="right"
                  arguments: CallExpression[328,347]
                    callee: MemberExpression[328,338]
                      object: Identifier[328,333] name="order"
                      property: Identifier[334,338] name="push"
                    arguments: Literal[339,346] value="right" raw="\"right\""
              arguments[1]: CallExpression[350,365]
                callee: MemberExpression[350,360]
                  object: Identifier[350,355] name="order"
                  property: Identifier[356,360] name="join"
                arguments: Literal[361,364] value="," raw="\",\""
          body[5]: ExpressionStatement[369,386]
            expression: AssignmentExpression[369,385] operator="="
              left: MemberExpression[369,381]
                object: Identifier[369,374] name="order"
                property: Identifier[375,381] name="length"
              right: Literal[384,385] value=0 raw="0"
          body[6]: ExpressionStatement[388,468]
            expression: CallExpression[388,467]
              callee: MemberExpression[388,399]
                object: Identifier[388,395] name="console"
                property: Identifier[396,399] name="log"
              arguments[0]: BinaryExpression[400,449] operator="==="
                left: CallExpression[400,418]
                  callee: Identifier[400,407] name="numeric"
                  arguments: Identifier[408,417] name="undefined"
                right: CallExpression[423,449]
                  callee: Identifier[423,428] name="right"
                  arguments: CallExpression[429,448]
                    callee: MemberExpression[429,439]
                      object: Identifier[429,434] name="order"
                      property: Identifier[435,439] name="push"
                    arguments: Literal[440,447] value="right" raw="\"right\""
              arguments[1]: CallExpression[451,466]
                callee: MemberExpression[451,461]
                  object: Identifier[451,456] name="order"
                  property: Identifier[457,461] name="join"
                arguments: Literal[462,465] value="," raw="\",\""
          body[7]: ExpressionStatement[470,487]
            expression: AssignmentExpression[470,486] operator="="
              left: MemberExpression[470,482]
                object: Identifier[470,475] name="order"
                property: Identifier[476,482] name="length"
              right: Literal[485,486] value=0 raw="0"
          body[8]: TryStatement[489,679]
            block: BlockStatement[493,619]
              body: ExpressionStatement[497,616]
                expression: CallExpression[497,615]
                  callee: MemberExpression[497,508]
                    object: Identifier[497,504] name="console"
                    property: Identifier[505,508] name="log"
                  arguments: BinaryExpression[509,614] operator="==="
                    left: CallExpression[509,579]
                      callee: Identifier[509,516] name="numeric"
                      arguments: ObjectExpression[517,578]
                        properties: Property[519,576] kind="init"
                          key: Identifier[519,526] name="valueOf"
                          value: FunctionExpression[528,576]
                            body: BlockStatement[540,576]
                              body[0]: ExpressionStatement[542,563]
                                expression: CallExpression[542,562]
                                  callee: MemberExpression[542,552]
                                    object: Identifier[542,547] name="order"
                                    property: Identifier[548,552] name="push"
                                  arguments: Literal[553,561] value="bigint" raw="\"bigint\""
                              body[1]: ReturnStatement[564,574]
                                argument: Literal[571,573] value=2n raw="2n"
                    right: CallExpression[584,614]
                      callee: Identifier[584,589] name="right"
                      arguments: CallExpression[590,613]
                        callee: MemberExpression[590,600]
                          object: Identifier[590,595] name="order"
                          property: Identifier[596,600] name="push"
                        arguments: Literal[601,612] value="unreached" raw="\"unreached\""
            handler: CatchClause[620,679]
              param: Identifier[627,632] name="error"
              body: BlockStatement[634,679]
                body: ExpressionStatement[636,677]
                  expression: CallExpression[636,676]
                    callee: MemberExpression[636,647]
                      object: Identifier[636,643] name="console"
                      property: Identifier[644,647] name="log"
                    arguments[0]: MemberExpression[648,658]
                      object: Identifier[648,653] name="error"
                      property: Identifier[654,658] name="name"
                    arguments[1]: CallExpression[660,675]
                      callee: MemberExpression[660,670]
                        object: Identifier[660,665] name="order"
                        property: Identifier[666,670] name="join"
                      arguments: Literal[671,674] value="," raw="\",\""
          body[9]: ExpressionStatement[681,698]
            expression: AssignmentExpression[681,697] operator="="
              left: MemberExpression[681,693]
                object: Identifier[681,686] name="order"
                property: Identifier[687,693] name="length"
              right: Literal[696,697] value=0 raw="0"
          body[10]: TryStatement[700,896]
            block: BlockStatement[704,836]
              body: ExpressionStatement[708,833]
                expression: CallExpression[708,832]
                  callee: MemberExpression[708,719]
                    object: Identifier[708,715] name="console"
                    property: Identifier[716,719] name="log"
                  arguments: BinaryExpression[720,831] operator="==="
                    left: CallExpression[720,796]
                      callee: Identifier[720,727] name="numeric"
                      arguments: ObjectExpression[728,795]
                        properties: Property[730,793] kind="init"
                          key: Identifier[730,737] name="valueOf"
                          value: FunctionExpression[739,793]
                            body: BlockStatement[751,793]
                              body[0]: ExpressionStatement[753,774]
                                expression: CallExpression[753,773]
                                  callee: MemberExpression[753,763]
                                    object: Identifier[753,758] name="order"
                                    property: Identifier[759,763] name="push"
                                  arguments: Literal[764,772] value="symbol" raw="\"symbol\""
                              body[1]: ReturnStatement[775,791]
                                argument: CallExpression[782,790]
                                  callee: Identifier[782,788] name="Symbol"
                    right: CallExpression[801,831]
                      callee: Identifier[801,806] name="right"
                      arguments: CallExpression[807,830]
                        callee: MemberExpression[807,817]
                          object: Identifier[807,812] name="order"
                          property: Identifier[813,817] name="push"
                        arguments: Literal[818,829] value="unreached" raw="\"unreached\""
            handler: CatchClause[837,896]
              param: Identifier[844,849] name="error"
              body: BlockStatement[851,896]
                body: ExpressionStatement[853,894]
                  expression: CallExpression[853,893]
                    callee: MemberExpression[853,864]
                      object: Identifier[853,860] name="console"
                      property: Identifier[861,864] name="log"
                    arguments[0]: MemberExpression[865,875]
                      object: Identifier[865,870] name="error"
                      property: Identifier[871,875] name="name"
                    arguments[1]: CallExpression[877,892]
                      callee: MemberExpression[877,887]
                        object: Identifier[877,882] name="order"
                        property: Identifier[883,887] name="join"
                      arguments: Literal[888,891] value="," raw="\",\""
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    const order = [];
    function numeric(value = (order.push("default"), 2)) {
      return value * 1;
    }
    function right() {
      return 2;
    }
    const argument = {
      get value() {
        order.push("get");
        return {
          valueOf: function () {
            order.push("convert");
            return 2;
          },
        };
      },
    };
    console.log(
      numeric(argument.value) === right(order.push("right")),
      order.join(",")
    );
    order.length = 0;
    console.log(
      numeric(undefined) === right(order.push("right")),
      order.join(",")
    );
    order.length = 0;
    try {
      console.log(
        numeric({
            valueOf: function () {
              order.push("bigint");
              return 2n;
            },
          }) ===
          right(order.push("unreached"))
      );
    } catch (error) {
      console.log(error.name, order.join(","));
    }
    order.length = 0;
    try {
      console.log(
        numeric({
            valueOf: function () {
              order.push("symbol");
              return Symbol();
            },
          }) ===
          right(order.push("unreached"))
      );
    } catch (error) {
      console.log(error.name, order.join(","));
    }
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){const order=[];function numeric(value=(order.push("default"),2)){return value*1}function right(){return 2}const argument={get value(){order.push("get");return{valueOf:function(){order.push("convert");return 2}}}};console.log(numeric(argument.value)===right(order.push("right")),order.join(","));order.length=0;console.log(numeric(undefined)===right(order.push("right")),order.join(","));order.length=0;try{console.log(numeric({valueOf:function(){order.push("bigint");return 2n}})===right(order.push("unreached")))}catch(error){console.log(error.name,order.join(","))}order.length=0;try{console.log(numeric({valueOf:function(){order.push("symbol");return Symbol()}})===right(order.push("unreached")))}catch(error){console.log(error.name,order.join(","))}})();
```

## prints {"mode":"minify","compress":{"inline":false,"collapse_vars":false,"reduce_funcs":false},"mangle":false,"ecma":2020}: code

```
!function(){let order=[];function numeric(value=(order.push(`default`),2)){return value*1}function right(){return 2}console.log(numeric({get value(){return order.push(`get`),{valueOf:function(){return order.push(`convert`),2}}}}.value)==right(order.push(`right`)),order.join(`,`)),order.length=0,console.log(numeric(void 0)==right(order.push(`right`)),order.join(`,`)),order.length=0;try{console.log(numeric({valueOf:function(){return order.push(`bigint`),2n}})==right(order.push(`unreached`)))}catch(error){console.log(error.name,order.join(`,`))}order.length=0;try{console.log(numeric({valueOf:function(){return order.push(`symbol`),Symbol()}})==right(order.push(`unreached`)))}catch(error){console.log(error.name,order.join(`,`))}}();
```

## prints {"mode":"minify","compress":{"inline":false,"collapse_vars":false,"reduce_funcs":false},"mangle":true,"ecma":2020}: code

```
!function(){let n=[];function o(o=(n.push(`default`),2)){return o*1}function e(){return 2}console.log(o({get value(){return n.push(`get`),{valueOf:function(){return n.push(`convert`),2}}}}.value)==e(n.push(`right`)),n.join(`,`)),n.length=0,console.log(o(void 0)==e(n.push(`right`)),n.join(`,`)),n.length=0;try{console.log(o({valueOf:function(){return n.push(`bigint`),2n}})==e(n.push(`unreached`)))}catch(o){console.log(o.name,n.join(`,`))}n.length=0;try{console.log(o({valueOf:function(){return n.push(`symbol`),Symbol()}})==e(n.push(`unreached`)))}catch(o){console.log(o.name,n.join(`,`))}}();
```

## prints {"mode":"copy"}: code

```
(function () {
	const order = [];
	function numeric(value = (order.push("default"), 2)) { return value * 1; }
	function right() { return 2; }
	const argument = {
		get value() {
			order.push("get");
			return { valueOf: function () { order.push("convert"); return 2; } };
		}
	};
	console.log(numeric(argument.value) === right(order.push("right")), order.join(","));
	order.length = 0;
	console.log(numeric(undefined) === right(order.push("right")), order.join(","));
	order.length = 0;
	try {
		console.log(numeric({ valueOf: function () { order.push("bigint"); return 2n; } }) === right(order.push("unreached")));
	} catch (error) { console.log(error.name, order.join(",")); }
	order.length = 0;
	try {
		console.log(numeric({ valueOf: function () { order.push("symbol"); return Symbol(); } }) === right(order.push("unreached")));
	} catch (error) { console.log(error.name, order.join(",")); }
})();

```
