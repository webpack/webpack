## tokenizes: tokens

```
comment[0,63|2,63|0,2]// name[64,71] .[71,72] name[72,75] ([75,76] ([78,79] function[79,87] ([88,89] name[89,94] )[94,95] {[96,97] var[100,103] name[104,108] =[109,110] name[111,116] +/-[117,118] num[119,120] ;[120,121] return[124,130] [[131,132] name[132,136] ,[136,137] name[138,142] ,[142,143] name[144,149] ,[149,150] name[151,156] ][156,157] ;[157,158] }[160,161] )[161,162] ([162,163] num[163,164] )[164,165] ,[165,166] ([168,169] function[169,177] ([178,179] name[179,184] )[184,185] {[186,187] const[190,195] name[196,200] =[201,202] num[203,204] *[205,206] name[207,212] ;[212,213] return[216,222] [[223,224] name[224,228] ,[228,229] name[230,234] ,[234,235] name[236,240] ][240,241] ;[241,242] }[244,245] )[245,246] ([246,247] num[247,248] )[248,249] )[250,251] ;[251,252] comment[253,324|255,324|253,255]// name[325,332] .[332,333] name[333,336] ([336,337] ([339,340] function[340,348] ([349,350] name[350,355] )[355,356] {[357,358] const[361,366] name[367,371] =[372,373] name[374,379] +/-[380,381] string[382,391|383,390]="-suffix" ;[391,392] return[395,401] [[402,403] name[403,407] ,[407,408] name[409,413] ,[413,414] name[415,419] ][419,420] ;[420,421] }[423,424] )[424,425] ([425,426] string[426,434|427,433]="prefix" )[434,435] ,[435,436] ([438,439] function[439,447] ([448,449] name[449,454] )[454,455] {[456,457] const[460,465] name[466,470] =[471,472] name[473,478] /[479,480] num[481,482] ;[482,483] return[486,492] [[493,494] name[494,498] ,[498,499] name[500,504] ,[504,505] name[506,510] ][510,511] ;[511,512] }[514,515] )[515,516] ([516,517] num[517,518] )[518,519] ,[519,520] ([522,523] function[523,531] ([532,533] name[533,538] )[538,539] {[540,541] const[544,549] name[550,557] =[558,559] name[560,565] +/-[566,567] num[568,569] ;[569,570] return[573,579] [[580,581] name[581,588] ,[588,589] name[590,597] ,[597,598] name[599,604] ][604,605] ;[605,606] }[608,609] )[609,610] ([610,611] name[611,617] ([617,618] name[618,622] .[622,623] name[623,626] ([626,627] )[627,628] </>/<=/>=[629,630] num[631,632] )[632,633] )[633,634] )[635,636] ;[636,637] comment[638,677|640,677|638,640]// name[678,685] .[685,686] name[686,689] ([689,690] ([692,693] function[693,701] ([702,703] name[703,708] )[708,709] {[710,711] const[714,719] name[720,724] =[725,726] ([727,728] )[728,729] =>[730,732] name[733,737] ;[737,738] var[741,744] name[745,750] =[751,752] name[753,757] ([757,758] )[758,759] ;[759,760] var[763,766] name[767,771] =[772,773] name[774,779] +/-[780,781] num[782,783] ;[783,784] return[787,793] [[794,795] name[795,800] ,[800,801] name[802,806] ,[806,807] name[808,812] ,[812,813] name[814,818] ([818,819] )[819,820] ][820,821] ;[821,822] }[824,825] )[825,826] ([826,827] num[827,828] )[828,829] )[830,831] ;[831,832] end=833
```

## parses: tree

```
Program[0,833] sourceType="module"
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
  body[1]: ExpressionStatement[325,637]
    expression: CallExpression[325,636]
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
      arguments[2]: CallExpression[522,634]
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
        arguments: CallExpression[611,633]
          callee: Identifier[611,617] name="Number"
          arguments: BinaryExpression[618,632] operator=">"
            left: CallExpression[618,628]
              callee: MemberExpression[618,626]
                object: Identifier[618,622] name="Date"
                property: Identifier[623,626] name="now"
            right: Literal[631,632] value=0 raw="0"
  body[2]: ExpressionStatement[678,832]
    expression: CallExpression[678,831]
      callee: MemberExpression[678,689]
        object: Identifier[678,685] name="console"
        property: Identifier[686,689] name="log"
      arguments: CallExpression[692,829]
        callee: FunctionExpression[693,825]
          params: Identifier[703,708] name="value"
          body: BlockStatement[710,825]
            body[0]: VariableDeclaration[714,738] kind="const"
              declarations: VariableDeclarator[720,737]
                id: Identifier[720,724] name="read"
                init: ArrowFunctionExpression[727,737] expression
                  body: Identifier[733,737] name="next"
            body[1]: VariableDeclaration[741,760] kind="var"
              declarations: VariableDeclarator[745,759]
                id: Identifier[745,750] name="early"
                init: CallExpression[753,759]
                  callee: Identifier[753,757] name="read"
            body[2]: VariableDeclaration[763,784] kind="var"
              declarations: VariableDeclarator[767,783]
                id: Identifier[767,771] name="next"
                init: BinaryExpression[774,783] operator="+"
                  left: Identifier[774,779] name="value"
                  right: Literal[782,783] value=1 raw="1"
            body[3]: ReturnStatement[787,822]
              argument: ArrayExpression[794,821]
                elements[0]: Identifier[795,800] name="early"
                elements[1]: Identifier[802,806] name="next"
                elements[2]: Identifier[808,812] name="next"
                elements[3]: CallExpression[814,820]
                  callee: Identifier[814,818] name="read"
        arguments: Literal[827,828] value=1 raw="1"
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
  }(Number(Date.now() > 0))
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
console.log(function(value){var next=value+1;return[next,next,value,value]}(1),function(value){const next=2*value;return[next,next,next]}(4));console.log(function(value){const text=value+"-suffix";return[text,text,text]}("prefix"),function(value){const long=value/7;return[long,long,long]}(1),function(value){const unknown=value+1;return[unknown,unknown,value]}(Number(Date.now()>0)));console.log(function(value){const read=()=>next;var early=read();var next=value+1;return[early,next,next,read()]}(1));
```

## prints {"mode":"minify","mangle":true}: code

```
console.log([2,2,1,1],[8,8,8]),console.log(function(){let e="prefix-suffix";return[e,e,e]}(),function(){let e=1/7;return[e,e,e]}(),function(n){let e=n+1;return[e,e,n]}(Number(Date.now()>0))),console.log(function(){var e=t,t=2;return[e,t,t,t]}());
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":true}: code

```
console.log([2,2,1,1],[8,8,8]),console.log(function(){let e="prefix-suffix";return[e,e,e]}(),function(){let e=1/7;return[e,e,e]}(),function(n){let e=n+1;return[e,e,n]}(Number(Date.now()>0))),console.log(function(){var e=t,t=2;return[e,t,t,t]}());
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
	})(Number(Date.now() > 0))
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
