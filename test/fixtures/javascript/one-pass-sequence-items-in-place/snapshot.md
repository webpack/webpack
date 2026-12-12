## tokenizes: tokens

```
comment[0,77|2,77|0,2]// comment[78,136|80,136|78,80]// function[137,145] name[146,154] ([154,155] name[155,156] )[156,157] {[158,159] var[161,164] name[165,166] ;[166,167] return[169,175] name[176,177] =[178,179] [[180,181] name[181,182] ][182,183] ,[183,184] name[185,186] .[186,187] name[187,191] ([191,192] string[192,195|193,194]="-" )[195,196] ;[196,197] }[198,199] name[200,207] .[207,208] name[208,211] ([211,212] [[212,213] num[213,214] ,[214,215] num[216,217] ][217,218] .[218,219] name[219,222] ([222,223] name[223,231] )[231,232] )[232,233] ;[233,234] function[235,243] name[244,247] ([247,248] name[248,253] ,[253,254] name[255,260] )[260,261] {[262,263] name[265,272] .[272,273] name[273,276] ([276,277] name[277,282] ,[282,283] name[284,289] )[289,290] ;[290,291] }[292,293] function[294,302] name[303,309] ([309,310] name[310,311] )[311,312] {[313,314] var[316,319] name[320,321] ,[321,322] name[323,324] ;[324,325] if[327,329] ([330,331] name[331,332] )[332,333] name[334,335] =[336,337] [[338,339] name[339,340] ][340,341] ,[341,342] name[343,346] ([346,347] name[347,348] )[348,349] ;[349,350] else[352,356] name[357,358] =[359,360] [[361,362] num[362,363] ][363,364] ,[364,365] name[366,369] ([369,370] name[370,371] ,[371,372] name[373,374] )[374,375] ;[375,376] }[377,378] name[379,385] ([385,386] num[386,387] )[387,388] ;[388,389] name[390,396] ([396,397] num[397,398] )[398,399] ;[399,400] function[401,409] name[410,416] ([416,417] name[417,418] )[418,419] {[420,421] var[423,426] name[427,428] ;[428,429] for[431,434] ([435,436] var[436,439] name[440,441] =[442,443] num[444,445] ;[445,446] name[447,448] </>/<=/>=[449,450] name[451,452] ;[452,453] name[454,455] ++/--[455,457] )[457,458] name[459,460] =[461,462] [[463,464] name[464,465] ][465,466] ,[466,467] name[468,475] .[475,476] name[476,479] ([479,480] name[480,481] )[481,482] ;[482,483] }[484,485] name[486,492] ([492,493] num[493,494] )[494,495] ;[495,496] name[497,503] ([503,504] num[504,505] )[505,506] ;[506,507] function[508,516] name[517,522] ([522,523] name[523,524] )[524,525] {[526,527] var[529,532] name[533,534] ;[534,535] switch[537,543] ([544,545] name[545,546] )[546,547] {[548,549] case[552,556] num[557,558] :[558,559] name[563,564] =[565,566] [[567,568] name[568,569] ][569,570] ,[570,571] name[572,579] .[579,580] name[580,583] ([583,584] name[584,585] )[585,586] ;[586,587] }[589,590] }[591,592] name[593,598] ([598,599] num[599,600] )[600,601] ;[601,602] name[603,608] ([608,609] num[609,610] )[610,611] ;[611,612] comment[613,692|615,692|613,615]// var[693,696] name[697,700] =[701,702] {[703,704] name[706,709] :[709,710] function[711,719] ([720,721] )[721,722] {[723,724] return[727,733] this[734,738] ==/!=/===/!==[739,742] name[743,746] ?[747,748] string[749,755|750,754]="this" :[756,757] string[758,765|759,764]="value" ;[765,766] }[768,769] }[770,771] ;[771,772] function[773,781] name[782,788] ([788,789] name[789,790] )[790,791] {[792,793] var[795,798] name[799,800] ;[800,801] return[803,809] name[810,811] =[812,813] name[814,815] .[815,816] name[816,819] ,[819,820] name[821,822] ([822,823] )[823,824] ;[824,825] }[826,827] name[828,835] .[835,836] name[836,839] ([839,840] [[840,841] name[841,844] ,[844,845] name[846,849] ][849,850] .[850,851] name[851,854] ([854,855] name[855,861] )[861,862] )[862,863] ;[863,864] function[865,873] name[874,879] ([879,880] name[880,881] )[881,882] {[883,884] var[886,889] name[890,891] ;[891,892] if[894,896] ([897,898] name[898,899] )[899,900] name[901,902] =[903,904] [[905,906] name[906,907] ][907,908] ,[908,909] name[910,917] .[917,918] name[918,921] ([921,922] name[922,923] )[923,924] ;[924,925] return[927,933] name[934,935] ;[935,936] }[937,938] name[939,946] .[946,947] name[947,950] ([950,951] [[951,952] num[952,953] ,[953,954] num[955,956] ][956,957] .[957,958] name[958,961] ([961,962] name[962,967] )[967,968] )[968,969] ;[969,970] end=971
```

