## tokenizes: tokens

```
comment[0,63|2,63|0,2]// name[64,71] .[71,72] name[72,75] ([75,76] ([78,79] function[79,87] ([88,89] name[89,94] )[94,95] {[96,97] var[100,103] name[104,108] =[109,110] name[111,116] +/-[117,118] num[119,120] ;[120,121] return[124,130] [[131,132] name[132,136] ,[136,137] name[138,142] ,[142,143] name[144,149] ,[149,150] name[151,156] ][156,157] ;[157,158] }[160,161] )[161,162] ([162,163] num[163,164] )[164,165] ,[165,166] ([168,169] function[169,177] ([178,179] name[179,184] )[184,185] {[186,187] const[190,195] name[196,200] =[201,202] num[203,204] *[205,206] name[207,212] ;[212,213] return[216,222] [[223,224] name[224,228] ,[228,229] name[230,234] ,[234,235] name[236,240] ][240,241] ;[241,242] }[244,245] )[245,246] ([246,247] num[247,248] )[248,249] )[250,251] ;[251,252] comment[253,324|255,324|253,255]// name[325,332] .[332,333] name[333,336] ([336,337] ([339,340] function[340,348] ([349,350] name[350,355] )[355,356] {[357,358] const[361,366] name[367,371] =[372,373] name[374,379] +/-[380,381] string[382,391|383,390]="-suffix" ;[391,392] return[395,401] [[402,403] name[403,407] ,[407,408] name[409,413] ,[413,414] name[415,419] ][419,420] ;[420,421] }[423,424] )[424,425] ([425,426] string[426,434|427,433]="prefix" )[434,435] ,[435,436] ([438,439] function[439,447] ([448,449] name[449,454] )[454,455] {[456,457] const[460,465] name[466,470] =[471,472] name[473,478] /[479,480] num[481,482] ;[482,483] return[486,492] [[493,494] name[494,498] ,[498,499] name[500,504] ,[504,505] name[506,510] ][510,511] ;[511,512] }[514,515] )[515,516] ([516,517] num[517,518] )[518,519] ,[519,520] ([522,523] function[523,531] ([532,533] name[533,538] )[538,539] {[540,541] const[544,549] name[550,557] =[558,559] name[560,565] +/-[566,567] num[568,569] ;[569,570] return[573,579] [[580,581] name[581,588] ,[588,589] name[590,597] ,[597,598] name[599,604] ][604,605] ;[605,606] }[608,609] )[609,610] ([610,611] name[611,617] ([617,618] name[618,625] .[625,626] name[626,630] .[630,631] name[631,637] </>/<=/>=[638,639] num[640,641] )[641,642] )[642,643] )[644,645] ;[645,646] comment[647,686|649,686|647,649]// name[687,694] .[694,695] name[695,698] ([698,699] ([701,702] function[702,710] ([711,712] name[712,717] )[717,718] {[719,720] const[723,728] name[729,733] =[734,735] ([736,737] )[737,738] =>[739,741] name[742,746] ;[746,747] var[750,753] name[754,759] =[760,761] name[762,766] ([766,767] )[767,768] ;[768,769] var[772,775] name[776,780] =[781,782] name[783,788] +/-[789,790] num[791,792] ;[792,793] return[796,802] [[803,804] name[804,809] ,[809,810] name[811,815] ,[815,816] name[817,821] ,[821,822] name[823,827] ([827,828] )[828,829] ][829,830] ;[830,831] }[833,834] )[834,835] ([835,836] num[836,837] )[837,838] )[839,840] ;[840,841] end=842
```

## parses: tree

