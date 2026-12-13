## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] var[14,17] name[18,22] =[23,24] {[25,26] name[27,35] :[35,36] [[37,38] ][38,39] }[40,41] ;[41,42] var[43,46] name[47,52] =[53,54] [[55,56] name[56,60] .[60,61] name[61,69] ][69,70] ;[70,71] name[72,76] .[76,77] name[77,85] .[85,86] name[86,90] ([90,91] string[91,94|92,93]="a" )[94,95] ;[95,96] name[97,100] .[100,101] name[101,105] ([105,106] name[106,111] .[111,112] name[112,118] ,[118,119] name[120,125] [[125,126] num[126,127] ][127,128] [[128,129] num[129,130] ][130,131] ,[131,132] name[133,137] .[137,138] name[138,146] [[146,147] num[147,148] ][148,149] )[149,150] ;[150,151] var[152,155] name[156,160] =[161,162] {[163,164] name[165,170] :[170,171] {[172,173] }[173,174] }[175,176] ;[176,177] name[178,181] .[181,182] name[182,186] ([186,187] name[187,191] .[191,192] name[192,201] ([201,202] name[202,206] .[206,207] name[207,212] )[212,213] )[213,214] ;[214,215] var[216,219] name[220,226] =[227,228] {[229,230] name[231,235] :[235,236] [[237,238] ][238,239] }[240,241] ;[241,242] function[243,251] name[252,255] ([255,256] name[256,261] )[261,262] {[263,264] name[266,272] .[272,273] name[273,277] .[277,278] name[278,282] ([282,283] name[283,288] )[288,289] ;[289,290] }[291,292] name[293,296] ([296,297] num[297,298] )[298,299] ;[299,300] name[301,304] ([304,305] num[305,306] )[306,307] ;[307,308] name[309,312] .[312,313] name[313,317] ([317,318] name[318,324] .[324,325] name[325,329] .[329,330] name[330,334] ([334,335] string[335,338|336,337]="+" )[338,339] )[339,340] ;[340,341] var[342,345] name[346,350] =[351,352] {[353,354] name[355,359] :[359,360] [[361,362] ][362,363] ,[363,364] name[365,369] :[369,370] num[371,372] }[373,374] ;[374,375] name[376,380] .[380,381] name[381,385] .[385,386] name[386,390] ([390,391] name[391,395] .[395,396] name[396,400] )[400,401] ;[401,402] name[403,406] .[406,407] name[407,411] ([411,412] name[412,416] .[416,417] name[417,421] .[421,422] name[422,428] )[428,429] ;[429,430] name[431,438] .[438,439] name[439,442] ([442,443] name[443,446] .[446,447] name[447,451] ([451,452] )[452,453] )[453,454] ;[454,455] end=456
```

## parses: tree

```
Program[0,456] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: VariableDeclaration[14,42] kind="var"
    declarations: VariableDeclarator[18,41]
      id: Identifier[18,22] name="tree"
      init: ObjectExpression[25,41]
        properties: Property[27,39] kind="init"
          key: Identifier[27,35] name="children"
          value: ArrayExpression[37,39]
  body[2]: VariableDeclaration[43,71] kind="var"
    declarations: VariableDeclarator[47,70]
      id: Identifier[47,52] name="stack"
      init: ArrayExpression[55,70]
        elements: MemberExpression[56,69]
          object: Identifier[56,60] name="tree"
          property: Identifier[61,69] name="children"
  body[3]: ExpressionStatement[72,96]
    expression: CallExpression[72,95]
      callee: MemberExpression[72,90]
        object: MemberExpression[72,85]
          object: Identifier[72,76] name="tree"
          property: Identifier[77,85] name="children"
        property: Identifier[86,90] name="push"
      arguments: Literal[91,94] value="a" raw="\"a\""
  body[4]: ExpressionStatement[97,151]
    expression: CallExpression[97,150]
      callee: MemberExpression[97,105]
        object: Identifier[97,100] name="log"
        property: Identifier[101,105] name="push"
      arguments[0]: MemberExpression[106,118]
        object: Identifier[106,111] name="stack"
        property: Identifier[112,118] name="length"
      arguments[1]: MemberExpression[120,131] computed
        object: MemberExpression[120,128] computed
          object: Identifier[120,125] name="stack"
          property: Literal[126,127] value=0 raw="0"
        property: Literal[129,130] value=0 raw="0"
      arguments[2]: MemberExpression[133,149] computed
        object: MemberExpression[133,146]
          object: Identifier[133,137] name="tree"
          property: Identifier[138,146] name="children"
        property: Literal[147,148] value=0 raw="0"
  body[5]: VariableDeclaration[152,177] kind="var"
    declarations: VariableDeclarator[156,176]
      id: Identifier[156,160] name="once"
      init: ObjectExpression[163,176]
        properties: Property[165,174] kind="init"
          key: Identifier[165,170] name="items"
          value: ObjectExpression[172,174]
  body[6]: ExpressionStatement[178,215]
    expression: CallExpression[178,214]
      callee: MemberExpression[178,186]
        object: Identifier[178,181] name="log"
        property: Identifier[182,186] name="push"
      arguments: CallExpression[187,213]
        callee: MemberExpression[187,201]
          object: Identifier[187,191] name="JSON"
          property: Identifier[192,201] name="stringify"
        arguments: MemberExpression[202,212]
          object: Identifier[202,206] name="once"
          property: Identifier[207,212] name="items"
  body[7]: VariableDeclaration[216,242] kind="var"
    declarations: VariableDeclarator[220,241]
      id: Identifier[220,226] name="shared"
      init: ObjectExpression[229,241]
        properties: Property[231,239] kind="init"
          key: Identifier[231,235] name="list"
          value: ArrayExpression[237,239]
  body[8]: FunctionDeclaration[243,292]
    id: Identifier[252,255] name="add"
    params: Identifier[256,261] name="value"
    body: BlockStatement[263,292]
      body: ExpressionStatement[266,290]
        expression: CallExpression[266,289]
          callee: MemberExpression[266,282]
            object: MemberExpression[266,277]
              object: Identifier[266,272] name="shared"
              property: Identifier[273,277] name="list"
            property: Identifier[278,282] name="push"
          arguments: Identifier[283,288] name="value"
  body[9]: ExpressionStatement[293,300]
    expression: CallExpression[293,299]
      callee: Identifier[293,296] name="add"
      arguments: Literal[297,298] value=1 raw="1"
  body[10]: ExpressionStatement[301,308]
    expression: CallExpression[301,307]
      callee: Identifier[301,304] name="add"
      arguments: Literal[305,306] value=2 raw="2"
  body[11]: ExpressionStatement[309,341]
    expression: CallExpression[309,340]
      callee: MemberExpression[309,317]
        object: Identifier[309,312] name="log"
        property: Identifier[313,317] name="push"
      arguments: CallExpression[318,339]
        callee: MemberExpression[318,334]
          object: MemberExpression[318,329]
            object: Identifier[318,324] name="shared"
            property: Identifier[325,329] name="list"
          property: Identifier[330,334] name="join"
        arguments: Literal[335,338] value="+" raw="\"+\""
  body[12]: VariableDeclaration[342,375] kind="var"
    declarations: VariableDeclarator[346,374]
      id: Identifier[346,350] name="kept"
      init: ObjectExpression[353,374]
        properties[0]: Property[355,363] kind="init"
          key: Identifier[355,359] name="list"
          value: ArrayExpression[361,363]
        properties[1]: Property[365,372] kind="init"
          key: Identifier[365,369] name="size"
          value: Literal[371,372] value=0 raw="0"
  body[13]: ExpressionStatement[376,402]
    expression: CallExpression[376,401]
      callee: MemberExpression[376,390]
        object: MemberExpression[376,385]
          object: Identifier[376,380] name="kept"
          property: Identifier[381,385] name="list"
        property: Identifier[386,390] name="push"
      arguments: MemberExpression[391,400]
        object: Identifier[391,395] name="kept"
        property: Identifier[396,400] name="size"
  body[14]: ExpressionStatement[403,430]
    expression: CallExpression[403,429]
      callee: MemberExpression[403,411]
        object: Identifier[403,406] name="log"
        property: Identifier[407,411] name="push"
      arguments: MemberExpression[412,428]
        object: MemberExpression[412,421]
          object: Identifier[412,416] name="kept"
          property: Identifier[417,421] name="list"
        property: Identifier[422,428] name="length"
  body[15]: ExpressionStatement[431,455]
    expression: CallExpression[431,454]
      callee: MemberExpression[431,442]
        object: Identifier[431,438] name="console"
        property: Identifier[439,442] name="log"
      arguments: CallExpression[443,453]
        callee: MemberExpression[443,451]
          object: Identifier[443,446] name="log"
          property: Identifier[447,451] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