## parses: tree

```
Program[0,971] sourceType="module"
  body[0]: FunctionDeclaration[137,199]
    id: Identifier[146,154] name="returned"
    params: Identifier[155,156] name="x"
    body: BlockStatement[158,199]
      body[0]: VariableDeclaration[161,167] kind="var"
        declarations: VariableDeclarator[165,166]
          id: Identifier[165,166] name="a"
      body[1]: ReturnStatement[169,197]
        argument: SequenceExpression[176,196]
          expressions[0]: AssignmentExpression[176,183] operator="="
            left: Identifier[176,177] name="a"
            right: ArrayExpression[180,183]
              elements: Identifier[181,182] name="x"
          expressions[1]: CallExpression[185,196]
            callee: MemberExpression[185,191]
              object: Identifier[185,186] name="a"
              property: Identifier[187,191] name="join"
            arguments: Literal[192,195] value="-" raw="\"-\""
  body[1]: ExpressionStatement[200,234]
    expression: CallExpression[200,233]
      callee: MemberExpression[200,211]
        object: Identifier[200,207] name="console"
        property: Identifier[208,211] name="log"
      arguments: CallExpression[212,232]
        callee: MemberExpression[212,222]
          object: ArrayExpression[212,218]
            elements[0]: Literal[213,214] value=1 raw="1"
            elements[1]: Literal[216,217] value=2 raw="2"
          property: Identifier[219,222] name="map"
        arguments: Identifier[223,231] name="returned"
  body[2]: FunctionDeclaration[235,293]
    id: Identifier[244,247] name="log"
    params[0]: Identifier[248,253] name="value"
    params[1]: Identifier[255,260] name="other"
    body: BlockStatement[262,293]
      body: ExpressionStatement[265,291]
        expression: CallExpression[265,290]
          callee: MemberExpression[265,276]
            object: Identifier[265,272] name="console"
            property: Identifier[273,276] name="log"
          arguments[0]: Identifier[277,282] name="value"
          arguments[1]: Identifier[284,289] name="other"
  body[3]: FunctionDeclaration[294,378]
    id: Identifier[303,309] name="branch"
    params: Identifier[310,311] name="x"
    body: BlockStatement[313,378]
      body[0]: VariableDeclaration[316,325] kind="var"
        declarations[0]: VariableDeclarator[320,321]
          id: Identifier[320,321] name="a"
        declarations[1]: VariableDeclarator[323,324]
          id: Identifier[323,324] name="b"
      body[1]: IfStatement[327,376]
        test: Identifier[331,332] name="x"
        consequent: ExpressionStatement[334,350]
          expression: SequenceExpression[334,349]
            expressions[0]: AssignmentExpression[334,341] operator="="
              left: Identifier[334,335] name="a"
              right: ArrayExpression[338,341]
                elements: Identifier[339,340] name="x"
            expressions[1]: CallExpression[343,349]
              callee: Identifier[343,346] name="log"
              arguments: Identifier[347,348] name="a"
        alternate: ExpressionStatement[357,376]
          expression: SequenceExpression[357,375]
            expressions[0]: AssignmentExpression[357,364] operator="="
              left: Identifier[357,358] name="b"
              right: ArrayExpression[361,364]
                elements: Literal[362,363] value=0 raw="0"
            expressions[1]: CallExpression[366,375]
              callee: Identifier[366,369] name="log"
              arguments[0]: Identifier[370,371] name="b"
              arguments[1]: Identifier[373,374] name="x"
  body[4]: ExpressionStatement[379,389]
    expression: CallExpression[379,388]
      callee: Identifier[379,385] name="branch"
      arguments: Literal[386,387] value=1 raw="1"
  body[5]: ExpressionStatement[390,400]
    expression: CallExpression[390,399]
      callee: Identifier[390,396] name="branch"
      arguments: Literal[397,398] value=0 raw="0"
  body[6]: FunctionDeclaration[401,485]
    id: Identifier[410,416] name="looped"
    params: Identifier[417,418] name="n"
    body: BlockStatement[420,485]
      body[0]: VariableDeclaration[423,429] kind="var"
        declarations: VariableDeclarator[427,428]
          id: Identifier[427,428] name="a"
      body[1]: ForStatement[431,483]
        init: VariableDeclaration[436,445] kind="var"
          declarations: VariableDeclarator[440,445]
            id: Identifier[440,441] name="i"
            init: Literal[444,445] value=0 raw="0"
        test: BinaryExpression[447,452] operator="<"
          left: Identifier[447,448] name="i"
          right: Identifier[451,452] name="n"
        update: UpdateExpression[454,457] operator="++"
          argument: Identifier[454,455] name="i"
        body: ExpressionStatement[459,483]
          expression: SequenceExpression[459,482]
            expressions[0]: AssignmentExpression[459,466] operator="="
              left: Identifier[459,460] name="a"
              right: ArrayExpression[463,466]
                elements: Identifier[464,465] name="i"
            expressions[1]: CallExpression[468,482]
              callee: MemberExpression[468,479]
                object: Identifier[468,475] name="console"
                property: Identifier[476,479] name="log"
              arguments: Identifier[480,481] name="a"
  body[7]: ExpressionStatement[486,496]
    expression: CallExpression[486,495]
      callee: Identifier[486,492] name="looped"
      arguments: Literal[493,494] value=2 raw="2"
  body[8]: ExpressionStatement[497,507]
    expression: CallExpression[497,506]
      callee: Identifier[497,503] name="looped"
      arguments: Literal[504,505] value=1 raw="1"
  body[9]: FunctionDeclaration[508,592]
    id: Identifier[517,522] name="cased"
    params: Identifier[523,524] name="n"
    body: BlockStatement[526,592]
      body[0]: VariableDeclaration[529,535] kind="var"
        declarations: VariableDeclarator[533,534]
          id: Identifier[533,534] name="a"
      body[1]: SwitchStatement[537,590]
        discriminant: Identifier[545,546] name="n"
        cases: SwitchCase[552,587]
          test: Literal[557,558] value=1 raw="1"
          consequent: ExpressionStatement[563,587]
            expression: SequenceExpression[563,586]
              expressions[0]: AssignmentExpression[563,570] operator="="
                left: Identifier[563,564] name="a"
                right: ArrayExpression[567,570]
                  elements: Identifier[568,569] name="n"
              expressions[1]: CallExpression[572,586]
                callee: MemberExpression[572,583]
                  object: Identifier[572,579] name="console"
                  property: Identifier[580,583] name="log"
                arguments: Identifier[584,585] name="a"
  body[10]: ExpressionStatement[593,602]
    expression: CallExpression[593,601]
      callee: Identifier[593,598] name="cased"
      arguments: Literal[599,600] value=1 raw="1"
  body[11]: ExpressionStatement[603,612]
    expression: CallExpression[603,611]
      callee: Identifier[603,608] name="cased"
      arguments: Literal[609,610] value=2 raw="2"
  body[12]: VariableDeclaration[693,772] kind="var"
    declarations: VariableDeclarator[697,771]
      id: Identifier[697,700] name="box"
      init: ObjectExpression[703,771]
        properties: Property[706,769] kind="init"
          key: Identifier[706,709] name="get"
          value: FunctionExpression[711,769]
            body: BlockStatement[723,769]
              body: ReturnStatement[727,766]
                argument: ConditionalExpression[734,765]
                  test: BinaryExpression[734,746] operator="==="
                    left: ThisExpression[734,738]
                    right: Identifier[743,746] name="box"
                  consequent: Literal[749,755] value="this" raw="\"this\""
                  alternate: Literal[758,765] value="value" raw="\"value\""
  body[13]: FunctionDeclaration[773,827]
    id: Identifier[782,788] name="called"
    params: Identifier[789,790] name="o"
    body: BlockStatement[792,827]
      body[0]: VariableDeclaration[795,801] kind="var"
        declarations: VariableDeclarator[799,800]
          id: Identifier[799,800] name="a"
      body[1]: ReturnStatement[803,825]
        argument: SequenceExpression[810,824]
          expressions[0]: AssignmentExpression[810,819] operator="="
            left: Identifier[810,811] name="a"
            right: MemberExpression[814,819]
              object: Identifier[814,815] name="o"
              property: Identifier[816,819] name="get"
          expressions[1]: CallExpression[821,824]
            callee: Identifier[821,822] name="a"
  body[14]: ExpressionStatement[828,864]
    expression: CallExpression[828,863]
      callee: MemberExpression[828,839]
        object: Identifier[828,835] name="console"
        property: Identifier[836,839] name="log"
      arguments: CallExpression[840,862]
        callee: MemberExpression[840,854]
          object: ArrayExpression[840,850]
            elements[0]: Identifier[841,844] name="box"
            elements[1]: Identifier[846,849] name="box"
          property: Identifier[851,854] name="map"
        arguments: Identifier[855,861] name="called"
  body[15]: FunctionDeclaration[865,938]
    id: Identifier[874,879] name="again"
    params: Identifier[880,881] name="x"
    body: BlockStatement[883,938]
      body[0]: VariableDeclaration[886,892] kind="var"
        declarations: VariableDeclarator[890,891]
          id: Identifier[890,891] name="a"
      body[1]: IfStatement[894,925]
        test: Identifier[898,899] name="x"
        consequent: ExpressionStatement[901,925]
          expression: SequenceExpression[901,924]
            expressions[0]: AssignmentExpression[901,908] operator="="
              left: Identifier[901,902] name="a"
              right: ArrayExpression[905,908]
                elements: Identifier[906,907] name="x"
            expressions[1]: CallExpression[910,924]
              callee: MemberExpression[910,921]
                object: Identifier[910,917] name="console"
                property: Identifier[918,921] name="log"
              arguments: Identifier[922,923] name="a"
      body[2]: ReturnStatement[927,936]
        argument: Identifier[934,935] name="a"
  body[16]: ExpressionStatement[939,970]
    expression: CallExpression[939,969]
      callee: MemberExpression[939,950]
        object: Identifier[939,946] name="console"
        property: Identifier[947,950] name="log"
      arguments: CallExpression[951,968]
        callee: MemberExpression[951,961]
          object: ArrayExpression[951,957]
            elements[0]: Literal[952,953] value=3 raw="3"
            elements[1]: Literal[955,956] value=0 raw="0"
          property: Identifier[958,961] name="map"
        arguments: Identifier[962,967] name="again"
```

