## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] function[16,24] name[25,30] ([30,31] name[31,36] )[36,37] {[38,39] return[40,46] name[47,52] +/-[53,54] num[55,56] ;[56,57] }[58,59] function[61,69] name[70,76] ([76,77] name[77,81] ,[81,82] name[83,88] )[88,89] {[90,91] return[92,98] name[99,103] |[104,105] name[106,111] ;[111,112] }[113,114] function[116,124] name[125,136] ([136,137] name[137,142] )[142,143] {[144,145] if[146,148] ([149,150] name[150,155] )[155,156] return[157,163] num[164,165] ;[165,166] }[167,168] function[170,178] name[179,182] ([182,183] name[183,188] )[188,189] {[190,191] return[192,198] name[199,204] *[205,206] num[207,208] ;[208,209] }[210,211] function[213,221] name[222,228] ([228,229] name[229,234] )[234,235] {[236,237] return[238,244] name[245,250] *[251,252] num[253,254] ;[254,255] }[256,257] const[259,264] name[265,270] =[271,272] ([273,274] name[274,279] )[279,280] =>[281,283] +/-[284,285] name[285,290] ;[290,291] const[293,298] name[299,319] =[320,321] {[322,323] name[326,329] name[330,333] ([333,334] )[334,335] {[336,337] name[338,345] .[345,346] name[346,349] ([349,350] string[350,360|351,359]="read-nan" )[360,361] ;[361,362] return[363,369] name[370,378] ;[378,379] }[380,381] ,[381,382] name[385,388] name[389,393] ([393,394] )[394,395] {[396,397] name[398,405] .[405,406] name[406,409] ([409,410] string[410,421|411,420]="read-zero" )[421,422] ;[422,423] return[424,430] +/-[431,432] num[432,433] ;[433,434] }[435,436] }[438,439] ;[439,440] name[442,449] .[449,450] name[450,453] ([453,454] string[454,460|455,459]="plus" ,[460,461] name[462,467] ([467,468] string[468,471|469,470]="0" )[471,472] ==/!=/===/!==[473,476] num[477,478] )[478,479] ;[479,480] name[482,489] .[489,490] name[490,493] ([493,494] string[494,502|495,501]="bigint" ,[502,503] name[504,510] ([510,511] num[511,513]=1n ,[513,514] num[515,517]=0n )[517,518] ==/!=/===/!==[519,522] num[523,524] )[524,525] ;[525,526] name[528,535] .[535,536] name[536,539] ([539,540] string[540,553|541,552]="fallthrough" ,[553,554] name[555,566] ([566,567] false[567,572] )[572,573] ==/!=/===/!==[574,577] null[578,582] )[582,583] ;[583,584] name[586,593] .[593,594] name[594,597] ([597,598] string[598,603|599,602]="nan" ,[603,604] name[605,608] ([608,609] name[609,629] .[629,630] name[630,633] )[633,634] ==/!=/===/!==[635,638] num[639,640] ,[640,641] name[642,645] ([645,646] name[646,666] .[666,667] name[667,670] )[670,671] ==/!=/===/!==[672,675] num[676,677] )[677,678] ;[678,679] name[681,688] .[688,689] name[689,692] ([692,693] string[693,699|694,698]="zero" ,[699,700] name[701,707] ([707,708] name[708,728] .[728,729] name[729,733] )[733,734] ==/!=/===/!==[735,738] num[739,740] ,[740,741] num[742,743] /[744,745] name[746,752] ([752,753] name[753,773] .[773,774] name[774,778] )[778,779] ==/!=/===/!==[780,783] +/-[784,785] name[785,793] )[793,794] ;[794,795] name[797,804] .[804,805] name[805,808] ([808,809] string[809,816|810,815]="arrow" ,[816,817] name[818,823] ([823,824] string[824,827|825,826]="2" )[827,828] ==/!=/===/!==[829,832] num[833,834] )[834,835] ;[835,836] }[837,838] )[838,839] ([839,840] )[840,841] ;[841,842] end=843
```

## parses: tree

```
Program[0,843] sourceType="module"
  body: ExpressionStatement[0,842]
    expression: CallExpression[0,841]
      callee: FunctionExpression[1,838]
        body: BlockStatement[13,838]
          body[0]: FunctionDeclaration[16,59]
            id: Identifier[25,30] name="added"
            params: Identifier[31,36] name="value"
            body: BlockStatement[38,59]
              body: ReturnStatement[40,57]
                argument: BinaryExpression[47,56] operator="+"
                  left: Identifier[47,52] name="value"
                  right: Literal[55,56] value=0 raw="0"
          body[1]: FunctionDeclaration[61,114]
            id: Identifier[70,76] name="bigint"
            params[0]: Identifier[77,81] name="left"
            params[1]: Identifier[83,88] name="right"
            body: BlockStatement[90,114]
              body: ReturnStatement[92,112]
                argument: BinaryExpression[99,111] operator="|"
                  left: Identifier[99,103] name="left"
                  right: Identifier[106,111] name="right"
          body[2]: FunctionDeclaration[116,168]
            id: Identifier[125,136] name="fallthrough"
            params: Identifier[137,142] name="value"
            body: BlockStatement[144,168]
              body: IfStatement[146,166]
                test: Identifier[150,155] name="value"
                consequent: ReturnStatement[157,166]
                  argument: Literal[164,165] value=0 raw="0"
          body[3]: FunctionDeclaration[170,211]
            id: Identifier[179,182] name="nan"
            params: Identifier[183,188] name="value"
            body: BlockStatement[190,211]
              body: ReturnStatement[192,209]
                argument: BinaryExpression[199,208] operator="*"
                  left: Identifier[199,204] name="value"
                  right: Literal[207,208] value=0 raw="0"
          body[4]: FunctionDeclaration[213,257]
            id: Identifier[222,228] name="signed"
            params: Identifier[229,234] name="value"
            body: BlockStatement[236,257]
              body: ReturnStatement[238,255]
                argument: BinaryExpression[245,254] operator="*"
                  left: Identifier[245,250] name="value"
                  right: Literal[253,254] value=1 raw="1"
          body[5]: VariableDeclaration[259,291] kind="const"
            declarations: VariableDeclarator[265,290]
              id: Identifier[265,270] name="arrow"
              init: ArrowFunctionExpression[273,290] expression
                params: Identifier[274,279] name="value"
                body: UnaryExpression[284,290] prefix operator="+"
                  argument: Identifier[285,290] name="value"
          body[6]: VariableDeclaration[293,440] kind="const"
            declarations: VariableDeclarator[299,439]
              id: Identifier[299,319] name="argumentsFromGetters"
              init: ObjectExpression[322,439]
                properties[0]: Property[326,381] kind="get"
                  key: Identifier[330,333] name="nan"
                  value: FunctionExpression[333,381]
                    body: BlockStatement[336,381]
                      body[0]: ExpressionStatement[338,362]
                        expression: CallExpression[338,361]
                          callee: MemberExpression[338,349]
                            object: Identifier[338,345] name="console"
                            property: Identifier[346,349] name="log"
                          arguments: Literal[350,360] value="read-nan" raw="\"read-nan\""
                      body[1]: ReturnStatement[363,379]
                        argument: Identifier[370,378] name="Infinity"
                properties[1]: Property[385,436] kind="get"
                  key: Identifier[389,393] name="zero"
                  value: FunctionExpression[393,436]
                    body: BlockStatement[396,436]
                      body[0]: ExpressionStatement[398,423]
                        expression: CallExpression[398,422]
                          callee: MemberExpression[398,409]
                            object: Identifier[398,405] name="console"
                            property: Identifier[406,409] name="log"
                          arguments: Literal[410,421] value="read-zero" raw="\"read-zero\""
                      body[1]: ReturnStatement[424,434]
                        argument: UnaryExpression[431,433] prefix operator="-"
                          argument: Literal[432,433] value=0 raw="0"
          body[7]: ExpressionStatement[442,480]
            expression: CallExpression[442,479]
              callee: MemberExpression[442,453]
                object: Identifier[442,449] name="console"
                property: Identifier[450,453] name="log"
              arguments[0]: Literal[454,460] value="plus" raw="\"plus\""
              arguments[1]: BinaryExpression[462,478] operator="==="
                left: CallExpression[462,472]
                  callee: Identifier[462,467] name="added"
                  arguments: Literal[468,471] value="0" raw="\"0\""
                right: Literal[477,478] value=0 raw="0"
          body[8]: ExpressionStatement[482,526]
            expression: CallExpression[482,525]
              callee: MemberExpression[482,493]
                object: Identifier[482,489] name="console"
                property: Identifier[490,493] name="log"
              arguments[0]: Literal[494,502] value="bigint" raw="\"bigint\""
              arguments[1]: BinaryExpression[504,524] operator="==="
                left: CallExpression[504,518]
                  callee: Identifier[504,510] name="bigint"
                  arguments[0]: Literal[511,513] value=1n raw="1n"
                  arguments[1]: Literal[515,517] value=0n raw="0n"
                right: Literal[523,524] value=1 raw="1"
          body[9]: ExpressionStatement[528,584]
            expression: CallExpression[528,583]
              callee: MemberExpression[528,539]
                object: Identifier[528,535] name="console"
                property: Identifier[536,539] name="log"
              arguments[0]: Literal[540,553] value="fallthrough" raw="\"fallthrough\""
              arguments[1]: BinaryExpression[555,582] operator="==="
                left: CallExpression[555,573]
                  callee: Identifier[555,566] name="fallthrough"
                  arguments: Literal[567,572] value=false raw="false"
                right: Literal[578,582] raw="null"
          body[10]: ExpressionStatement[586,679]
            expression: CallExpression[586,678]
              callee: MemberExpression[586,597]
                object: Identifier[586,593] name="console"
                property: Identifier[594,597] name="log"
              arguments[0]: Literal[598,603] value="nan" raw="\"nan\""
              arguments[1]: BinaryExpression[605,640] operator="==="
                left: CallExpression[605,634]
                  callee: Identifier[605,608] name="nan"
                  arguments: MemberExpression[609,633]
                    object: Identifier[609,629] name="argumentsFromGetters"
                    property: Identifier[630,633] name="nan"
                right: Literal[639,640] value=0 raw="0"
              arguments[2]: BinaryExpression[642,677] operator="!=="
                left: CallExpression[642,671]
                  callee: Identifier[642,645] name="nan"
                  arguments: MemberExpression[646,670]
                    object: Identifier[646,666] name="argumentsFromGetters"
                    property: Identifier[667,670] name="nan"
                right: Literal[676,677] value=0 raw="0"
          body[11]: ExpressionStatement[681,795]
            expression: CallExpression[681,794]
              callee: MemberExpression[681,692]
                object: Identifier[681,688] name="console"
                property: Identifier[689,692] name="log"
              arguments[0]: Literal[693,699] value="zero" raw="\"zero\""
              arguments[1]: BinaryExpression[701,740] operator="==="
                left: CallExpression[701,734]
                  callee: Identifier[701,707] name="signed"
                  arguments: MemberExpression[708,733]
                    object: Identifier[708,728] name="argumentsFromGetters"
                    property: Identifier[729,733] name="zero"
                right: Literal[739,740] value=0 raw="0"
              arguments[2]: BinaryExpression[742,793] operator="==="
                left: BinaryExpression[742,779] operator="/"
                  left: Literal[742,743] value=1 raw="1"
                  right: CallExpression[746,779]
                    callee: Identifier[746,752] name="signed"
                    arguments: MemberExpression[753,778]
                      object: Identifier[753,773] name="argumentsFromGetters"
                      property: Identifier[774,778] name="zero"
                right: UnaryExpression[784,793] prefix operator="-"
                  argument: Identifier[785,793] name="Infinity"
          body[12]: ExpressionStatement[797,836]
            expression: CallExpression[797,835]
              callee: MemberExpression[797,808]
                object: Identifier[797,804] name="console"
                property: Identifier[805,808] name="log"
              arguments[0]: Literal[809,816] value="arrow" raw="\"arrow\""
              arguments[1]: BinaryExpression[818,834] operator="==="
                left: CallExpression[818,828]
                  callee: Identifier[818,823] name="arrow"
                  arguments: Literal[824,827] value="2" raw="\"2\""
                right: Literal[833,834] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    function added(value) {
      return value + 0;
    }
    function bigint(left, right) {
      return left | right;
    }
    function fallthrough(value) {
      if (value) return 0;
    }
    function nan(value) {
      return value * 0;
    }
    function signed(value) {
      return value * 1;
    }
    const arrow = (value) => +value;
    const argumentsFromGetters = {
      get nan() {
        console.log("read-nan");
        return Infinity;
      },
      get zero() {
        console.log("read-zero");
        return -0;
      },
    };
    console.log("plus", added("0") === 0);
    console.log("bigint", bigint(1n, 0n) === 1);
    console.log("fallthrough", fallthrough(false) === null);
    console.log(
      "nan",
      nan(argumentsFromGetters.nan) === 0,
      nan(argumentsFromGetters.nan) !== 0
    );
    console.log(
      "zero",
      signed(argumentsFromGetters.zero) === 0,
      1 / signed(argumentsFromGetters.zero) === -Infinity
    );
    console.log("arrow", arrow("2") === 2);
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){function added(value){return value+0}function bigint(left,right){return left|right}function fallthrough(value){if(value)return 0}function nan(value){return value*0}function signed(value){return value*1}const arrow=value=>+value;const argumentsFromGetters={get nan(){console.log("read-nan");return Infinity},get zero(){console.log("read-zero");return-0}};console.log("plus",added("0")===0);console.log("bigint",bigint(1n,0n)===1);console.log("fallthrough",fallthrough(false)===null);console.log("nan",nan(argumentsFromGetters.nan)===0,nan(argumentsFromGetters.nan)!==0);console.log("zero",signed(argumentsFromGetters.zero)===0,1/signed(argumentsFromGetters.zero)===-Infinity);console.log("arrow",arrow("2")===2)})();
```

## prints {"mode":"minify","compress":{"inline":false,"collapse_vars":false,"reduce_funcs":false},"mangle":false,"ecma":2020}: code

```
!function(){function added(value){return value+0}function bigint(left,right){return left|right}function fallthrough(value){if(value)return 0}function nan(value){return value*0}function signed(value){return value*1}let arrow=value=>+value,argumentsFromGetters={get nan(){return console.log(`read-nan`),1/0},get zero(){return console.log(`read-zero`),-0}};console.log(`plus`,added(`0`)===0);console.log(`bigint`,bigint(1n,0n)===1);console.log(`fallthrough`,fallthrough(!1)===null);console.log(`nan`,nan(argumentsFromGetters.nan)==0,nan(argumentsFromGetters.nan)!=0);console.log(`zero`,signed(argumentsFromGetters.zero)==0,1/signed(argumentsFromGetters.zero)==-1/0);console.log(`arrow`,arrow(`2`)==2)}();
```

## prints {"mode":"minify","compress":{"inline":false,"collapse_vars":false,"reduce_funcs":false},"mangle":true,"ecma":2020}: code

```
!function(){function n(n){return n+0}function o(n,o){return n|o}function e(n){if(n)return 0}function r(n){return n*0}function l(n){return n*1}let t=n=>+n,c={get nan(){return console.log(`read-nan`),1/0},get zero(){return console.log(`read-zero`),-0}};console.log(`plus`,n(`0`)===0),console.log(`bigint`,o(1n,0n)===1),console.log(`fallthrough`,e(!1)===null),console.log(`nan`,r(c.nan)==0,r(c.nan)!=0),console.log(`zero`,l(c.zero)==0,1/l(c.zero)==-1/0),console.log(`arrow`,t(`2`)==2)}();
```

## prints {"mode":"copy"}: code

```
(function () {
	function added(value) { return value + 0; }
	function bigint(left, right) { return left | right; }
	function fallthrough(value) { if (value) return 0; }
	function nan(value) { return value * 0; }
	function signed(value) { return value * 1; }
	const arrow = (value) => +value;
	const argumentsFromGetters = {
		get nan() { console.log("read-nan"); return Infinity; },
		get zero() { console.log("read-zero"); return -0; }
	};
	console.log("plus", added("0") === 0);
	console.log("bigint", bigint(1n, 0n) === 1);
	console.log("fallthrough", fallthrough(false) === null);
	console.log("nan", nan(argumentsFromGetters.nan) === 0, nan(argumentsFromGetters.nan) !== 0);
	console.log("zero", signed(argumentsFromGetters.zero) === 0, 1 / signed(argumentsFromGetters.zero) === -Infinity);
	console.log("arrow", arrow("2") === 2);
})();

```
