## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] )[13,14] {[15,16] var[18,21] name[22,28] =[29,30] name[31,40] .[40,41] name[41,47] +/-[48,49] string[50,53|51,52]=":" ;[53,54] for[56,59] ([60,61] var[61,64] name[65,70] =[71,72] num[73,74] ;[74,75] name[76,81] </>/<=/>=[82,83] name[84,93] .[93,94] name[94,100] ;[100,101] name[102,107] ++/--[107,109] )[109,110] {[111,112] name[115,121] _=[122,124] name[125,131] ([131,132] name[132,141] [[141,142] name[142,147] ][147,148] )[148,149] +/-[150,151] string[152,155|153,154]="," ;[155,156] }[158,159] return[161,167] name[168,174] ;[174,175] }[176,177] function[178,186] name[187,190] ([190,191] )[191,192] {[193,194] this[196,200] .[200,201] name[201,206] =[207,208] name[209,212] .[212,213] name[213,218] ([218,219] null[219,223] ,[223,224] name[225,234] )[234,235] ;[235,236] }[237,238] name[239,244] .[244,245] name[245,254] [[254,255] num[255,256] ][256,257] =[258,259] num[260,261] ;[261,262] name[263,270] .[270,271] name[271,274] ([274,275] name[275,278] ([278,279] num[279,280] ,[280,281] ...[282,285] [[285,286] ,[286,287] num[288,289] ,[289,290] ,[291,292] ][292,293] ,[293,294] num[295,296] )[296,297] )[297,298] ;[298,299] name[300,307] .[307,308] name[308,311] ([311,312] new[312,315] name[316,319] ([319,320] num[320,321] ,[321,322] ...[323,326] [[326,327] ,[327,328] num[329,330] ,[330,331] ,[332,333] ][333,334] ,[334,335] num[336,337] )[337,338] .[338,339] name[339,344] )[344,345] ;[345,346] delete[347,353] name[354,359] .[359,360] name[360,369] [[369,370] num[370,371] ][371,372] ;[372,373] var[374,377] name[378,384] =[385,386] string[387,389|388,388]="" ;[389,390] name[391,397] .[397,398] name[398,412] ([412,413] name[413,419] .[419,420] name[420,429] ,[429,430] string[431,434|432,433]="2" ,[434,435] {[436,437] name[439,451] :[451,452] true[453,457] ,[457,458] name[460,463] :[463,464] function[465,473] ([474,475] )[475,476] {[477,478] name[481,487] _=[488,490] string[491,497|492,496]="get;" ;[497,498] return[501,507] num[508,509] ;[509,510] }[512,513] }[514,515] )[515,516] ;[516,517] name[518,525] .[525,526] name[526,529] ([529,530] name[530,533] ([533,534] num[534,535] ,[535,536] ...[537,540] [[540,541] ,[541,542] num[543,544] ,[544,545] ,[546,547] ][547,548] ,[548,549] num[550,551] )[551,552] ,[552,553] name[554,560] )[560,561] ;[561,562] delete[563,569] name[570,576] .[576,577] name[577,586] [[586,587] num[587,588] ][588,589] ;[589,590] var[591,594] name[595,603] =[604,605] name[606,611] .[611,612] name[612,621] [[621,622] name[622,628] .[628,629] name[629,637] ][637,638] ;[638,639] name[640,645] .[645,646] name[646,655] [[655,656] name[656,662] .[662,663] name[663,671] ][671,672] =[673,674] function[675,683] *[683,684] ([685,686] )[686,687] {[688,689] name[691,696] num[697,698] ;[698,699] }[700,701] ;[701,702] name[703,710] .[710,711] name[711,714] ([714,715] name[715,718] ([718,719] num[719,720] ,[720,721] ...[722,725] [[725,726] ,[726,727] num[728,729] ,[729,730] ,[731,732] ][732,733] ,[733,734] num[735,736] )[736,737] )[737,738] ;[738,739] name[740,747] .[747,748] name[748,751] ([751,752] new[752,755] name[756,759] ([759,760] num[760,761] ,[761,762] ...[763,766] [[766,767] ,[767,768] num[769,770] ,[770,771] ,[772,773] ][773,774] ,[774,775] num[776,777] )[777,778] .[778,779] name[779,784] )[784,785] ;[785,786] name[787,792] .[792,793] name[793,802] [[802,803] name[803,809] .[809,810] name[810,818] ][818,819] =[820,821] name[822,830] ;[830,831] end=832
```

## parses: tree

```
Program[0,832] sourceType="module"
  body[0]: FunctionDeclaration[0,177]
    id: Identifier[9,12] name="foo"
    body: BlockStatement[15,177]
      body[0]: VariableDeclaration[18,54] kind="var"
        declarations: VariableDeclarator[22,53]
          id: Identifier[22,28] name="result"
          init: BinaryExpression[31,53] operator="+"
            left: MemberExpression[31,47]
              object: Identifier[31,40] name="arguments"
              property: Identifier[41,47] name="length"
            right: Literal[50,53] value=":" raw="\":\""
      body[1]: ForStatement[56,159]
        init: VariableDeclaration[61,74] kind="var"
          declarations: VariableDeclarator[65,74]
            id: Identifier[65,70] name="index"
            init: Literal[73,74] value=0 raw="0"
        test: BinaryExpression[76,100] operator="<"
          left: Identifier[76,81] name="index"
          right: MemberExpression[84,100]
            object: Identifier[84,93] name="arguments"
            property: Identifier[94,100] name="length"
        update: UpdateExpression[102,109] operator="++"
          argument: Identifier[102,107] name="index"
        body: BlockStatement[111,159]
          body: ExpressionStatement[115,156]
            expression: AssignmentExpression[115,155] operator="+="
              left: Identifier[115,121] name="result"
              right: BinaryExpression[125,155] operator="+"
                left: CallExpression[125,149]
                  callee: Identifier[125,131] name="String"
                  arguments: MemberExpression[132,148] computed
                    object: Identifier[132,141] name="arguments"
                    property: Identifier[142,147] name="index"
                right: Literal[152,155] value="," raw="\",\""
      body[2]: ReturnStatement[161,175]
        argument: Identifier[168,174] name="result"
  body[1]: FunctionDeclaration[178,238]
    id: Identifier[187,190] name="Box"
    body: BlockStatement[193,238]
      body: ExpressionStatement[196,236]
        expression: AssignmentExpression[196,235] operator="="
          left: MemberExpression[196,206]
            object: ThisExpression[196,200]
            property: Identifier[201,206] name="value"
          right: CallExpression[209,235]
            callee: MemberExpression[209,218]
              object: Identifier[209,212] name="foo"
              property: Identifier[213,218] name="apply"
            arguments[0]: Literal[219,223] raw="null"
            arguments[1]: Identifier[225,234] name="arguments"
  body[2]: ExpressionStatement[239,262]
    expression: AssignmentExpression[239,261] operator="="
      left: MemberExpression[239,257] computed
        object: MemberExpression[239,254]
          object: Identifier[239,244] name="Array"
          property: Identifier[245,254] name="prototype"
        property: Literal[255,256] value=0 raw="0"
      right: Literal[260,261] value=7 raw="7"
  body[3]: ExpressionStatement[263,299]
    expression: CallExpression[263,298]
      callee: MemberExpression[263,274]
        object: Identifier[263,270] name="console"
        property: Identifier[271,274] name="log"
      arguments: CallExpression[275,297]
        callee: Identifier[275,278] name="foo"
        arguments[0]: Literal[279,280] value=1 raw="1"
        arguments[1]: SpreadElement[282,293]
          argument: ArrayExpression[285,293]
            elements[0]: null
            elements[1]: Literal[288,289] value=2 raw="2"
            elements[2]: null
        arguments[2]: Literal[295,296] value=3 raw="3"
  body[4]: ExpressionStatement[300,346]
    expression: CallExpression[300,345]
      callee: MemberExpression[300,311]
        object: Identifier[300,307] name="console"
        property: Identifier[308,311] name="log"
      arguments: MemberExpression[312,344]
        object: NewExpression[312,338]
          callee: Identifier[316,319] name="Box"
          arguments[0]: Literal[320,321] value=1 raw="1"
          arguments[1]: SpreadElement[323,334]
            argument: ArrayExpression[326,334]
              elements[0]: null
              elements[1]: Literal[329,330] value=2 raw="2"
              elements[2]: null
          arguments[2]: Literal[336,337] value=3 raw="3"
        property: Identifier[339,344] name="value"
  body[5]: ExpressionStatement[347,373]
    expression: UnaryExpression[347,372] prefix operator="delete"
      argument: MemberExpression[354,372] computed
        object: MemberExpression[354,369]
          object: Identifier[354,359] name="Array"
          property: Identifier[360,369] name="prototype"
        property: Literal[370,371] value=0 raw="0"
  body[6]: VariableDeclaration[374,390] kind="var"
    declarations: VariableDeclarator[378,389]
      id: Identifier[378,384] name="events"
      init: Literal[387,389] raw="\"\""
  body[7]: ExpressionStatement[391,517]
    expression: CallExpression[391,516]
      callee: MemberExpression[391,412]
        object: Identifier[391,397] name="Object"
        property: Identifier[398,412] name="defineProperty"
      arguments[0]: MemberExpression[413,429]
        object: Identifier[413,419] name="Object"
        property: Identifier[420,429] name="prototype"
      arguments[1]: Literal[431,434] value="2" raw="\"2\""
      arguments[2]: ObjectExpression[436,515]
        properties[0]: Property[439,457] kind="init"
          key: Identifier[439,451] name="configurable"
          value: Literal[453,457] value=true raw="true"
        properties[1]: Property[460,513] kind="init"
          key: Identifier[460,463] name="get"
          value: FunctionExpression[465,513]
            body: BlockStatement[477,513]
              body[0]: ExpressionStatement[481,498]
                expression: AssignmentExpression[481,497] operator="+="
                  left: Identifier[481,487] name="events"
                  right: Literal[491,497] value="get;" raw="\"get;\""
              body[1]: ReturnStatement[501,510]
                argument: Literal[508,509] value=9 raw="9"
  body[8]: ExpressionStatement[518,562]
    expression: CallExpression[518,561]
      callee: MemberExpression[518,529]
        object: Identifier[518,525] name="console"
        property: Identifier[526,529] name="log"
      arguments[0]: CallExpression[530,552]
        callee: Identifier[530,533] name="foo"
        arguments[0]: Literal[534,535] value=1 raw="1"
        arguments[1]: SpreadElement[537,548]
          argument: ArrayExpression[540,548]
            elements[0]: null
            elements[1]: Literal[543,544] value=2 raw="2"
            elements[2]: null
        arguments[2]: Literal[550,551] value=3 raw="3"
      arguments[1]: Identifier[554,560] name="events"
  body[9]: ExpressionStatement[563,590]
    expression: UnaryExpression[563,589] prefix operator="delete"
      argument: MemberExpression[570,589] computed
        object: MemberExpression[570,586]
          object: Identifier[570,576] name="Object"
          property: Identifier[577,586] name="prototype"
        property: Literal[587,588] value=2 raw="2"
  body[10]: VariableDeclaration[591,639] kind="var"
    declarations: VariableDeclarator[595,638]
      id: Identifier[595,603] name="original"
      init: MemberExpression[606,638] computed
        object: MemberExpression[606,621]
          object: Identifier[606,611] name="Array"
          property: Identifier[612,621] name="prototype"
        property: MemberExpression[622,637]
          object: Identifier[622,628] name="Symbol"
          property: Identifier[629,637] name="iterator"
  body[11]: ExpressionStatement[640,702]
    expression: AssignmentExpression[640,701] operator="="
      left: MemberExpression[640,672] computed
        object: MemberExpression[640,655]
          object: Identifier[640,645] name="Array"
          property: Identifier[646,655] name="prototype"
        property: MemberExpression[656,671]
          object: Identifier[656,662] name="Symbol"
          property: Identifier[663,671] name="iterator"
      right: FunctionExpression[675,701] generator
        body: BlockStatement[688,701]
          body: ExpressionStatement[691,699]
            expression: YieldExpression[691,698]
              argument: Literal[697,698] value=8 raw="8"
  body[12]: ExpressionStatement[703,739]
    expression: CallExpression[703,738]
      callee: MemberExpression[703,714]
        object: Identifier[703,710] name="console"
        property: Identifier[711,714] name="log"
      arguments: CallExpression[715,737]
        callee: Identifier[715,718] name="foo"
        arguments[0]: Literal[719,720] value=1 raw="1"
        arguments[1]: SpreadElement[722,733]
          argument: ArrayExpression[725,733]
            elements[0]: null
            elements[1]: Literal[728,729] value=2 raw="2"
            elements[2]: null
        arguments[2]: Literal[735,736] value=3 raw="3"
  body[13]: ExpressionStatement[740,786]
    expression: CallExpression[740,785]
      callee: MemberExpression[740,751]
        object: Identifier[740,747] name="console"
        property: Identifier[748,751] name="log"
      arguments: MemberExpression[752,784]
        object: NewExpression[752,778]
          callee: Identifier[756,759] name="Box"
          arguments[0]: Literal[760,761] value=1 raw="1"
          arguments[1]: SpreadElement[763,774]
            argument: ArrayExpression[766,774]
              elements[0]: null
              elements[1]: Literal[769,770] value=2 raw="2"
              elements[2]: null
          arguments[2]: Literal[776,777] value=3 raw="3"
        property: Identifier[779,784] name="value"
  body[14]: ExpressionStatement[787,831]
    expression: AssignmentExpression[787,830] operator="="
      left: MemberExpression[787,819] computed
        object: MemberExpression[787,802]
          object: Identifier[787,792] name="Array"
          property: Identifier[793,802] name="prototype"
        property: MemberExpression[803,818]
          object: Identifier[803,809] name="Symbol"
          property: Identifier[810,818] name="iterator"
      right: Identifier[822,830] name="original"