```
Program[0,842] sourceType="module"
  body[0]: ExpressionStatement[64,252]
    expression: CallExpression[64,251]
      callee: MemberExpression[64,75]
        object: Identifier[64,71] name="console"
        property: Identifier[72,75] name="log"
      arguments[0]: CallExpression[78,165]
        callee: FunctionExpression[79,161]
          params: Identifier[89,94] name="value"
          body: BlockStatement[96,161]
            body[0]: VariableDeclaration[100,121] kind="var"
              declarations: VariableDeclarator[104,120]
                id: Identifier[104,108] name="next"
                init: BinaryExpression[111,120] operator="+"
                  left: Identifier[111,116] name="value"
                  right: Literal[119,120] value=1 raw="1"
            body[1]: ReturnStatement[124,158]
              argument: ArrayExpression[131,157]
                elements[0]: Identifier[132,136] name="next"
                elements[1]: Identifier[138,142] name="next"
                elements[2]: Identifier[144,149] name="value"
                elements[3]: Identifier[151,156] name="value"
        arguments: Literal[163,164] value=1 raw="1"
      arguments[1]: CallExpression[168,249]
        callee: FunctionExpression[169,245]
          params: Identifier[179,184] name="value"
          body: BlockStatement[186,245]
            body[0]: VariableDeclaration[190,213] kind="const"
              declarations: VariableDeclarator[196,212]
                id: Identifier[196,200] name="next"
                init: BinaryExpression[203,212] operator="*"
                  left: Literal[203,204] value=2 raw="2"
                  right: Identifier[207,212] name="value"
            body[1]: ReturnStatement[216,242]
              argument: ArrayExpression[223,241]
                elements[0]: Identifier[224,228] name="next"
                elements[1]: Identifier[230,234] name="next"
                elements[2]: Identifier[236,240] name="next"
        arguments: Literal[247,248] value=4 raw="4"
  body[1]: ExpressionStatement[325,646]
    expression: CallExpression[325,645]
      callee: MemberExpression[325,336]
        object: Identifier[325,332] name="console"
        property: Identifier[333,336] name="log"
      arguments[0]: CallExpression[339,435]
        callee: FunctionExpression[340,424]
          params: Identifier[350,355] name="value"
          body: BlockStatement[357,424]
            body[0]: VariableDeclaration[361,392] kind="const"
              declarations: VariableDeclarator[367,391]
                id: Identifier[367,371] name="text"
                init: BinaryExpression[374,391] operator="+"
                  left: Identifier[374,379] name="value"
                  right: Literal[382,391] value="-suffix" raw="\"-suffix\""
            body[1]: ReturnStatement[395,421]
              argument: ArrayExpression[402,420]
                elements[0]: Identifier[403,407] name="text"
                elements[1]: Identifier[409,413] name="text"
                elements[2]: Identifier[415,419] name="text"
        arguments: Literal[426,434] value="prefix" raw="\"prefix\""
      arguments[1]: CallExpression[438,519]
        callee: FunctionExpression[439,515]
          params: Identifier[449,454] name="value"
          body: BlockStatement[456,515]
            body[0]: VariableDeclaration[460,483] kind="const"
              declarations: VariableDeclarator[466,482]
                id: Identifier[466,470] name="long"
                init: BinaryExpression[473,482] operator="/"
                  left: Identifier[473,478] name="value"
                  right: Literal[481,482] value=7 raw="7"
            body[1]: ReturnStatement[486,512]
              argument: ArrayExpression[493,511]
                elements[0]: Identifier[494,498] name="long"
                elements[1]: Identifier[500,504] name="long"
                elements[2]: Identifier[506,510] name="long"
        arguments: Literal[517,518] value=1 raw="1"
      arguments[2]: CallExpression[522,643]
        callee: FunctionExpression[523,609]
          params: Identifier[533,538] name="value"
          body: BlockStatement[540,609]
            body[0]: VariableDeclaration[544,570] kind="const"
              declarations: VariableDeclarator[550,569]
                id: Identifier[550,557] name="unknown"
                init: BinaryExpression[560,569] operator="+"
                  left: Identifier[560,565] name="value"
                  right: Literal[568,569] value=1 raw="1"
            body[1]: ReturnStatement[573,606]
              argument: ArrayExpression[580,605]
                elements[0]: Identifier[581,588] name="unknown"
                elements[1]: Identifier[590,597] name="unknown"
                elements[2]: Identifier[599,604] name="value"
        arguments: CallExpression[611,642]
          callee: Identifier[611,617] name="Number"
          arguments: BinaryExpression[618,641] operator=">"
            left: MemberExpression[618,637]
              object: MemberExpression[618,630]
                object: Identifier[618,625] name="process"
                property: Identifier[626,630] name="argv"
              property: Identifier[631,637] name="length"
            right: Literal[640,641] value=0 raw="0"
  body[2]: ExpressionStatement[687,841]
    expression: CallExpression[687,840]
      callee: MemberExpression[687,698]
        object: Identifier[687,694] name="console"
        property: Identifier[695,698] name="log"
      arguments: CallExpression[701,838]
        callee: FunctionExpression[702,834]
          params: Identifier[712,717] name="value"
          body: BlockStatement[719,834]
            body[0]: VariableDeclaration[723,747] kind="const"
              declarations: VariableDeclarator[729,746]
                id: Identifier[729,733] name="read"
                init: ArrowFunctionExpression[736,746] expression
                  body: Identifier[742,746] name="next"
            body[1]: VariableDeclaration[750,769] kind="var"
              declarations: VariableDeclarator[754,768]
                id: Identifier[754,759] name="early"
                init: CallExpression[762,768]
                  callee: Identifier[762,766] name="read"
            body[2]: VariableDeclaration[772,793] kind="var"
              declarations: VariableDeclarator[776,792]
                id: Identifier[776,780] name="next"
                init: BinaryExpression[783,792] operator="+"
                  left: Identifier[783,788] name="value"
                  right: Literal[791,792] value=1 raw="1"
            body[3]: ReturnStatement[796,831]
              argument: ArrayExpression[803,830]
                elements[0]: Identifier[804,809] name="early"
                elements[1]: Identifier[811,815] name="next"
                elements[2]: Identifier[817,821] name="next"
                elements[3]: CallExpression[823,829]
                  callee: Identifier[823,827] name="read"
        arguments: Literal[836,837] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
console.log(
  function (value) {
    var next = value + 1;
    return [next, next, value, value];
  }(1),
  function (value) {
    const next = 2 * value;
    return [next, next, next];
  }(4)
);
console.log(
  function (value) {
    const text = value + "-suffix";
    return [text, text, text];
  }("prefix"),
  function (value) {
    const long = value / 7;
    return [long, long, long];
  }(1),
  function (value) {
    const unknown = value + 1;
    return [unknown, unknown, value];
  }(Number(process.argv.length > 0))
);
console.log(
  function (value) {
    const read = () => next;
    var early = read();
    var next = value + 1;
    return [early, next, next, read()];
  }(1)
);
```