var tree = { children: [] };
var stack = [tree.children];
tree.children.push("a");
log.push(stack.length, stack[0][0], tree.children[0]);
var once = { items: {} };
log.push(JSON.stringify(once.items));
var shared = { list: [] };
function add(value) {
  shared.list.push(value);
}
add(1);
add(2);
log.push(shared.list.join("+"));
var kept = { list: [], size: 0 };
kept.list.push(kept.size);
log.push(kept.list.length);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];var tree={children:[]};var stack=[tree.children];tree.children.push("a");log.push(stack.length,stack[0][0],tree.children[0]);var once={items:{}};log.push(JSON.stringify(once.items));var shared={list:[]};function add(value){shared.list.push(value)}add(1);add(2);log.push(shared.list.join("+"));var kept={list:[],size:0};kept.list.push(kept.size);log.push(kept.list.length);console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true}: code

```
var log=[],tree=[],stack=[tree];tree.push("a"),log.push(stack.length,stack[0][0],tree[0]),log.push(JSON.stringify({}));var shared=[];function add(value){shared.push(value)}add(1),add(2),log.push(shared.join("+"));var kept={list:[],size:0};kept.list.push(kept.size),log.push(kept.list.length),console.log(log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false,"module":true}: code

```
var log=[],tree=[],stack=[tree];tree.push(`a`),log.push(stack.length,stack[0][0],tree[0]),log.push(JSON.stringify({}));var shared=[];function add(value){shared.push(value)}add(1),add(2),log.push(shared.join(`+`));var kept={list:[],size:0};kept.list.push(kept.size),log.push(kept.list.length),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
var tree = { children: [] };
var stack = [tree.children];
tree.children.push("a");
log.push(stack.length, stack[0][0], tree.children[0]);
var once = { items: {} };
log.push(JSON.stringify(once.items));
var shared = { list: [] };
function add(value) {
	shared.list.push(value);
}
add(1);
add(2);
log.push(shared.list.join("+"));
var kept = { list: [], size: 0 };
kept.list.push(kept.size);
log.push(kept.list.length);
console.log(log.join());

```
