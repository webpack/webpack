## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] {[10,11] }[11,12] ;[12,13] var[14,17] name[18,21] =[22,23] [[24,25] ][25,26] ;[26,27] name[28,31] .[31,32] name[32,40] =[41,42] function[43,51] ([52,53] name[53,59] )[59,60] {[61,62] var[64,67] name[68,73] =[74,75] name[76,84] ([84,85] name[85,91] .[91,92] name[92,97] ([97,98] )[98,99] )[99,100] ;[100,101] const[103,108] name[109,113] =[114,115] ([116,117] name[117,122] ,[122,123] num[124,125] )[125,126] ;[126,127] return[129,135] name[136,142] ([142,143] name[143,147] )[147,148] ;[148,149] }[150,151] ;[151,152] name[153,156] .[156,157] name[157,161] ([161,162] name[162,165] .[165,166] name[166,174] ([174,175] [[175,176] string[176,179|177,178]="1" ,[179,180] string[181,184|182,183]="2" ][184,185] )[185,186] ,[186,187] name[188,191] .[191,192] name[192,200] ([200,201] [[201,202] string[202,205|203,204]="3" ][205,206] )[206,207] )[207,208] ;[208,209] name[210,213] .[213,214] name[214,218] =[219,220] function[221,229] ([230,231] name[231,237] ,[237,238] name[239,240] )[240,241] {[242,243] var[245,248] name[249,254] =[255,256] name[257,265] ([265,266] name[266,272] .[272,273] name[273,278] ([278,279] )[279,280] )[280,281] ;[281,282] const[284,289] name[290,294] =[295,296] ([297,298] name[298,303] ,[303,304] name[305,306] )[306,307] ;[307,308] return[310,316] name[317,323] ([323,324] name[324,328] )[328,329] ;[329,330] }[331,332] ;[332,333] name[334,337] .[337,338] name[338,342] ([342,343] name[343,346] .[346,347] name[347,351] ([351,352] [[352,353] string[353,356|354,355]="1" ,[356,357] string[358,361|359,360]="2" ][361,362] ,[362,363] string[364,367|365,366]="a" )[367,368] ,[368,369] name[370,373] .[373,374] name[374,378] ([378,379] [[379,380] string[380,383|381,382]="3" ][383,384] ,[384,385] string[386,389|387,388]="b" )[389,390] )[390,391] ;[391,392] name[393,396] .[396,397] name[397,403] =[404,405] function[406,414] ([415,416] name[416,417] )[417,418] {[419,420] var[422,425] name[426,430] =[431,432] {[433,434] ...[435,438] name[438,439] }[440,441] ;[441,442] const[444,449] name[450,454] =[455,456] ([457,458] name[458,462] ,[462,463] num[464,465] )[465,466] ;[466,467] return[469,475] name[476,480] .[480,481] name[481,490] ([490,491] name[491,495] )[495,496] ;[496,497] }[498,499] ;[499,500] name[501,504] .[504,505] name[505,509] ([509,510] name[510,513] .[513,514] name[514,520] ([520,521] {[521,522] name[523,524] :[524,525] num[526,527] }[528,529] )[529,530] ,[530,531] name[532,535] .[535,536] name[536,542] ([542,543] {[543,544] name[545,546] :[546,547] num[548,549] }[550,551] )[551,552] )[552,553] ;[553,554] name[555,558] .[558,559] name[559,566] =[567,568] function[569,577] ([578,579] name[579,580] )[580,581] {[582,583] var[585,588] name[589,594] ;[594,595] name[597,602] =[603,604] num[605,606] ;[606,607] const[609,614] name[615,619] =[620,621] ([622,623] name[623,628] ,[628,629] name[630,631] )[631,632] ;[632,633] return[635,641] [[642,643] name[643,647] ,[647,648] name[649,654] ][654,655] ;[655,656] }[657,658] ;[658,659] name[660,663] .[663,664] name[664,668] ([668,669] name[669,672] .[672,673] name[673,680] ([680,681] string[681,684|682,683]="c" )[684,685] ,[685,686] name[687,690] .[690,691] name[691,698] ([698,699] string[699,702|700,701]="d" )[702,703] )[703,704] ;[704,705] name[706,713] .[713,714] name[714,717] ([717,718] name[718,721] .[721,722] name[722,726] ([726,727] string[727,730|728,729]="|" )[730,731] )[731,732] ;[732,733] end=734
```

## parses: tree

```
Program[0,734] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="api"
      init: ObjectExpression[10,12]
  body[1]: VariableDeclaration[14,27] kind="var"
    declarations: VariableDeclarator[18,26]
      id: Identifier[18,21] name="log"
      init: ArrayExpression[24,26]
  body[2]: ExpressionStatement[28,152]
    expression: AssignmentExpression[28,151] operator="="
      left: MemberExpression[28,40]
        object: Identifier[28,31] name="api"
        property: Identifier[32,40] name="constant"
      right: FunctionExpression[43,151]
        params: Identifier[53,59] name="values"
        body: BlockStatement[61,151]
          body[0]: VariableDeclaration[64,101] kind="var"
            declarations: VariableDeclarator[68,100]
              id: Identifier[68,73] name="first"
              init: CallExpression[76,100]
                callee: Identifier[76,84] name="parseInt"
                arguments: CallExpression[85,99]
                  callee: MemberExpression[85,97]
                    object: Identifier[85,91] name="values"
                    property: Identifier[92,97] name="shift"
          body[1]: VariableDeclaration[103,127] kind="const"
            declarations: VariableDeclarator[109,126]
              id: Identifier[109,113] name="kept"
              init: SequenceExpression[117,125]
                expressions[0]: Identifier[117,122] name="first"
                expressions[1]: Literal[124,125] value=0 raw="0"
          body[2]: ReturnStatement[129,149]
            argument: CallExpression[136,148]
              callee: Identifier[136,142] name="String"
              arguments: Identifier[143,147] name="kept"
  body[3]: ExpressionStatement[153,209]
    expression: CallExpression[153,208]
      callee: MemberExpression[153,161]
        object: Identifier[153,156] name="log"
        property: Identifier[157,161] name="push"
      arguments[0]: CallExpression[162,186]
        callee: MemberExpression[162,174]
          object: Identifier[162,165] name="api"
          property: Identifier[166,174] name="constant"
        arguments: ArrayExpression[175,185]
          elements[0]: Literal[176,179] value="1" raw="\"1\""
          elements[1]: Literal[181,184] value="2" raw="\"2\""
      arguments[1]: CallExpression[188,207]
        callee: MemberExpression[188,200]
          object: Identifier[188,191] name="api"
          property: Identifier[192,200] name="constant"
        arguments: ArrayExpression[201,206]
          elements: Literal[202,205] value="3" raw="\"3\""
  body[4]: ExpressionStatement[210,333]
    expression: AssignmentExpression[210,332] operator="="
      left: MemberExpression[210,218]
        object: Identifier[210,213] name="api"
        property: Identifier[214,218] name="name"
      right: FunctionExpression[221,332]
        params[0]: Identifier[231,237] name="values"
        params[1]: Identifier[239,240] name="a"
        body: BlockStatement[242,332]
          body[0]: VariableDeclaration[245,282] kind="var"
            declarations: VariableDeclarator[249,281]
              id: Identifier[249,254] name="first"
              init: CallExpression[257,281]
                callee: Identifier[257,265] name="parseInt"
                arguments: CallExpression[266,280]
                  callee: MemberExpression[266,278]
                    object: Identifier[266,272] name="values"
                    property: Identifier[273,278] name="shift"
          body[1]: VariableDeclaration[284,308] kind="const"
            declarations: VariableDeclarator[290,307]
              id: Identifier[290,294] name="kept"
              init: SequenceExpression[298,306]
                expressions[0]: Identifier[298,303] name="first"
                expressions[1]: Identifier[305,306] name="a"
          body[2]: ReturnStatement[310,330]
            argument: CallExpression[317,329]
              callee: Identifier[317,323] name="String"
              arguments: Identifier[324,328] name="kept"
  body[5]: ExpressionStatement[334,392]
    expression: CallExpression[334,391]
      callee: MemberExpression[334,342]
        object: Identifier[334,337] name="log"
        property: Identifier[338,342] name="push"
      arguments[0]: CallExpression[343,368]
        callee: MemberExpression[343,351]
          object: Identifier[343,346] name="api"
          property: Identifier[347,351] name="name"
        arguments[0]: ArrayExpression[352,362]
          elements[0]: Literal[353,356] value="1" raw="\"1\""
          elements[1]: Literal[358,361] value="2" raw="\"2\""
        arguments[1]: Literal[364,367] value="a" raw="\"a\""
      arguments[1]: CallExpression[370,390]
        callee: MemberExpression[370,378]
          object: Identifier[370,373] name="api"
          property: Identifier[374,378] name="name"
        arguments[0]: ArrayExpression[379,384]
          elements: Literal[380,383] value="3" raw="\"3\""
        arguments[1]: Literal[386,389] value="b" raw="\"b\""
  body[6]: ExpressionStatement[393,500]
    expression: AssignmentExpression[393,499] operator="="
      left: MemberExpression[393,403]
        object: Identifier[393,396] name="api"
        property: Identifier[397,403] name="copied"
      right: FunctionExpression[406,499]
        params: Identifier[416,417] name="a"
        body: BlockStatement[419,499]
          body[0]: VariableDeclaration[422,442] kind="var"
            declarations: VariableDeclarator[426,441]
              id: Identifier[426,430] name="copy"
              init: ObjectExpression[433,441]
                properties: SpreadElement[435,439]
                  argument: Identifier[438,439] name="a"
          body[1]: VariableDeclaration[444,467] kind="const"
            declarations: VariableDeclarator[450,466]
              id: Identifier[450,454] name="kept"
              init: SequenceExpression[458,465]
                expressions[0]: Identifier[458,462] name="copy"
                expressions[1]: Literal[464,465] value=0 raw="0"
          body[2]: ReturnStatement[469,497]
            argument: CallExpression[476,496]
              callee: MemberExpression[476,490]
                object: Identifier[476,480] name="JSON"
                property: Identifier[481,490] name="stringify"
              arguments: Identifier[491,495] name="kept"
  body[7]: ExpressionStatement[501,554]
    expression: CallExpression[501,553]
      callee: MemberExpression[501,509]
        object: Identifier[501,504] name="log"
        property: Identifier[505,509] name="push"
      arguments[0]: CallExpression[510,530]
        callee: MemberExpression[510,520]
          object: Identifier[510,513] name="api"
          property: Identifier[514,520] name="copied"
        arguments: ObjectExpression[521,529]
          properties: Property[523,527] kind="init"
            key: Identifier[523,524] name="x"
            value: Literal[526,527] value=1 raw="1"
      arguments[1]: CallExpression[532,552]
        callee: MemberExpression[532,542]
          object: Identifier[532,535] name="api"
          property: Identifier[536,542] name="copied"
        arguments: ObjectExpression[543,551]
          properties: Property[545,549] kind="init"
            key: Identifier[545,546] name="y"
            value: Literal[548,549] value=2 raw="2"
  body[8]: ExpressionStatement[555,659]
    expression: AssignmentExpression[555,658] operator="="
      left: MemberExpression[555,566]
        object: Identifier[555,558] name="api"
        property: Identifier[559,566] name="written"
      right: FunctionExpression[569,658]
        params: Identifier[579,580] name="a"
        body: BlockStatement[582,658]
          body[0]: VariableDeclaration[585,595] kind="var"
            declarations: VariableDeclarator[589,594]
              id: Identifier[589,594] name="first"
          body[1]: ExpressionStatement[597,607]
            expression: AssignmentExpression[597,606] operator="="
              left: Identifier[597,602] name="first"
              right: Literal[605,606] value=0 raw="0"
          body[2]: VariableDeclaration[609,633] kind="const"
            declarations: VariableDeclarator[615,632]
              id: Identifier[615,619] name="kept"
              init: SequenceExpression[623,631]
                expressions[0]: Identifier[623,628] name="first"
                expressions[1]: Identifier[630,631] name="a"
          body[3]: ReturnStatement[635,656]
            argument: ArrayExpression[642,655]
              elements[0]: Identifier[643,647] name="kept"
              elements[1]: Identifier[649,654] name="first"
  body[9]: ExpressionStatement[660,705]
    expression: CallExpression[660,704]
      callee: MemberExpression[660,668]
        object: Identifier[660,663] name="log"
        property: Identifier[664,668] name="push"
      arguments[0]: CallExpression[669,685]
        callee: MemberExpression[669,680]
          object: Identifier[669,672] name="api"
          property: Identifier[673,680] name="written"
        arguments: Literal[681,684] value="c" raw="\"c\""
      arguments[1]: CallExpression[687,703]
        callee: MemberExpression[687,698]
          object: Identifier[687,690] name="api"
          property: Identifier[691,698] name="written"
        arguments: Literal[699,702] value="d" raw="\"d\""
  body[10]: ExpressionStatement[706,733]
    expression: CallExpression[706,732]
      callee: MemberExpression[706,717]
        object: Identifier[706,713] name="console"
        property: Identifier[714,717] name="log"
      arguments: CallExpression[718,731]
        callee: MemberExpression[718,726]
          object: Identifier[718,721] name="log"
          property: Identifier[722,726] name="join"
        arguments: Literal[727,730] value="|" raw="\"|\""