## prints {"mode":"minify"}: code

```
console.log(function(value){var next=value+1;return[next,next,value,value]}(1),function(value){const next=2*value;return[next,next,next]}(4));console.log(function(value){const text=value+"-suffix";return[text,text,text]}("prefix"),function(value){const long=value/7;return[long,long,long]}(1),function(value){const unknown=value+1;return[unknown,unknown,value]}(Number(process.argv.length>0)));console.log(function(value){const read=()=>next;var early=read();var next=value+1;return[early,next,next,read()]}(1));
```

## prints {"mode":"minify","mangle":true}: code

```
console.log([2,2,1,1],[8,8,8]),console.log(function(){let e="prefix-suffix";return[e,e,e]}(),function(){let e=1/7;return[e,e,e]}(),function(n){let e=n+1;return[e,e,n]}(Number(process.argv.length>0))),console.log(function(){var e=t,t=2;return[e,t,t,t]}());
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":true}: code

```
console.log([2,2,1,1],[8,8,8]),console.log(function(){let e="prefix-suffix";return[e,e,e]}(),function(){let e=1/7;return[e,e,e]}(),function(n){let e=n+1;return[e,e,n]}(Number(process.argv.length>0))),console.log(function(){var e=t,t=2;return[e,t,t,t]}());
```

## prints {"mode":"copy"}: code

```
// What a parameter's constant computes folds where it is read.
console.log(
	(function (value) {
		var next = value + 1;
		return [next, next, value, value];
	})(1),
	(function (value) {
		const next = 2 * value;
		return [next, next, next];
	})(4)
);
// A string, a number no digit spells or an unknown one keeps its name.
console.log(
	(function (value) {
		const text = value + "-suffix";
		return [text, text, text];
	})("prefix"),
	(function (value) {
		const long = value / 7;
		return [long, long, long];
	})(1),
	(function (value) {
		const unknown = value + 1;
		return [unknown, unknown, value];
	})(Number(process.argv.length > 0))
);
// Read before it is set, it stays too.
console.log(
	(function (value) {
		const read = () => next;
		var early = read();
		var next = value + 1;
		return [early, next, next, read()];
	})(1)
);

```
