## tokenizes: tokens

```
comment[0,75|2,75|0,2]// comment[76,131|78,131|76,78]// function[132,140] name[141,147] ([147,148] name[148,152] ,[152,153] name[154,162] ,[162,163] name[164,172] ,[172,173] name[174,180] )[180,181] {[182,183] var[185,188] name[189,198] =[199,200] name[201,209] +/-[210,211] name[212,220] ;[220,221] var[223,226] name[227,241] =[242,243] name[244,250] +/-[251,252] name[253,261] ;[261,262] return[264,270] {[271,272] name[275,280] :[280,281] {[282,283] name[284,287] :[287,288] name[289,293] ,[293,294] name[295,298] :[298,299] name[300,304] +/-[305,306] name[307,316] }[317,318] ,[318,319] name[322,325] :[325,326] {[327,328] name[329,332] :[332,333] name[334,338] +/-[339,340] name[341,355] }[356,357] ,[357,358] name[361,365] :[365,366] name[367,371] }[373,374] ;[374,375] }[376,377] comment[378,431|380,431|378,380]// var[432,435] name[436,441] =[442,443] num[444,445] ;[445,446] function[447,455] name[456,460] ([460,461] name[461,462] )[462,463] {[464,465] var[467,470] name[471,477] =[478,479] name[480,481] .[481,482] name[482,483] ++/--[483,485] ;[485,486] return[488,494] {[495,496] name[497,502] :[502,503] name[504,505] .[505,506] name[506,507] ,[507,508] name[509,515] :[515,516] name[517,523] ,[523,524] name[525,530] :[530,531] ++/--[532,534] name[534,539] }[540,541] ;[541,542] }[543,544] name[545,552] .[552,553] name[553,556] ([556,557] name[557,561] .[561,562] name[562,571] ([571,572] name[572,578] ([578,579] num[579,580] ,[580,581] num[582,583] ,[583,584] num[585,586] ,[586,587] num[588,589] )[589,590] )[590,591] ,[591,592] name[593,597] .[597,598] name[598,607] ([607,608] name[608,612] ([612,613] {[613,614] name[615,616] :[616,617] num[618,619] }[620,621] )[621,622] )[622,623] )[623,624] ;[624,625] end=626
```

## parses: tree