```

## prints {"mode":"beautify"}: code

```
var api = {};
var log = [];
api.constant = function (values) {
  var first = parseInt(values.shift());
  const kept = (first, 0);
  return String(kept);
};
log.push(api.constant(["1", "2"]), api.constant(["3"]));
api.name = function (values, a) {
  var first = parseInt(values.shift());
  const kept = (first, a);
  return String(kept);
};
log.push(api.name(["1", "2"], "a"), api.name(["3"], "b"));
api.copied = function (a) {
  var copy = { ...a };
  const kept = (copy, 0);
  return JSON.stringify(kept);
};
log.push(api.copied({ x: 1 }), api.copied({ y: 2 }));
api.written = function (a) {
  var first;
  first = 0;
  const kept = (first, a);
  return [kept, first];
};
log.push(api.written("c"), api.written("d"));
console.log(log.join("|"));
```

## prints {"mode":"minify"}: code

```
var api={};var log=[];api.constant=function(values){var first=parseInt(values.shift());const kept=(first,0);return String(kept)};log.push(api.constant(["1","2"]),api.constant(["3"]));api.name=function(values,a){var first=parseInt(values.shift());const kept=(first,a);return String(kept)};log.push(api.name(["1","2"],"a"),api.name(["3"],"b"));api.copied=function(a){var copy={...a};const kept=(copy,0);return JSON.stringify(kept)};log.push(api.copied({x:1}),api.copied({y:2}));api.written=function(a){var first;first=0;const kept=(first,a);return[kept,first]};log.push(api.written("c"),api.written("d"));console.log(log.join("|"));
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":false}: code

