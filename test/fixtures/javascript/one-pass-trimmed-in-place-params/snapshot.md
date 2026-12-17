## tokenizes: tokens

```
comment[0,76|2,76|0,2]// comment[77,150|79,150|77,79]// var[151,154] name[155,158] =[159,160] [[161,162] ][162,163] ;[163,164] name[165,172] .[172,173] name[173,176] ([176,177] ([179,180] function[180,188] ([189,190] name[190,191] ,[191,192] name[193,194] )[194,195] {[196,197] for[200,203] ([204,205] var[205,208] name[209,210] =[211,212] num[213,214] ;[214,215] name[216,217] </>/<=/>=[218,219] num[220,221] ;[221,222] name[223,224] ++/--[224,226] )[226,227] name[228,231] .[231,232] name[232,236] ([236,237] name[237,238] )[238,239] ;[239,240] return[243,249] name[250,253] .[253,254] name[254,260] ;[260,261] }[263,264] )[264,265] ([265,266] name[266,269] .[269,270] name[270,274] ([274,275] string[275,278|276,277]="a" )[278,279] ,[279,280] name[281,284] .[284,285] name[285,289] ([289,290] string[290,293|291,292]="b" )[293,294] )[294,295] )[296,297] ;[297,298] name[299,306] .[306,307] name[307,310] ([310,311] ([313,314] function[314,322] ([323,324] name[324,325] ,[325,326] name[327,328] )[328,329] {[330,331] string[334,346|335,345]="use strict" ;[346,347] for[350,353] ([354,355] var[355,358] name[359,360] =[361,362] num[363,364] ;[364,365] name[366,367] </>/<=/>=[368,369] num[370,371] ;[371,372] name[373,374] ++/--[374,376] )[376,377] name[378,381] .[381,382] name[382,386] ([386,387] name[387,388] )[388,389] ;[389,390] return[393,399] name[400,409] .[409,410] name[410,416] +/-[417,418] name[419,428] [[428,429] num[429,430] ][430,431] ;[431,432] }[434,435] )[435,436] ([436,437] num[437,438] ,[438,439] num[440,441] )[441,442] )[443,444] ;[444,445] name[446,453] .[453,454] name[454,457] ([457,458] ([460,461] function[461,469] ([470,471] name[471,472] ,[472,473] name[474,475] )[475,476] {[477,478] for[481,484] ([485,486] var[486,489] name[490,491] =[492,493] num[494,495] ;[495,496] name[497,498] </>/<=/>=[499,500] num[501,502] ;[502,503] name[504,505] ++/--[505,507] )[507,508] name[509,512] .[512,513] name[513,517] ([517,518] name[518,519] )[519,520] ;[520,521] return[524,530] name[531,540] .[540,541] name[541,547] +/-[548,549] name[550,559] [[559,560] num[560,561] ][561,562] ;[562,563] }[565,566] )[566,567] ([567,568] num[568,569] ,[569,570] num[571,572] )[572,573] )[574,575] ;[575,576] name[577,584] .[584,585] name[585,588] ([588,589] ([591,592] function[592,600] name[601,606] ([606,607] name[607,608] ,[608,609] name[610,611] )[611,612] {[613,614] for[617,620] ([621,622] var[622,625] name[626,627] =[628,629] num[630,631] ;[631,632] name[633,634] </>/<=/>=[635,636] num[637,638] ;[638,639] name[640,641] ++/--[641,643] )[643,644] name[645,648] .[648,649] name[649,653] ([653,654] name[654,655] )[655,656] ;[656,657] return[660,666] name[667,672] .[672,673] name[673,679] ;[679,680] }[682,683] )[683,684] ([684,685] num[685,686] ,[686,687] num[688,689] )[689,690] )[691,692] ;[692,693] name[694,701] .[701,702] name[702,705] ([705,706] ([708,709] ([709,710] name[710,715] ,[715,716] name[717,723] )[723,724] =>[725,727] {[728,729] for[732,735] ([736,737] var[737,740] name[741,742] =[743,744] num[745,746] ;[746,747] name[748,749] </>/<=/>=[750,751] num[752,753] ;[753,754] name[755,756] ++/--[756,758] )[758,759] name[760,763] .[763,764] name[764,768] ([768,769] name[769,770] )[770,771] ;[771,772] return[775,781] name[782,787] ;[787,788] }[790,791] )[791,792] ([792,793] num[793,794] ,[794,795] num[796,797] )[797,798] )[799,800] ;[800,801] name[802,809] .[809,810] name[810,813] ([813,814] name[814,817] .[817,818] name[818,822] ([822,823] )[823,824] )[824,825] ;[825,826] end=827
```

