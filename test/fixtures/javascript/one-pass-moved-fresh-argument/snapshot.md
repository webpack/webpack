## tokenizes: tokens

```
comment[0,76|2,76|0,2]// comment[77,132|79,132|77,79]// function[133,141] name[142,146] ([146,147] name[147,148] )[148,149] {[150,151] return[153,159] typeof[160,166] name[167,168] ;[168,169] }[170,171] name[172,179] .[179,180] name[180,183] ([183,184] name[184,188] ([188,189] [[189,190] ][190,191] )[191,192] )[192,193] ;[193,194] function[195,203] name[204,209] ([209,210] name[210,214] )[214,215] {[216,217] var[219,222] name[223,227] ;[227,228] return[230,236] name[237,241] .[241,242] name[242,248] ;[248,249] }[250,251] name[252,259] .[259,260] name[260,263] ([263,264] name[264,269] ([269,270] [[270,271] num[271,272] ,[272,273] num[274,275] ][275,276] )[276,277] )[277,278] ;[278,279] function[280,288] name[289,295] ([295,296] name[296,299] )[299,300] {[301,302] return[304,310] name[311,314] .[314,315] name[315,318] ([318,319] )[319,320] ;[320,321] }[322,323] name[324,331] .[331,332] name[332,335] ([335,336] name[336,342] ([342,343] {[343,344] name[345,348] :[348,349] function[350,358] ([359,360] )[360,361] {[362,363] return[364,370] num[371,372] ;[372,373] }[374,375] }[376,377] )[377,378] )[378,379] ;[379,380] function[381,389] name[390,396] ([396,397] name[397,399] )[399,400] {[401,402] return[404,410] name[411,413] ([413,414] )[414,415] ;[415,416] }[417,418] name[419,426] .[426,427] name[427,430] ([430,431] name[431,437] ([437,438] function[438,446] ([447,448] )[448,449] {[450,451] return[452,458] num[459,461] ;[461,462] }[463,464] )[464,465] )[465,466] ;[466,467] var[468,471] name[472,473] =[474,475] string[476,483|477,482]="outer" ;[483,484] function[485,493] name[494,500] ([500,501] name[501,503] )[503,504] {[505,506] var[508,511] name[512,513] =[514,515] string[516,523|517,522]="inner" ;[523,524] return[526,532] name[533,535] ([535,536] )[536,537] ;[537,538] }[539,540] name[541,548] .[548,549] name[549,552] ([552,553] name[553,559] ([559,560] function[560,568] ([569,570] )[570,571] {[572,573] return[574,580] name[581,582] ;[582,583] }[584,585] )[585,586] )[586,587] ;[587,588] var[589,592] name[593,594] =[595,596] num[597,598] ;[598,599] function[600,608] name[609,614] ([614,615] name[615,616] ,[616,617] name[618,619] )[619,620] {[621,622] return[624,630] name[631,632] +/-[633,634] name[635,636] .[636,637] name[637,638] ;[638,639] }[640,641] name[642,649] .[649,650] name[650,653] ([653,654] name[654,659] ([659,660] {[660,661] name[662,663] :[663,664] num[665,666] }[667,668] ,[668,669] name[670,671] ++/--[671,673] )[673,674] ,[674,675] name[676,677] )[677,678] ;[678,679] end=680
```

## parses: tree

