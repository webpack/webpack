## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] const[20,25] name[26,34] =[35,36] {[37,38] name[39,40] :[40,41] num[42,43] ,[43,44] name[45,46] :[46,47] num[48,49] }[50,51] ;[51,52] return[54,60] {[61,62] name[63,64] :[64,65] num[66,67] ,[67,68] ...[69,72] this[72,76] ,[76,77] ...[78,81] name[81,89] }[90,91] ;[91,92] }[93,94] name[95,102] .[102,103] name[103,106] ([106,107] name[107,111] .[111,112] name[112,121] ([121,122] name[122,127] .[127,128] name[128,132] ([132,133] {[133,134] name[135,136] :[136,137] num[138,139] ,[139,140] name[141,142] :[142,143] num[144,145] }[146,147] )[147,148] )[148,149] )[149,150] ;[150,151] function[152,160] name[161,166] ([166,167] )[167,168] {[169,170] const[172,177] name[178,182] =[183,184] {[185,186] }[186,187] ;[187,188] return[190,196] {[197,198] ...[199,202] this[202,206] ,[206,207] ...[208,211] name[211,215] }[216,217] ;[217,218] }[219,220] name[221,228] .[228,229] name[229,232] ([232,233] name[233,237] .[237,238] name[238,247] ([247,248] name[248,253] .[253,254] name[254,258] ([258,259] {[259,260] name[261,262] :[262,263] num[264,265] }[266,267] )[267,268] )[268,269] )[269,270] ;[270,271] function[272,280] name[281,289] ([289,290] )[290,291] {[292,293] const[295,300] name[301,304] =[305,306] {[307,308] name[311,314] name[315,316] ([316,317] )[317,318] {[319,320] name[324,331] .[331,332] name[332,335] ([335,336] string[336,344|337,343]="getter" )[344,345] ;[345,346] return[350,356] num[357,358] ;[358,359] }[362,363] }[365,366] ;[366,367] return[369,375] {[376,377] ...[378,381] name[381,384] }[385,386] ;[386,387] }[388,389] name[390,397] .[397,398] name[398,401] ([401,402] name[402,406] .[406,407] name[407,416] ([416,417] name[417,425] ([425,426] )[426,427] )[427,428] )[428,429] ;[429,430] function[431,439] name[440,449] ([449,450] )[450,451] {[452,453] const[455,460] name[461,466] =[467,468] {[469,470] name[471,480] :[480,481] {[482,483] name[484,485] :[485,486] num[487,488] }[489,490] ,[490,491] name[492,493] :[493,494] num[495,496] }[497,498] ;[498,499] return[501,507] {[508,509] ...[510,513] name[513,518] }[519,520] ;[520,521] }[522,523] name[524,531] .[531,532] name[532,535] ([535,536] name[536,545] ([545,546] )[546,547] .[547,548] name[548,549] ,[549,550] name[551,560] ([560,561] )[561,562] .[562,563] name[563,564] )[564,565] ;[565,566] end=567
```

## parses: tree

```
Program[0,567] sourceType="module"
  body[0]: FunctionDeclaration[0,94]
    id: Identifier[9,14] name="merge"
    body: BlockStatement[17,94]
      body[0]: VariableDeclaration[20,52] kind="const"
        declarations: VariableDeclarator[26,51]
          id: Identifier[26,34] name="defaults"
          init: ObjectExpression[37,51]
            properties[0]: Property[39,43] kind="init"
              key: Identifier[39,40] name="b"
              value: Literal[42,43] value=2 raw="2"
            properties[1]: Property[45,49] kind="init"
              key: Identifier[45,46] name="c"
              value: Literal[48,49] value=3 raw="3"
      body[1]: ReturnStatement[54,92]
        argument: ObjectExpression[61,91]
          properties[0]: Property[63,67] kind="init"
            key: Identifier[63,64] name="a"
            value: Literal[66,67] value=1 raw="1"
          properties[1]: SpreadElement[69,76]
            argument: ThisExpression[72,76]
          properties[2]: SpreadElement[78,89]
            argument: Identifier[81,89] name="defaults"
  body[1]: ExpressionStatement[95,151]
    expression: CallExpression[95,150]
      callee: MemberExpression[95,106]
        object: Identifier[95,102] name="console"
        property: Identifier[103,106] name="log"
      arguments: CallExpression[107,149]
        callee: MemberExpression[107,121]
          object: Identifier[107,111] name="JSON"
          property: Identifier[112,121] name="stringify"
        arguments: CallExpression[122,148]
          callee: MemberExpression[122,132]
            object: Identifier[122,127] name="merge"
            property: Identifier[128,132] name="call"
          arguments: ObjectExpression[133,147]
            properties[0]: Property[135,139] kind="init"
              key: Identifier[135,136] name="a"
              value: Literal[138,139] value=0 raw="0"
            properties[1]: Property[141,145] kind="init"
              key: Identifier[141,142] name="d"
              value: Literal[144,145] value=4 raw="4"
  body[2]: FunctionDeclaration[152,220]
    id: Identifier[161,166] name="empty"
    body: BlockStatement[169,220]
      body[0]: VariableDeclaration[172,188] kind="const"
        declarations: VariableDeclarator[178,187]
          id: Identifier[178,182] name="none"
          init: ObjectExpression[185,187]
      body[1]: ReturnStatement[190,218]
        argument: ObjectExpression[197,217]
          properties[0]: SpreadElement[199,206]
            argument: ThisExpression[202,206]
          properties[1]: SpreadElement[208,215]
            argument: Identifier[211,215] name="none"
  body[3]: ExpressionStatement[221,271]
    expression: CallExpression[221,270]
      callee: MemberExpression[221,232]
        object: Identifier[221,228] name="console"
        property: Identifier[229,232] name="log"
      arguments: CallExpression[233,269]
        callee: MemberExpression[233,247]
          object: Identifier[233,237] name="JSON"
          property: Identifier[238,247] name="stringify"
        arguments: CallExpression[248,268]
          callee: MemberExpression[248,258]
            object: Identifier[248,253] name="empty"
            property: Identifier[254,258] name="call"
          arguments: ObjectExpression[259,267]
            properties: Property[261,265] kind="init"
              key: Identifier[261,262] name="e"
              value: Literal[264,265] value=5 raw="5"
  body[4]: FunctionDeclaration[272,389]
    id: Identifier[281,289] name="accessor"
    body: BlockStatement[292,389]
      body[0]: VariableDeclaration[295,367] kind="const"
        declarations: VariableDeclarator[301,366]
          id: Identifier[301,304] name="got"
          init: ObjectExpression[307,366]
            properties: Property[311,363] kind="get"
              key: Identifier[315,316] name="f"
              value: FunctionExpression[316,363]
                body: BlockStatement[319,363]
                  body[0]: ExpressionStatement[324,346]
                    expression: CallExpression[324,345]
                      callee: MemberExpression[324,335]
                        object: Identifier[324,331] name="console"
                        property: Identifier[332,335] name="log"
                      arguments: Literal[336,344] value="getter" raw="\"getter\""
                  body[1]: ReturnStatement[350,359]
                    argument: Literal[357,358] value=6 raw="6"
      body[1]: ReturnStatement[369,387]
        argument: ObjectExpression[376,386]
          properties: SpreadElement[378,384]
            argument: Identifier[381,384] name="got"
  body[5]: ExpressionStatement[390,430]
    expression: CallExpression[390,429]
      callee: MemberExpression[390,401]
        object: Identifier[390,397] name="console"
        property: Identifier[398,401] name="log"
      arguments: CallExpression[402,428]
        callee: MemberExpression[402,416]
          object: Identifier[402,406] name="JSON"
          property: Identifier[407,416] name="stringify"
        arguments: CallExpression[417,427]
          callee: Identifier[417,425] name="accessor"
  body[6]: FunctionDeclaration[431,523]
    id: Identifier[440,449] name="prototype"
    body: BlockStatement[452,523]
      body[0]: VariableDeclaration[455,499] kind="const"
        declarations: VariableDeclarator[461,498]
          id: Identifier[461,466] name="proto"
          init: ObjectExpression[469,498]
            properties[0]: Property[471,490] kind="init"
              key: Identifier[471,480] name="__proto__"
              value: ObjectExpression[482,490]
                properties: Property[484,488] kind="init"
                  key: Identifier[484,485] name="g"
                  value: Literal[487,488] value=7 raw="7"
            properties[1]: Property[492,496] kind="init"
              key: Identifier[492,493] name="h"
              value: Literal[495,496] value=8 raw="8"
      body[1]: ReturnStatement[501,521]
        argument: ObjectExpression[508,520]
          properties: SpreadElement[510,518]
            argument: Identifier[513,518] name="proto"
  body[7]: ExpressionStatement[524,566]
    expression: CallExpression[524,565]
      callee: MemberExpression[524,535]
        object: Identifier[524,531] name="console"
        property: Identifier[532,535] name="log"
      arguments[0]: MemberExpression[536,549]
        object: CallExpression[536,547]
          callee: Identifier[536,545] name="prototype"
        property: Identifier[548,549] name="g"
      arguments[1]: MemberExpression[551,564]
        object: CallExpression[551,562]
          callee: Identifier[551,560] name="prototype"
        property: Identifier[563,564] name="h"
