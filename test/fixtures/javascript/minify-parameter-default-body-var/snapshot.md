## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] name[11,16] =[17,18] num[19,20] ,[20,21] name[22,26] =[27,28] ([29,30] )[30,31] =>[32,34] name[35,40] )[40,41] {[42,43] var[45,48] name[49,54] ;[54,55] name[57,62] ++/--[62,64] ;[64,65] name[67,74] .[74,75] name[75,78] ([78,79] name[79,83] ([83,84] )[84,85] ,[85,86] name[87,92] )[92,93] ;[93,94] }[95,96] )[96,97] ([97,98] )[98,99] ;[99,100] ([102,103] function[103,111] ([112,113] name[113,118] =[119,120] num[121,122] ,[122,123] name[124,128] =[129,130] ([131,132] )[132,133] =>[134,136] name[137,142] )[142,143] {[144,145] var[147,150] name[151,156] ;[156,157] function[159,167] name[168,171] ([171,172] )[172,173] {[174,175] name[178,183] =[184,185] num[186,187] ;[187,188] }[190,191] name[193,196] ([196,197] )[197,198] ;[198,199] name[201,208] .[208,209] name[209,212] ([212,213] name[213,217] ([217,218] )[218,219] ,[219,220] name[221,226] )[226,227] ;[227,228] }[229,230] )[230,231] ([231,232] )[232,233] ;[233,234] ([236,237] function[237,245] ([246,247] name[247,252] ,[252,253] name[254,258] =[259,260] function[261,269] ([270,271] )[271,272] {[273,274] return[275,281] name[282,287] ;[287,288] }[289,290] )[290,291] {[292,293] var[295,298] name[299,304] ;[304,305] function[307,315] name[316,319] ([319,320] )[320,321] {[322,323] name[326,331] =[332,333] num[334,335] ;[335,336] }[338,339] name[341,344] ([344,345] )[345,346] ;[346,347] name[349,356] .[356,357] name[357,360] ([360,361] name[361,365] ([365,366] )[366,367] ,[367,368] name[369,374] )[374,375] ;[375,376] }[377,378] )[378,379] ([379,380] num[380,381] )[381,382] ;[382,383] ([385,386] function[386,394] ([395,396] {[396,397] name[398,403] }[404,405] =[406,407] {[408,409] name[410,415] :[415,416] num[417,418] }[419,420] ,[420,421] name[422,426] =[427,428] ([429,430] )[430,431] =>[432,434] name[435,440] )[440,441] {[442,443] var[445,448] name[449,454] ;[454,455] function[457,465] name[466,469] ([469,470] )[470,471] {[472,473] name[476,481] =[482,483] num[484,485] ;[485,486] }[488,489] name[491,494] ([494,495] )[495,496] ;[496,497] name[499,506] .[506,507] name[507,510] ([510,511] name[511,515] ([515,516] )[516,517] ,[517,518] name[519,524] )[524,525] ;[525,526] }[527,528] )[528,529] ([529,530] )[530,531] ;[531,532] ([534,535] function[535,543] ([544,545] name[545,550] =[551,552] num[553,554] ,[554,555] name[556,560] =[561,562] ([563,564] )[564,565] =>[566,568] name[569,574] )[574,575] {[576,577] var[579,582] name[583,588] =[589,590] num[591,592] ;[592,593] name[595,602] .[602,603] name[603,606] ([606,607] name[607,611] ([611,612] )[612,613] ,[613,614] name[615,620] )[620,621] ;[621,622] }[623,624] )[624,625] ([625,626] )[626,627] ;[627,628] ([630,631] function[631,639] ([640,641] name[641,646] ,[646,647] ...[648,651] name[651,655] )[655,656] {[657,658] var[660,663] name[664,669] ;[669,670] function[672,680] name[681,684] ([684,685] )[685,686] {[687,688] name[691,696] =[697,698] num[699,700] ;[700,701] }[703,704] name[706,709] ([709,710] )[710,711] ;[711,712] name[714,721] .[721,722] name[722,725] ([725,726] name[726,731] ,[731,732] name[733,737] .[737,738] name[738,742] ([742,743] )[743,744] )[744,745] ;[745,746] }[747,748] )[748,749] ([749,750] num[750,751] ,[751,752] num[753,754] ,[754,755] num[756,757] )[757,758] ;[758,759] ([761,762] function[762,770] ([771,772] name[772,777] )[777,778] {[779,780] var[782,785] name[786,791] ;[791,792] name[794,799] ++/--[799,801] ;[801,802] name[804,811] .[811,812] name[812,815] ([815,816] name[816,821] )[821,822] ;[822,823] }[824,825] )[825,826] ([826,827] num[827,828] )[828,829] ;[829,830] end=831
```

## parses: tree

```
Program[0,831] sourceType="module"
  body[0]: ExpressionStatement[0,100]
    expression: CallExpression[0,99]
      callee: FunctionExpression[1,96]
        params[0]: AssignmentPattern[11,20]
          left: Identifier[11,16] name="value"
          right: Literal[19,20] value=1 raw="1"
        params[1]: AssignmentPattern[22,40]
          left: Identifier[22,26] name="read"
          right: ArrowFunctionExpression[29,40] expression
            body: Identifier[35,40] name="value"
        body: BlockStatement[42,96]
          body[0]: VariableDeclaration[45,55] kind="var"
            declarations: VariableDeclarator[49,54]
              id: Identifier[49,54] name="value"
          body[1]: ExpressionStatement[57,65]
            expression: UpdateExpression[57,64] operator="++"
              argument: Identifier[57,62] name="value"
          body[2]: ExpressionStatement[67,94]
            expression: CallExpression[67,93]
              callee: MemberExpression[67,78]
                object: Identifier[67,74] name="console"
                property: Identifier[75,78] name="log"
              arguments[0]: CallExpression[79,85]
                callee: Identifier[79,83] name="read"
              arguments[1]: Identifier[87,92] name="value"
  body[1]: ExpressionStatement[102,234]
    expression: CallExpression[102,233]
      callee: FunctionExpression[103,230]
        params[0]: AssignmentPattern[113,122]
          left: Identifier[113,118] name="value"
          right: Literal[121,122] value=1 raw="1"
        params[1]: AssignmentPattern[124,142]
          left: Identifier[124,128] name="read"
          right: ArrowFunctionExpression[131,142] expression
            body: Identifier[137,142] name="value"
        body: BlockStatement[144,230]
          body[0]: VariableDeclaration[147,157] kind="var"
            declarations: VariableDeclarator[151,156]
              id: Identifier[151,156] name="value"
          body[1]: FunctionDeclaration[159,191]
            id: Identifier[168,171] name="set"
            body: BlockStatement[174,191]
              body: ExpressionStatement[178,188]
                expression: AssignmentExpression[178,187] operator="="
                  left: Identifier[178,183] name="value"
                  right: Literal[186,187] value=3 raw="3"
          body[2]: ExpressionStatement[193,199]
            expression: CallExpression[193,198]
              callee: Identifier[193,196] name="set"
          body[3]: ExpressionStatement[201,228]
            expression: CallExpression[201,227]
              callee: MemberExpression[201,212]
                object: Identifier[201,208] name="console"
                property: Identifier[209,212] name="log"
              arguments[0]: CallExpression[213,219]
                callee: Identifier[213,217] name="read"
              arguments[1]: Identifier[221,226] name="value"
  body[2]: ExpressionStatement[236,383]
    expression: CallExpression[236,382]
      callee: FunctionExpression[237,378]
        params[0]: Identifier[247,252] name="value"
        params[1]: AssignmentPattern[254,290]
          left: Identifier[254,258] name="read"
          right: FunctionExpression[261,290]
            body: BlockStatement[273,290]
              body: ReturnStatement[275,288]
                argument: Identifier[282,287] name="value"
        body: BlockStatement[292,378]
          body[0]: VariableDeclaration[295,305] kind="var"
            declarations: VariableDeclarator[299,304]
              id: Identifier[299,304] name="value"
          body[1]: FunctionDeclaration[307,339]
            id: Identifier[316,319] name="set"
            body: BlockStatement[322,339]
              body: ExpressionStatement[326,336]
                expression: AssignmentExpression[326,335] operator="="
                  left: Identifier[326,331] name="value"
                  right: Literal[334,335] value=5 raw="5"
          body[2]: ExpressionStatement[341,347]
            expression: CallExpression[341,346]
              callee: Identifier[341,344] name="set"
          body[3]: ExpressionStatement[349,376]
            expression: CallExpression[349,375]
              callee: MemberExpression[349,360]
                object: Identifier[349,356] name="console"
                property: Identifier[357,360] name="log"
              arguments[0]: CallExpression[361,367]
                callee: Identifier[361,365] name="read"
              arguments[1]: Identifier[369,374] name="value"
      arguments: Literal[380,381] value=2 raw="2"
  body[3]: ExpressionStatement[385,532]
    expression: CallExpression[385,531]
      callee: FunctionExpression[386,528]
        params[0]: AssignmentPattern[396,420]
          left: ObjectPattern[396,405]
            properties: Property[398,403] shorthand kind="init"
              key: Identifier[398,403] name="value"
              value: Identifier[398,403] name="value"
          right: ObjectExpression[408,420]
            properties: Property[410,418] kind="init"
              key: Identifier[410,415] name="value"
              value: Literal[417,418] value=4 raw="4"
        params[1]: AssignmentPattern[422,440]
          left: Identifier[422,426] name="read"
          right: ArrowFunctionExpression[429,440] expression
            body: Identifier[435,440] name="value"
        body: BlockStatement[442,528]
          body[0]: VariableDeclaration[445,455] kind="var"
            declarations: VariableDeclarator[449,454]
              id: Identifier[449,454] name="value"
          body[1]: FunctionDeclaration[457,489]
            id: Identifier[466,469] name="set"
            body: BlockStatement[472,489]
              body: ExpressionStatement[476,486]
                expression: AssignmentExpression[476,485] operator="="
                  left: Identifier[476,481] name="value"
                  right: Literal[484,485] value=7 raw="7"
          body[2]: ExpressionStatement[491,497]
            expression: CallExpression[491,496]
              callee: Identifier[491,494] name="set"
          body[3]: ExpressionStatement[499,526]
            expression: CallExpression[499,525]
              callee: MemberExpression[499,510]
                object: Identifier[499,506] name="console"
                property: Identifier[507,510] name="log"
              arguments[0]: CallExpression[511,517]
                callee: Identifier[511,515] name="read"
              arguments[1]: Identifier[519,524] name="value"
  body[4]: ExpressionStatement[534,628]
    expression: CallExpression[534,627]
      callee: FunctionExpression[535,624]
        params[0]: AssignmentPattern[545,554]
          left: Identifier[545,550] name="value"
          right: Literal[553,554] value=1 raw="1"
        params[1]: AssignmentPattern[556,574]
          left: Identifier[556,560] name="read"
          right: ArrowFunctionExpression[563,574] expression
            body: Identifier[569,574] name="value"
        body: BlockStatement[576,624]
          body[0]: VariableDeclaration[579,593] kind="var"
            declarations: VariableDeclarator[583,592]
              id: Identifier[583,588] name="value"
              init: Literal[591,592] value=3 raw="3"
          body[1]: ExpressionStatement[595,622]
            expression: CallExpression[595,621]
              callee: MemberExpression[595,606]
                object: Identifier[595,602] name="console"
                property: Identifier[603,606] name="log"
              arguments[0]: CallExpression[607,613]
                callee: Identifier[607,611] name="read"
              arguments[1]: Identifier[615,620] name="value"
  body[5]: ExpressionStatement[630,759]
    expression: CallExpression[630,758]
      callee: FunctionExpression[631,748]
        params[0]: Identifier[641,646] name="value"
        params[1]: RestElement[648,655]
          argument: Identifier[651,655] name="rest"
        body: BlockStatement[657,748]
          body[0]: VariableDeclaration[660,670] kind="var"
            declarations: VariableDeclarator[664,669]
              id: Identifier[664,669] name="value"
          body[1]: FunctionDeclaration[672,704]
            id: Identifier[681,684] name="set"
            body: BlockStatement[687,704]
              body: ExpressionStatement[691,701]
                expression: AssignmentExpression[691,700] operator="="
                  left: Identifier[691,696] name="value"
                  right: Literal[699,700] value=9 raw="9"
          body[2]: ExpressionStatement[706,712]
            expression: CallExpression[706,711]
              callee: Identifier[706,709] name="set"
          body[3]: ExpressionStatement[714,746]
            expression: CallExpression[714,745]
              callee: MemberExpression[714,725]
                object: Identifier[714,721] name="console"
                property: Identifier[722,725] name="log"
              arguments[0]: Identifier[726,731] name="value"
              arguments[1]: CallExpression[733,744]
                callee: MemberExpression[733,742]
                  object: Identifier[733,737] name="rest"
                  property: Identifier[738,742] name="join"
      arguments[0]: Literal[750,751] value=1 raw="1"
      arguments[1]: Literal[753,754] value=2 raw="2"
      arguments[2]: Literal[756,757] value=3 raw="3"
  body[6]: ExpressionStatement[761,830]
    expression: CallExpression[761,829]
      callee: FunctionExpression[762,825]
        params: Identifier[772,777] name="value"
        body: BlockStatement[779,825]
          body[0]: VariableDeclaration[782,792] kind="var"
            declarations: VariableDeclarator[786,791]
              id: Identifier[786,791] name="value"
          body[1]: ExpressionStatement[794,802]
            expression: UpdateExpression[794,801] operator="++"
              argument: Identifier[794,799] name="value"
          body[2]: ExpressionStatement[804,823]
            expression: CallExpression[804,822]
              callee: MemberExpression[804,815]
                object: Identifier[804,811] name="console"
                property: Identifier[812,815] name="log"
              arguments: Identifier[816,821] name="value"
      arguments: Literal[827,828] value=5 raw="5"