```
Program[0,680] sourceType="module"
  body[0]: FunctionDeclaration[133,171]
    id: Identifier[142,146] name="kind"
    params: Identifier[147,148] name="a"
    body: BlockStatement[150,171]
      body: ReturnStatement[153,169]
        argument: UnaryExpression[160,168] prefix operator="typeof"
          argument: Identifier[167,168] name="a"
  body[1]: ExpressionStatement[172,194]
    expression: CallExpression[172,193]
      callee: MemberExpression[172,183]
        object: Identifier[172,179] name="console"
        property: Identifier[180,183] name="log"
      arguments: CallExpression[184,192]
        callee: Identifier[184,188] name="kind"
        arguments: ArrayExpression[189,191]
  body[2]: FunctionDeclaration[195,251]
    id: Identifier[204,209] name="first"
    params: Identifier[210,214] name="list"
    body: BlockStatement[216,251]
      body[0]: VariableDeclaration[219,228] kind="var"
        declarations: VariableDeclarator[223,227]
          id: Identifier[223,227] name="list"
      body[1]: ReturnStatement[230,249]
        argument: MemberExpression[237,248]
          object: Identifier[237,241] name="list"
          property: Identifier[242,248] name="length"
  body[3]: ExpressionStatement[252,279]
    expression: CallExpression[252,278]
      callee: MemberExpression[252,263]
        object: Identifier[252,259] name="console"
        property: Identifier[260,263] name="log"
      arguments: CallExpression[264,277]
        callee: Identifier[264,269] name="first"
        arguments: ArrayExpression[270,276]
          elements[0]: Literal[271,272] value=1 raw="1"
          elements[1]: Literal[274,275] value=2 raw="2"
  body[4]: FunctionDeclaration[280,323]
    id: Identifier[289,295] name="picked"
    params: Identifier[296,299] name="obj"
    body: BlockStatement[301,323]
      body: ReturnStatement[304,321]
        argument: CallExpression[311,320]
          callee: MemberExpression[311,318]
            object: Identifier[311,314] name="obj"
            property: Identifier[315,318] name="bar"
  body[5]: ExpressionStatement[324,380]
    expression: CallExpression[324,379]
      callee: MemberExpression[324,335]
        object: Identifier[324,331] name="console"
        property: Identifier[332,335] name="log"
      arguments: CallExpression[336,378]
        callee: Identifier[336,342] name="picked"
        arguments: ObjectExpression[343,377]
          properties: Property[345,375] kind="init"
            key: Identifier[345,348] name="bar"
            value: FunctionExpression[350,375]
              body: BlockStatement[362,375]
                body: ReturnStatement[364,373]
                  argument: Literal[371,372] value=2 raw="2"
  body[6]: FunctionDeclaration[381,418]
    id: Identifier[390,396] name="called"
    params: Identifier[397,399] name="fn"
    body: BlockStatement[401,418]
      body: ReturnStatement[404,416]
        argument: CallExpression[411,415]
          callee: Identifier[411,413] name="fn"
  body[7]: ExpressionStatement[419,467]
    expression: CallExpression[419,466]
      callee: MemberExpression[419,430]
        object: Identifier[419,426] name="console"
        property: Identifier[427,430] name="log"
      arguments: CallExpression[431,465]
        callee: Identifier[431,437] name="called"
        arguments: FunctionExpression[438,464]
          body: BlockStatement[450,464]
            body: ReturnStatement[452,462]
              argument: Literal[459,461] value=42 raw="42"
  body[8]: VariableDeclaration[468,484] kind="var"
    declarations: VariableDeclarator[472,483]
      id: Identifier[472,473] name="x"
      init: Literal[476,483] value="outer" raw="\"outer\""
  body[9]: FunctionDeclaration[485,540]
    id: Identifier[494,500] name="hidden"
    params: Identifier[501,503] name="fn"
    body: BlockStatement[505,540]
      body[0]: VariableDeclaration[508,524] kind="var"
        declarations: VariableDeclarator[512,523]
          id: Identifier[512,513] name="x"
          init: Literal[516,523] value="inner" raw="\"inner\""
      body[1]: ReturnStatement[526,538]
        argument: CallExpression[533,537]
          callee: Identifier[533,535] name="fn"
  body[10]: ExpressionStatement[541,588]
    expression: CallExpression[541,587]
      callee: MemberExpression[541,552]
        object: Identifier[541,548] name="console"
        property: Identifier[549,552] name="log"
      arguments: CallExpression[553,586]
        callee: Identifier[553,559] name="hidden"
        arguments: FunctionExpression[560,585]
          body: BlockStatement[572,585]
            body: ReturnStatement[574,583]
              argument: Identifier[581,582] name="x"
  body[11]: VariableDeclaration[589,599] kind="var"
    declarations: VariableDeclarator[593,598]
      id: Identifier[593,594] name="n"
      init: Literal[597,598] value=0 raw="0"
  body[12]: FunctionDeclaration[600,641]
    id: Identifier[609,614] name="after"
    params[0]: Identifier[615,616] name="a"
    params[1]: Identifier[618,619] name="b"
    body: BlockStatement[621,641]
      body: ReturnStatement[624,639]
        argument: BinaryExpression[631,638] operator="+"
          left: Identifier[631,632] name="b"
          right: MemberExpression[635,638]
            object: Identifier[635,636] name="a"
            property: Identifier[637,638] name="x"
  body[13]: ExpressionStatement[642,679]
    expression: CallExpression[642,678]
      callee: MemberExpression[642,653]
        object: Identifier[642,649] name="console"
        property: Identifier[650,653] name="log"
      arguments[0]: CallExpression[654,674]
        callee: Identifier[654,659] name="after"
        arguments[0]: ObjectExpression[660,668]
          properties: Property[662,666] kind="init"
            key: Identifier[662,663] name="x"
            value: Literal[665,666] value=1 raw="1"
        arguments[1]: UpdateExpression[670,673] operator="++"
          argument: Identifier[670,671] name="n"
      arguments[1]: Identifier[676,677] name="n"
```