```
var api={},log=[];api.constant=function(values){return String((parseInt(values.shift()),0))},log.push(api.constant(["1","2"]),api.constant(["3"])),api.name=function(values,a){return String((parseInt(values.shift()),a))},log.push(api.name(["1","2"],"a"),api.name(["3"],"b")),api.copied=function(a){return JSON.stringify(({...a},0))},log.push(api.copied({x:1}),api.copied({y:2})),api.written=function(a){return[a,0]},log.push(api.written("c"),api.written("d")),console.log(log.join("|"));
```

## prints {"mode":"minify","sourceType":"script","ecma":2020,"compress":{},"mangle":true}: code

```
var api={},log=[];api.constant=function(n){return String((parseInt(n.shift()),0))},log.push(api.constant([`1`,`2`]),api.constant([`3`])),api.name=function(n,t){return String((parseInt(n.shift()),t))},log.push(api.name([`1`,`2`],`a`),api.name([`3`],`b`)),api.copied=function(n){return JSON.stringify(({...n},0))},log.push(api.copied({x:1}),api.copied({y:2})),api.written=function(n){return[n,0]},log.push(api.written(`c`),api.written(`d`)),console.log(log.join(`|`));
```

## prints {"mode":"copy"}: code

```
var api = {};
var log = [];
api.constant = function (values) {
	var first = parseInt(values.shift());
	const kept = (first, 0);
	return String(kept);
};
log.push(api.constant(["1", "2"]), api.constant(["3"]));
api.name = function (values, a) {
	var first = parseInt(values.shift());
	const kept = (first, a);
	return String(kept);
};
log.push(api.name(["1", "2"], "a"), api.name(["3"], "b"));
api.copied = function (a) {
	var copy = { ...a };
	const kept = (copy, 0);
	return JSON.stringify(kept);
};
log.push(api.copied({ x: 1 }), api.copied({ y: 2 }));
api.written = function (a) {
	var first;
	first = 0;
	const kept = (first, a);
	return [kept, first];
};
log.push(api.written("c"), api.written("d"));
console.log(log.join("|"));

```