```

## prints {"mode":"beautify"}: code

```
function foo() {
  var result = arguments.length + ":";
  for (var index = 0; index < arguments.length; index++) {
    result += String(arguments[index]) + ",";
  }
  return result;
}
function Box() {
  this.value = foo.apply(null, arguments);
}
Array.prototype[0] = 7;
console.log(foo(1, ...[, 2, ,], 3));
console.log(new Box(1, ...[, 2, ,], 3).value);
delete Array.prototype[0];
var events = "";
Object.defineProperty(
  Object.prototype,
  "2",
  {
    configurable: true,
    get: function () {
      events += "get;";
      return 9;
    },
  }
);
console.log(foo(1, ...[, 2, ,], 3), events);
delete Object.prototype[2];
var original = Array.prototype[Symbol.iterator];
Array.prototype[Symbol.iterator] = function* () {
  yield 8;
};
console.log(foo(1, ...[, 2, ,], 3));
console.log(new Box(1, ...[, 2, ,], 3).value);
Array.prototype[Symbol.iterator] = original;
```

## prints {"mode":"minify"}: code

```
function foo(){var result=arguments.length+":";for(var index=0;index<arguments.length;index++){result+=String(arguments[index])+","}return result}function Box(){this.value=foo.apply(null,arguments)}Array.prototype[0]=7;console.log(foo(1,...[,2,,],3));console.log(new Box(1,...[,2,,],3).value);delete Array.prototype[0];var events="";Object.defineProperty(Object.prototype,"2",{configurable:true,get:function(){events+="get;";return 9}});console.log(foo(1,...[,2,,],3),events);delete Object.prototype[2];var original=Array.prototype[Symbol.iterator];Array.prototype[Symbol.iterator]=function*(){yield 8};console.log(foo(1,...[,2,,],3));console.log(new Box(1,...[,2,,],3).value);Array.prototype[Symbol.iterator]=original;
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":false,"ecma":2020}: code