## prints {"mode":"beautify"}: code

```
function returned(x) {
  var a;
  return a = [x], a.join("-");
}
console.log([1, 2].map(returned));
function log(value, other) {
  console.log(value, other);
}
function branch(x) {
  var a, b;
  if (x) a = [x], log(a); else b = [0], log(b, x);
}
branch(1);
branch(0);
function looped(n) {
  var a;
  for (var i = 0; i < n; i++) a = [i], console.log(a);
}
looped(2);
looped(1);
function cased(n) {
  var a;
  switch (n) {
    case 1:
    a = [n], console.log(a);
  }
}
cased(1);
cased(2);
var box =
  {
    get: function() {
      return this === box ? "this" : "value";
    }
  };
function called(o) {
  var a;
  return a = o.get, a();
}
console.log([box, box].map(called));
function again(x) {
  var a;
  if (x) a = [x], console.log(a);
  return a;
}
console.log([3, 0].map(again));
```

## prints {"mode":"minify"}: code

```
function returned(x){var a;return a=[x],a.join("-")}console.log([1,2].map(returned));function log(value,other){console.log(value,other)}function branch(x){var a,b;if(x)a=[x],log(a);else b=[0],log(b,x)}branch(1);branch(0);function looped(n){var a;for(var i=0;i<n;i++)a=[i],console.log(a)}looped(2);looped(1);function cased(n){var a;switch(n){case 1:a=[n],console.log(a)}}cased(1);cased(2);var box={get:function(){return this===box?"this":"value"}};function called(o){var a;return a=o.get,a()}console.log([box,box].map(called));function again(x){var a;if(x)a=[x],console.log(a);return a}console.log([3,0].map(again));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log([1,2].map(function(x){return[x].join("-")}));function log(value,other){console.log(value,other)}function branch(x){x?log([x]):log([0],x)}branch(1),branch(0);function looped(n){for(var i=0;i<n;i++)console.log([i])}looped(2),looped(1);function cased(n){n===1&&console.log([n])}cased(1),cased(2);var box={get:function(){return this===box?"this":"value"}};console.log([box,box].map(function(o){return(0,o.get)()})),console.log([3,0].map(function(x){var a;if(x)a=[x],console.log(a);return a}));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function returned(x){return[x].join("-")}console.log([1,2].map(returned));function log(value,other){console.log(value,other)}function branch(x){x?log([x]):log([0],x)}branch(1),branch(0);function looped(n){for(var i=0;i<n;i++)console.log([i])}looped(2),looped(1);function cased(n){n===1&&console.log([n])}cased(1),cased(2);var box={get:function(){return this===box?"this":"value"}};function called(o){return(0,o.get)()}console.log([box,box].map(called));function again(x){var a;if(x)a=[x],console.log(a);return a}console.log([3,0].map(again));
```

## prints {"mode":"copy"}: code

```
// The items of a sequence no list holds fold into one another: a `return`'s,
// an unbraced body's, a case's last; the last item stays.
function returned(x) {
	var a;
	return a = [x], a.join("-");
}
console.log([1, 2].map(returned));
function log(value, other) {
	console.log(value, other);
}
function branch(x) {
	var a, b;
	if (x) a = [x], log(a);
	else b = [0], log(b, x);
}
branch(1);
branch(0);
function looped(n) {
	var a;
	for (var i = 0; i < n; i++) a = [i], console.log(a);
}
looped(2);
looped(1);
function cased(n) {
	var a;
	switch (n) {
		case 1:
			a = [n], console.log(a);
	}
}
cased(1);
cased(2);
// Called, a member read off stays a value; read again, a name keeps its write.
var box = {
	get: function () {
		return this === box ? "this" : "value";
	}
};
function called(o) {
	var a;
	return a = o.get, a();
}
console.log([box, box].map(called));
function again(x) {
	var a;
	if (x) a = [x], console.log(a);
	return a;
}
console.log([3, 0].map(again));

```