## prints {"mode":"beautify"}: code

```
function kind(a) {
  return typeof a;
}
console.log(kind([]));
function first(list) {
  var list;
  return list.length;
}
console.log(first([1, 2]));
function picked(obj) {
  return obj.bar();
}
console.log(
  picked(
    {
      bar: function() {
        return 2;
      }
    }
  )
);
function called(fn) {
  return fn();
}
console.log(
  called(
    function() {
      return 42;
    }
  )
);
var x = "outer";
function hidden(fn) {
  var x = "inner";
  return fn();
}
console.log(
  hidden(
    function() {
      return x;
    }
  )
);
var n = 0;
function after(a, b) {
  return b + a.x;
}
console.log(after({ x: 1 }, n++), n);
```

## prints {"mode":"minify"}: code

```
function kind(a){return typeof a}console.log(kind([]));function first(list){var list;return list.length}console.log(first([1,2]));function picked(obj){return obj.bar()}console.log(picked({bar:function(){return 2}}));function called(fn){return fn()}console.log(called(function(){return 42}));var x="outer";function hidden(fn){var x="inner";return fn()}console.log(hidden(function(){return x}));var n=0;function after(a,b){return b+a.x}console.log(after({x:1},n++),n);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log("object"),console.log(2),console.log(2),console.log(42),console.log(function(fn){return fn()}(function(){return"outer"}));var n=0;console.log(function(b){return b+1}(n++),n);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function kind(a){return typeof a}console.log(kind([]));function first(list){return list.length}console.log(first([1,2]));function picked(obj){return obj.bar()}console.log(picked({bar:function(){return 2}}));function called(fn){return fn()}console.log(called(function(){return 42}));var x="outer";function hidden(fn){return fn()}console.log(hidden(function(){return x}));var n=0;function after(a,b){return b+a.x}console.log(after({x:1},n++),n);
```

## prints {"mode":"copy"}: code

```
// A function moved to its one call makes the literal it is passed where its
// parameter is read, as a function written there does.
function kind(a) {
	return typeof a;
}
console.log(kind([]));
function first(list) {
	var list;
	return list.length;
}
console.log(first([1, 2]));
function picked(obj) {
	return obj.bar();
}
console.log(picked({ bar: function () { return 2; } }));
function called(fn) {
	return fn();
}
console.log(called(function () { return 42; }));
var x = "outer";
function hidden(fn) {
	var x = "inner";
	return fn();
}
console.log(hidden(function () { return x; }));
var n = 0;
function after(a, b) {
	return b + a.x;
}
console.log(after({ x: 1 }, n++), n);

```