```
Program[0,626] sourceType="module"
  body[0]: FunctionDeclaration[132,377]
    id: Identifier[141,147] name="timing"
    params[0]: Identifier[148,152] name="base"
    params[1]: Identifier[154,162] name="startDts"
    params[2]: Identifier[164,172] name="startPts"
    params[3]: Identifier[174,180] name="endDts"
    body: BlockStatement[182,377]
      body[0]: VariableDeclaration[185,221] kind="var"
        declarations: VariableDeclarator[189,220]
          id: Identifier[189,198] name="ptsOffset"
          init: BinaryExpression[201,220] operator="-"
            left: Identifier[201,209] name="startPts"
            right: Identifier[212,220] name="startDts"
      body[1]: VariableDeclaration[223,262] kind="var"
        declarations: VariableDeclarator[227,261]
          id: Identifier[227,241] name="decodeDuration"
          init: BinaryExpression[244,261] operator="-"
            left: Identifier[244,250] name="endDts"
            right: Identifier[253,261] name="startDts"
      body[2]: ReturnStatement[264,375]
        argument: ObjectExpression[271,374]
          properties[0]: Property[275,318] kind="init"
            key: Identifier[275,280] name="start"
            value: ObjectExpression[282,318]
              properties[0]: Property[284,293] kind="init"
                key: Identifier[284,287] name="dts"
                value: Identifier[289,293] name="base"
              properties[1]: Property[295,316] kind="init"
                key: Identifier[295,298] name="pts"
                value: BinaryExpression[300,316] operator="+"
                  left: Identifier[300,304] name="base"
                  right: Identifier[307,316] name="ptsOffset"
          properties[1]: Property[322,357] kind="init"
            key: Identifier[322,325] name="end"
            value: ObjectExpression[327,357]
              properties: Property[329,355] kind="init"
                key: Identifier[329,332] name="dts"
                value: BinaryExpression[334,355] operator="+"
                  left: Identifier[334,338] name="base"
                  right: Identifier[341,355] name="decodeDuration"
          properties[2]: Property[361,371] kind="init"
            key: Identifier[361,365] name="base"
            value: Identifier[367,371] name="base"
  body[1]: VariableDeclaration[432,446] kind="var"
    declarations: VariableDeclarator[436,445]
      id: Identifier[436,441] name="count"
      init: Literal[444,445] value=0 raw="0"
  body[2]: FunctionDeclaration[447,544]
    id: Identifier[456,460] name="bump"
    params: Identifier[461,462] name="o"
    body: BlockStatement[464,544]
      body[0]: VariableDeclaration[467,486] kind="var"
        declarations: VariableDeclarator[471,485]
          id: Identifier[471,477] name="before"
          init: UpdateExpression[480,485] operator="++"
            argument: MemberExpression[480,483]
              object: Identifier[480,481] name="o"
              property: Identifier[482,483] name="k"
      body[1]: ReturnStatement[488,542]
        argument: ObjectExpression[495,541]
          properties[0]: Property[497,507] kind="init"
            key: Identifier[497,502] name="after"
            value: MemberExpression[504,507]
              object: Identifier[504,505] name="o"
              property: Identifier[506,507] name="k"
          properties[1]: Property[509,523] kind="init"
            key: Identifier[509,515] name="before"
            value: Identifier[517,523] name="before"
          properties[2]: Property[525,539] kind="init"
            key: Identifier[525,530] name="count"
            value: UpdateExpression[532,539] prefix operator="++"
              argument: Identifier[534,539] name="count"
  body[3]: ExpressionStatement[545,625]
    expression: CallExpression[545,624]
      callee: MemberExpression[545,556]
        object: Identifier[545,552] name="console"
        property: Identifier[553,556] name="log"
      arguments[0]: CallExpression[557,591]
        callee: MemberExpression[557,571]
          object: Identifier[557,561] name="JSON"
          property: Identifier[562,571] name="stringify"
        arguments: CallExpression[572,590]
          callee: Identifier[572,578] name="timing"
          arguments[0]: Literal[579,580] value=1 raw="1"
          arguments[1]: Literal[582,583] value=2 raw="2"
          arguments[2]: Literal[585,586] value=5 raw="5"
          arguments[3]: Literal[588,589] value=9 raw="9"
      arguments[1]: CallExpression[593,623]
        callee: MemberExpression[593,607]
          object: Identifier[593,597] name="JSON"
          property: Identifier[598,607] name="stringify"
        arguments: CallExpression[608,622]
          callee: Identifier[608,612] name="bump"
          arguments: ObjectExpression[613,621]
            properties: Property[615,619] kind="init"
              key: Identifier[615,616] name="k"
              value: Literal[618,619] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function timing(base, startDts, startPts, endDts) {
  var ptsOffset = startPts - startDts;
  var decodeDuration = endDts - startDts;
  return {
    start: { dts: base, pts: base + ptsOffset },
    end: { dts: base + decodeDuration },
    base: base,
  };
}
var count = 0;
function bump(o) {
  var before = o.k++;
  return { after: o.k, before: before, count: ++count };
}
console.log(JSON.stringify(timing(1, 2, 5, 9)), JSON.stringify(bump({ k: 1 })));
```

## prints {"mode":"minify"}: code

```
function timing(base,startDts,startPts,endDts){var ptsOffset=startPts-startDts;var decodeDuration=endDts-startDts;return{start:{dts:base,pts:base+ptsOffset},end:{dts:base+decodeDuration},base:base}}var count=0;function bump(o){var before=o.k++;return{after:o.k,before:before,count:++count}}console.log(JSON.stringify(timing(1,2,5,9)),JSON.stringify(bump({k:1})));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function timing(base,startDts,startPts,endDts){var ptsOffset=startPts-startDts,decodeDuration=endDts-startDts;return{start:{dts:base,pts:base+ptsOffset},end:{dts:base+decodeDuration},base:base}}var count=0;function bump(o){var before=o.k++;return{after:o.k,before:before,count:++count}}console.log(JSON.stringify(timing(1,2,5,9)),JSON.stringify(bump({k:1})));
```

## prints {"mode":"minify","compress":{}}: code

```
function timing(t,s,e,r){var a=e-s,n=r-s;return{start:{dts:t,pts:t+a},end:{dts:t+n},base:t}}var count=0;function bump(t){var s=t.k++;return{after:t.k,before:s,count:++count}}console.log(JSON.stringify(timing(1,2,5,9)),JSON.stringify(bump({k:1})));
```

## prints {"mode":"copy"}: code

```
// A value read once folds into an object literal past property values that
// run nothing, as it already does past array elements.
function timing(base, startDts, startPts, endDts) {
	var ptsOffset = startPts - startDts;
	var decodeDuration = endDts - startDts;
	return {
		start: { dts: base, pts: base + ptsOffset },
		end: { dts: base + decodeDuration },
		base: base
	};
}
// A value that runs code stays before what reads it.
var count = 0;
function bump(o) {
	var before = o.k++;
	return { after: o.k, before: before, count: ++count };
}
console.log(JSON.stringify(timing(1, 2, 5, 9)), JSON.stringify(bump({ k: 1 })));

```
