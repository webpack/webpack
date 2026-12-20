## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,22] )[22,23] {[24,25] name[27,34] =[35,36] name[37,44] ||[45,47] {[48,49] }[49,50] ;[50,51] return[53,59] name[60,67] .[67,68] name[68,73] ;[73,74] }[75,76] function[77,85] name[86,90] ([90,91] name[91,96] )[96,97] {[98,99] name[101,106] =[107,108] name[109,115] ([115,116] name[116,121] )[121,122] ;[122,123] return[125,131] name[132,137] .[137,138] name[138,144] ;[144,145] }[146,147] function[148,156] name[157,163] ([163,164] name[164,171] )[171,172] {[173,174] for[176,179] ([180,181] name[181,184] name[185,186] =[187,188] num[189,190] ;[190,191] name[192,193] </>/<=/>=[194,195] num[196,197] ;[197,198] name[199,200] ++/--[200,202] )[202,203] {[204,205] name[208,215] =[216,217] name[218,225] ||[226,228] {[229,230] name[231,236] :[236,237] name[238,239] }[240,241] ;[241,242] name[245,252] .[252,253] name[253,256] ([256,257] name[257,264] .[264,265] name[265,270] )[270,271] ;[271,272] }[274,275] }[276,277] function[278,286] name[287,292] ([292,293] name[293,300] )[300,301] {[302,303] const[305,310] name[311,315] =[316,317] ([318,319] )[319,320] =>[321,323] name[324,331] ;[331,332] name[334,341] =[342,343] name[344,351] ||[352,354] {[355,356] }[356,357] ;[357,358] return[360,366] name[367,374] .[374,375] name[375,380] ==/!=/===/!==[381,384] name[385,389] ([389,390] )[390,391] .[391,392] name[392,397] ;[397,398] }[399,400] name[401,408] .[408,409] name[409,412] ([412,413] name[413,418] ([418,419] )[419,420] ,[420,421] name[422,427] ([427,428] {[428,429] name[430,435] :[435,436] num[437,438] }[439,440] )[440,441] ,[441,442] name[443,447] ([447,448] num[448,450] )[450,451] )[451,452] ;[452,453] name[454,460] ([460,461] )[461,462] ;[462,463] name[464,471] .[471,472] name[472,475] ([475,476] name[476,481] ([481,482] )[482,483] )[483,484] ;[484,485] end=486
```

## parses: tree

```
Program[0,486] sourceType="module"
  body[0]: FunctionDeclaration[0,76]
    id: Identifier[9,14] name="level"
    params: Identifier[15,22] name="options"
    body: BlockStatement[24,76]
      body[0]: ExpressionStatement[27,51]
        expression: AssignmentExpression[27,50] operator="="
          left: Identifier[27,34] name="options"
          right: LogicalExpression[37,50] operator="||"
            left: Identifier[37,44] name="options"
            right: ObjectExpression[48,50]
      body[1]: ReturnStatement[53,74]
        argument: MemberExpression[60,73]
          object: Identifier[60,67] name="options"
          property: Identifier[68,73] name="level"
  body[1]: FunctionDeclaration[77,147]
    id: Identifier[86,90] name="name"
    params: Identifier[91,96] name="value"
    body: BlockStatement[98,147]
      body[0]: ExpressionStatement[101,123]
        expression: AssignmentExpression[101,122] operator="="
          left: Identifier[101,106] name="value"
          right: CallExpression[109,122]
            callee: Identifier[109,115] name="String"
            arguments: Identifier[116,121] name="value"
      body[1]: ReturnStatement[125,145]
        argument: MemberExpression[132,144]
          object: Identifier[132,137] name="value"
          property: Identifier[138,144] name="length"
  body[2]: FunctionDeclaration[148,277]
    id: Identifier[157,163] name="looped"
    params: Identifier[164,171] name="options"
    body: BlockStatement[173,277]
      body: ForStatement[176,275]
        init: VariableDeclaration[181,190] kind="let"
          declarations: VariableDeclarator[185,190]
            id: Identifier[185,186] name="i"
            init: Literal[189,190] value=0 raw="0"
        test: BinaryExpression[192,197] operator="<"
          left: Identifier[192,193] name="i"
          right: Literal[196,197] value=2 raw="2"
        update: UpdateExpression[199,202] operator="++"
          argument: Identifier[199,200] name="i"
        body: BlockStatement[204,275]
          body[0]: ExpressionStatement[208,242]
            expression: AssignmentExpression[208,241] operator="="
              left: Identifier[208,215] name="options"
              right: LogicalExpression[218,241] operator="||"
                left: Identifier[218,225] name="options"
                right: ObjectExpression[229,241]
                  properties: Property[231,239] kind="init"
                    key: Identifier[231,236] name="level"
                    value: Identifier[238,239] name="i"
          body[1]: ExpressionStatement[245,272]
            expression: CallExpression[245,271]
              callee: MemberExpression[245,256]
                object: Identifier[245,252] name="console"
                property: Identifier[253,256] name="log"
              arguments: MemberExpression[257,270]
                object: Identifier[257,264] name="options"
                property: Identifier[265,270] name="level"
  body[3]: FunctionDeclaration[278,400]
    id: Identifier[287,292] name="shown"
    params: Identifier[293,300] name="options"
    body: BlockStatement[302,400]
      body[0]: VariableDeclaration[305,332] kind="const"
        declarations: VariableDeclarator[311,331]
          id: Identifier[311,315] name="show"
          init: ArrowFunctionExpression[318,331] expression
            body: Identifier[324,331] name="options"
      body[1]: ExpressionStatement[334,358]
        expression: AssignmentExpression[334,357] operator="="
          left: Identifier[334,341] name="options"
          right: LogicalExpression[344,357] operator="||"
            left: Identifier[344,351] name="options"
            right: ObjectExpression[355,357]
      body[2]: ReturnStatement[360,398]
        argument: BinaryExpression[367,397] operator="==="
          left: MemberExpression[367,380]
            object: Identifier[367,374] name="options"
            property: Identifier[375,380] name="level"
          right: MemberExpression[385,397]
            object: CallExpression[385,391]
              callee: Identifier[385,389] name="show"
            property: Identifier[392,397] name="level"
  body[4]: ExpressionStatement[401,453]
    expression: CallExpression[401,452]
      callee: MemberExpression[401,412]
        object: Identifier[401,408] name="console"
        property: Identifier[409,412] name="log"
      arguments[0]: CallExpression[413,420]
        callee: Identifier[413,418] name="level"
      arguments[1]: CallExpression[422,441]
        callee: Identifier[422,427] name="level"
        arguments: ObjectExpression[428,440]
          properties: Property[430,438] kind="init"
            key: Identifier[430,435] name="level"
            value: Literal[437,438] value=1 raw="1"
      arguments[2]: CallExpression[443,451]
        callee: Identifier[443,447] name="name"
        arguments: Literal[448,450] value=12 raw="12"
  body[5]: ExpressionStatement[454,463]
    expression: CallExpression[454,462]
      callee: Identifier[454,460] name="looped"
  body[6]: ExpressionStatement[464,485]
    expression: CallExpression[464,484]
      callee: MemberExpression[464,475]
        object: Identifier[464,471] name="console"
        property: Identifier[472,475] name="log"
      arguments: CallExpression[476,483]
        callee: Identifier[476,481] name="shown"