```

## prints {"mode":"beautify"}: code

```
(
  function(value = 1, read = () => value) {
    var value;
    value++;
    console.log(read(), value);
  }
)();
(
  function(value = 1, read = () => value) {
    var value;
    function set() {
      value = 3;
    }
    set();
    console.log(read(), value);
  }
)();
(
  function(
    value,
    read =
      function() {
        return value;
      }
  ) {
    var value;
    function set() {
      value = 5;
    }
    set();
    console.log(read(), value);
  }
)(2);
(
  function({ value } = { value: 4 }, read = () => value) {
    var value;
    function set() {
      value = 7;
    }
    set();
    console.log(read(), value);
  }
)();
(
  function(value = 1, read = () => value) {
    var value = 3;
    console.log(read(), value);
  }
)();
(
  function(value, ...rest) {
    var value;
    function set() {
      value = 9;
    }
    set();
    console.log(value, rest.join());
  }
)(1, 2, 3);
(
  function(value) {
    var value;
    value++;
    console.log(value);
  }
)(5);
```

## prints {"mode":"minify"}: code

```
(function(value=1,read=()=>value){var value;value++;console.log(read(),value)})();(function(value=1,read=()=>value){var value;function set(){value=3}set();console.log(read(),value)})();(function(value,read=function(){return value}){var value;function set(){value=5}set();console.log(read(),value)})(2);(function({value}={value:4},read=()=>value){var value;function set(){value=7}set();console.log(read(),value)})();(function(value=1,read=()=>value){var value=3;console.log(read(),value)})();(function(value,...rest){var value;function set(){value=9}set();console.log(value,rest.join())})(1,2,3);(function(value){var value;value++;console.log(value)})(5);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
!function(value=1,read=()=>value){var value;value++,console.log(read(),value)}(),function(value=1,read=()=>value){var value;value=3,console.log(read(),value)}(),function(value,read=function(){return value}){var value;value=5,console.log(read(),value)}(2),function({value}={value:4},read=()=>value){var value;value=7,console.log(read(),value)}(),function(value=1,read=()=>value){var value=3;console.log(read(),value)}(),function(value){var value;value=9,console.log(value,[2,3].join())}(1),console.log(6);
```

## prints {"mode":"minify","compress":{"passes":2},"mangle":true,"toplevel":true}: code

```
!function(e=1,a=()=>e){var e;e++,console.log(a(),e)}(),function(e=1,a=()=>e){var e;e=3,console.log(a(),e)}(),function(e,a=function(){return e}){var e;e=5,console.log(a(),e)}(2),function({value:e}={value:4},a=()=>e){var e;e=7,console.log(a(),e)}(),function(e=1,a=()=>e){var e=3;console.log(a(),e)}(),function(e){var e;e=9,console.log(e,[2,3].join())}(1),console.log(6);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
!function(e=1,a=()=>e){var e;e++,console.log(a(),e)}(),function(e=1,a=()=>e){var e;e=3,console.log(a(),e)}(),function(e,a=function(){return e}){var e;e=5,console.log(a(),e)}(2),function({value:e}={value:4},a=()=>e){var e;e=7,console.log(a(),e)}(),function(e=1,a=()=>e){var e=3;console.log(a(),e)}(),function(e){var e;e=9,console.log(e,[2,3].join())}(1),console.log(6);
```

## prints {"mode":"copy"}: code

```
(function (value = 1, read = () => value) {
	var value;
	value++;
	console.log(read(), value);
})();

(function (value = 1, read = () => value) {
	var value;
	function set() {
		value = 3;
	}
	set();
	console.log(read(), value);
})();

(function (value, read = function () { return value; }) {
	var value;
	function set() {
		value = 5;
	}
	set();
	console.log(read(), value);
})(2);

(function ({ value } = { value: 4 }, read = () => value) {
	var value;
	function set() {
		value = 7;
	}
	set();
	console.log(read(), value);
})();

(function (value = 1, read = () => value) {
	var value = 3;
	console.log(read(), value);
})();

(function (value, ...rest) {
	var value;
	function set() {
		value = 9;
	}
	set();
	console.log(value, rest.join());
})(1, 2, 3);

(function (value) {
	var value;
	value++;
	console.log(value);
})(5);

```