```

## prints {"mode":"beautify"}: code

```
function merge() {
  const defaults = { b: 2, c: 3 };
  return { a: 1, ...this, ...defaults };
}
console.log(JSON.stringify(merge.call({ a: 0, d: 4 })));
function empty() {
  const none = {};
  return { ...this, ...none };
}
console.log(JSON.stringify(empty.call({ e: 5 })));
function accessor() {
  const got = {
    get f() {
      console.log("getter");
      return 6;
    },
  };
  return { ...got };
}
console.log(JSON.stringify(accessor()));
function prototype() {
  const proto = { __proto__: { g: 7 }, h: 8 };
  return { ...proto };
}
console.log(prototype().g, prototype().h);
```

## prints {"mode":"minify"}: code

```
function merge(){const defaults={b:2,c:3};return{a:1,...this,...defaults}}console.log(JSON.stringify(merge.call({a:0,d:4})));function empty(){const none={};return{...this,...none}}console.log(JSON.stringify(empty.call({e:5})));function accessor(){const got={get f(){console.log("getter");return 6}};return{...got}}console.log(JSON.stringify(accessor()));function prototype(){const proto={__proto__:{g:7},h:8};return{...proto}}console.log(prototype().g,prototype().h);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function merge(){return{a:1,...this,b:2,c:3}}console.log(JSON.stringify(merge.call({a:0,d:4})));function empty(){return{...this}}console.log(JSON.stringify(empty.call({e:5})));function accessor(){return{...{get f(){return console.log("getter"),6}}}}console.log(JSON.stringify(accessor()));function prototype(){return{...{__proto__:{g:7},h:8}}}console.log(prototype().g,prototype().h);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function merge(){return{a:1,...this,b:2,c:3}}console.log(JSON.stringify(merge.call({a:0,d:4})));function empty(){return{...this}}console.log(JSON.stringify(empty.call({e:5})));function accessor(){return{...{get f(){return console.log("getter"),6}}}}console.log(JSON.stringify(accessor()));function prototype(){return{...{__proto__:{g:7},h:8}}}console.log(prototype().g,prototype().h);
```

## prints {"mode":"copy"}: code

```
function merge() {
	const defaults = { b: 2, c: 3 };
	return { a: 1, ...this, ...defaults };
}
console.log(JSON.stringify(merge.call({ a: 0, d: 4 })));
function empty() {
	const none = {};
	return { ...this, ...none };
}
console.log(JSON.stringify(empty.call({ e: 5 })));
function accessor() {
	const got = {
		get f() {
			console.log("getter");
			return 6;
		}
	};
	return { ...got };
}
console.log(JSON.stringify(accessor()));
function prototype() {
	const proto = { __proto__: { g: 7 }, h: 8 };
	return { ...proto };
}
console.log(prototype().g, prototype().h);

```