```
function foo(){for(var result=arguments.length+`:`,index=0;index<arguments.length;index++)result+=String(arguments[index])+`,`;return result}function Box(){this.value=foo.apply(null,arguments)}Array.prototype[0]=7,console.log(foo(1,...[,2,,],3)),console.log(new Box(1,...[,2,,],3).value),delete Array.prototype[0];var events=``;Object.defineProperty(Object.prototype,"2",{configurable:!0,get:function(){return events+=`get;`,9}}),console.log(foo(1,...[,2,,],3),events),delete Object.prototype[2];var original=Array.prototype[Symbol.iterator];Array.prototype[Symbol.iterator]=function*(){yield 8},console.log(foo(1,...[,2,,],3)),console.log(new Box(1,...[,2,,],3).value),Array.prototype[Symbol.iterator]=original;
```

## prints {"mode":"copy"}: code

```
function foo() {
	var result = arguments.length + ":";
	for (var index = 0; index < arguments.length; index++) {
		result += String(arguments[index]) + ",";
	}
	return result;
}
function Box() {
	this.value = foo.apply(null, arguments);
}
Array.prototype[0] = 7;
console.log(foo(1, ...[, 2, ,], 3));
console.log(new Box(1, ...[, 2, ,], 3).value);
delete Array.prototype[0];
var events = "";
Object.defineProperty(Object.prototype, "2", {
	configurable: true,
	get: function () {
		events += "get;";
		return 9;
	}
});
console.log(foo(1, ...[, 2, ,], 3), events);
delete Object.prototype[2];
var original = Array.prototype[Symbol.iterator];
Array.prototype[Symbol.iterator] = function* () {
	yield 8;
};
console.log(foo(1, ...[, 2, ,], 3));
console.log(new Box(1, ...[, 2, ,], 3).value);
Array.prototype[Symbol.iterator] = original;

```