```

## prints {"mode":"beautify"}: code

```
function level(options) {
  options = options || {};
  return options.level;
}
function name(value) {
  value = String(value);
  return value.length;
}
function looped(options) {
  for (let i = 0; i < 2; i++) {
    options = options || { level: i };
    console.log(options.level);
  }
}
function shown(options) {
  const show = () => options;
  options = options || {};
  return options.level === show().level;
}
console.log(level(), level({ level: 1 }), name(12));
looped();
console.log(shown());
```

## prints {"mode":"minify"}: code

```
function level(options){options=options||{};return options.level}function name(value){value=String(value);return value.length}function looped(options){for(let i=0;i<2;i++){options=options||{level:i};console.log(options.level)}}function shown(options){const show=()=>options;options=options||{};return options.level===show().level}console.log(level(),level({level:1}),name(12));looped();console.log(shown());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function level(options){return(options||{}).level}function name(value){return String(value).length}function looped(options){for(let i=0;i<2;i++)options=options||{level:i},console.log(options.level)}function shown(options){return(options=options||{}).level===options.level}console.log(level(),level({level:1}),name(12)),looped(),console.log(shown());
```

## prints {"mode":"copy"}: code

```
function level(options) {
	options = options || {};
	return options.level;
}
function name(value) {
	value = String(value);
	return value.length;
}
function looped(options) {
	for (let i = 0; i < 2; i++) {
		options = options || { level: i };
		console.log(options.level);
	}
}
function shown(options) {
	const show = () => options;
	options = options || {};
	return options.level === show().level;
}
console.log(level(), level({ level: 1 }), name(12));
looped();
console.log(shown());

```