## parses: tree

```
Program[0,827] sourceType="module"
  body[0]: VariableDeclaration[151,164] kind="var"
    declarations: VariableDeclarator[155,163]
      id: Identifier[155,158] name="log"
      init: ArrayExpression[161,163]
  body[1]: ExpressionStatement[165,298]
    expression: CallExpression[165,297]
      callee: MemberExpression[165,176]
        object: Identifier[165,172] name="console"
        property: Identifier[173,176] name="log"
      arguments: CallExpression[179,295]
        callee: FunctionExpression[180,264]
          params[0]: Identifier[190,191] name="a"
          params[1]: Identifier[193,194] name="b"
          body: BlockStatement[196,264]
            body[0]: ForStatement[200,240]
              init: VariableDeclaration[205,214] kind="var"
                declarations: VariableDeclarator[209,214]
                  id: Identifier[209,210] name="i"
                  init: Literal[213,214] value=0 raw="0"
              test: BinaryExpression[216,221] operator="<"
                left: Identifier[216,217] name="i"
                right: Literal[220,221] value=1 raw="1"
              update: UpdateExpression[223,226] operator="++"
                argument: Identifier[223,224] name="i"
              body: ExpressionStatement[228,240]
                expression: CallExpression[228,239]
                  callee: MemberExpression[228,236]
                    object: Identifier[228,231] name="log"
                    property: Identifier[232,236] name="push"
                  arguments: Identifier[237,238] name="i"
            body[1]: ReturnStatement[243,261]
              argument: MemberExpression[250,260]
                object: Identifier[250,253] name="log"
                property: Identifier[254,260] name="length"
        arguments[0]: CallExpression[266,279]
          callee: MemberExpression[266,274]
            object: Identifier[266,269] name="log"
            property: Identifier[270,274] name="push"
          arguments: Literal[275,278] value="a" raw="\"a\""
        arguments[1]: CallExpression[281,294]
          callee: MemberExpression[281,289]
            object: Identifier[281,284] name="log"
            property: Identifier[285,289] name="push"
          arguments: Literal[290,293] value="b" raw="\"b\""
  body[2]: ExpressionStatement[299,445]
    expression: CallExpression[299,444]
      callee: MemberExpression[299,310]
        object: Identifier[299,306] name="console"
        property: Identifier[307,310] name="log"
      arguments: CallExpression[313,442]
        callee: FunctionExpression[314,435]
          params[0]: Identifier[324,325] name="a"
          params[1]: Identifier[327,328] name="b"
          body: BlockStatement[330,435]
            body[0]: ExpressionStatement[334,347] directive="use strict"
              expression: Literal[334,346] value="use strict" raw="\"use strict\""
            body[1]: ForStatement[350,390]
              init: VariableDeclaration[355,364] kind="var"
                declarations: VariableDeclarator[359,364]
                  id: Identifier[359,360] name="i"
                  init: Literal[363,364] value=0 raw="0"
              test: BinaryExpression[366,371] operator="<"
                left: Identifier[366,367] name="i"
                right: Literal[370,371] value=1 raw="1"
              update: UpdateExpression[373,376] operator="++"
                argument: Identifier[373,374] name="i"
              body: ExpressionStatement[378,390]
                expression: CallExpression[378,389]
                  callee: MemberExpression[378,386]
                    object: Identifier[378,381] name="log"
                    property: Identifier[382,386] name="push"
                  arguments: Identifier[387,388] name="i"
            body[2]: ReturnStatement[393,432]
              argument: BinaryExpression[400,431] operator="+"
                left: MemberExpression[400,416]
                  object: Identifier[400,409] name="arguments"
                  property: Identifier[410,416] name="length"
                right: MemberExpression[419,431] computed
                  object: Identifier[419,428] name="arguments"
                  property: Literal[429,430] value=1 raw="1"
        arguments[0]: Literal[437,438] value=1 raw="1"
        arguments[1]: Literal[440,441] value=2 raw="2"
  body[3]: ExpressionStatement[446,576]
    expression: CallExpression[446,575]
      callee: MemberExpression[446,457]
        object: Identifier[446,453] name="console"
        property: Identifier[454,457] name="log"
      arguments: CallExpression[460,573]
        callee: FunctionExpression[461,566]
          params[0]: Identifier[471,472] name="a"
          params[1]: Identifier[474,475] name="b"
          body: BlockStatement[477,566]
            body[0]: ForStatement[481,521]
              init: VariableDeclaration[486,495] kind="var"
                declarations: VariableDeclarator[490,495]
                  id: Identifier[490,491] name="i"
                  init: Literal[494,495] value=0 raw="0"
              test: BinaryExpression[497,502] operator="<"
                left: Identifier[497,498] name="i"
                right: Literal[501,502] value=1 raw="1"
              update: UpdateExpression[504,507] operator="++"
                argument: Identifier[504,505] name="i"
              body: ExpressionStatement[509,521]
                expression: CallExpression[509,520]
                  callee: MemberExpression[509,517]
                    object: Identifier[509,512] name="log"
                    property: Identifier[513,517] name="push"
                  arguments: Identifier[518,519] name="i"
            body[1]: ReturnStatement[524,563]
              argument: BinaryExpression[531,562] operator="+"
                left: MemberExpression[531,547]
                  object: Identifier[531,540] name="arguments"
                  property: Identifier[541,547] name="length"
                right: MemberExpression[550,562] computed
                  object: Identifier[550,559] name="arguments"
                  property: Literal[560,561] value=1 raw="1"
        arguments[0]: Literal[568,569] value=1 raw="1"
        arguments[1]: Literal[571,572] value=2 raw="2"
  body[4]: ExpressionStatement[577,693]
    expression: CallExpression[577,692]
      callee: MemberExpression[577,588]
        object: Identifier[577,584] name="console"
        property: Identifier[585,588] name="log"
      arguments: CallExpression[591,690]
        callee: FunctionExpression[592,683]
          id: Identifier[601,606] name="named"
          params[0]: Identifier[607,608] name="a"
          params[1]: Identifier[610,611] name="b"
          body: BlockStatement[613,683]
            body[0]: ForStatement[617,657]
              init: VariableDeclaration[622,631] kind="var"
                declarations: VariableDeclarator[626,631]
                  id: Identifier[626,627] name="i"
                  init: Literal[630,631] value=0 raw="0"
              test: BinaryExpression[633,638] operator="<"
                left: Identifier[633,634] name="i"
                right: Literal[637,638] value=1 raw="1"
              update: UpdateExpression[640,643] operator="++"
                argument: Identifier[640,641] name="i"
              body: ExpressionStatement[645,657]
                expression: CallExpression[645,656]
                  callee: MemberExpression[645,653]
                    object: Identifier[645,648] name="log"
                    property: Identifier[649,653] name="push"
                  arguments: Identifier[654,655] name="i"
            body[1]: ReturnStatement[660,680]
              argument: MemberExpression[667,679]
                object: Identifier[667,672] name="named"
                property: Identifier[673,679] name="length"
        arguments[0]: Literal[685,686] value=1 raw="1"
        arguments[1]: Literal[688,689] value=2 raw="2"
  body[5]: ExpressionStatement[694,801]
    expression: CallExpression[694,800]
      callee: MemberExpression[694,705]
        object: Identifier[694,701] name="console"
        property: Identifier[702,705] name="log"
      arguments: CallExpression[708,798]
        callee: ArrowFunctionExpression[709,791]
          params[0]: Identifier[710,715] name="first"
          params[1]: Identifier[717,723] name="second"
          body: BlockStatement[728,791]
            body[0]: ForStatement[732,772]
              init: VariableDeclaration[737,746] kind="var"
                declarations: VariableDeclarator[741,746]
                  id: Identifier[741,742] name="i"
                  init: Literal[745,746] value=0 raw="0"
              test: BinaryExpression[748,753] operator="<"
                left: Identifier[748,749] name="i"
                right: Literal[752,753] value=1 raw="1"
              update: UpdateExpression[755,758] operator="++"
                argument: Identifier[755,756] name="i"
              body: ExpressionStatement[760,772]
                expression: CallExpression[760,771]
                  callee: MemberExpression[760,768]
                    object: Identifier[760,763] name="log"
                    property: Identifier[764,768] name="push"
                  arguments: Identifier[769,770] name="i"
            body[1]: ReturnStatement[775,788]
              argument: Identifier[782,787] name="first"
        arguments[0]: Literal[793,794] value=3 raw="3"
        arguments[1]: Literal[796,797] value=4 raw="4"
  body[6]: ExpressionStatement[802,826]
    expression: CallExpression[802,825]
      callee: MemberExpression[802,813]
        object: Identifier[802,809] name="console"
        property: Identifier[810,813] name="log"
      arguments: CallExpression[814,824]
        callee: MemberExpression[814,822]
          object: Identifier[814,817] name="log"
          property: Identifier[818,822] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
console.log(
  function (a, b) {
    for (var i = 0; i < 1; i++) log.push(i);
    return log.length;
  }(log.push("a"), log.push("b"))
);
console.log(
  function (a, b) {
    "use strict";
    for (var i = 0; i < 1; i++) log.push(i);
    return arguments.length + arguments[1];
  }(1, 2)
);
console.log(
  function (a, b) {
    for (var i = 0; i < 1; i++) log.push(i);
    return arguments.length + arguments[1];
  }(1, 2)
);
console.log(
  function named(a, b) {
    for (var i = 0; i < 1; i++) log.push(i);
    return named.length;
  }(1, 2)
);
console.log(
  (
    (first, second) => {
      for (var i = 0; i < 1; i++) log.push(i);
      return first;
    }
  )(3, 4)
);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];console.log(function(a,b){for(var i=0;i<1;i++)log.push(i);return log.length}(log.push("a"),log.push("b")));console.log(function(a,b){"use strict";for(var i=0;i<1;i++)log.push(i);return arguments.length+arguments[1]}(1,2));console.log(function(a,b){for(var i=0;i<1;i++)log.push(i);return arguments.length+arguments[1]}(1,2));console.log(function named(a,b){for(var i=0;i<1;i++)log.push(i);return named.length}(1,2));console.log(((first,second)=>{for(var i=0;i<1;i++)log.push(i);return first})(3,4));console.log(log.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var log=[];console.log(function(){for(var i=0;i<1;i++)log.push(i);return log.length}(log.push("a"),log.push("b"))),console.log(function(){"use strict";for(var i=0;i<1;i++)log.push(i);return arguments.length+arguments[1]}(1,2)),console.log(function(a,b){for(var i=0;i<1;i++)log.push(i);return arguments.length+arguments[1]}(1,2)),console.log(function named(a,b){for(var i=0;i<1;i++)log.push(i);return named.length}()),console.log((()=>{for(var i=0;i<1;i++)log.push(i);return 3})()),console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];console.log(function(){for(var i=0;i<1;i++)log.push(i);return log.length}(log.push("a"),log.push("b"))),console.log(function(){"use strict";for(var i=0;i<1;i++)log.push(i);return arguments.length+arguments[1]}(1,2)),console.log(function(a,b){for(var i=0;i<1;i++)log.push(i);return arguments.length+arguments[1]}(1,2)),console.log(function named(a,b){for(var i=0;i<1;i++)log.push(i);return named.length}()),console.log((()=>{for(var i=0;i<1;i++)log.push(i);return 3})()),console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var log=[];console.log(function(){for(var i=0;i<1;i++)log.push(i);return log.length}(log.push("a"),log.push("b"))),console.log(function(){"use strict";for(var i=0;i<1;i++)log.push(i);return arguments.length+arguments[1]}(1,2)),console.log(function(o,n){for(var i=0;i<1;i++)log.push(i);return arguments.length+arguments[1]}(1,2)),console.log(function o(n,i){for(var r=0;r<1;r++)log.push(r);return o.length}()),console.log((()=>{for(var i=0;i<1;i++)log.push(i);return 3})()),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
// An unnamed function called where it is written drops the parameters after
// the last one read, which strict code reading `arguments` maps none of.
var log = [];
console.log(
	(function (a, b) {
		for (var i = 0; i < 1; i++) log.push(i);
		return log.length;
	})(log.push("a"), log.push("b"))
);
console.log(
	(function (a, b) {
		"use strict";
		for (var i = 0; i < 1; i++) log.push(i);
		return arguments.length + arguments[1];
	})(1, 2)
);
console.log(
	(function (a, b) {
		for (var i = 0; i < 1; i++) log.push(i);
		return arguments.length + arguments[1];
	})(1, 2)
);
console.log(
	(function named(a, b) {
		for (var i = 0; i < 1; i++) log.push(i);
		return named.length;
	})(1, 2)
);
console.log(
	((first, second) => {
		for (var i = 0; i < 1; i++) log.push(i);
		return first;
	})(3, 4)
);
console.log(log.join());

```
