## tokenizes: tokens

```
comment[0,71|2,71|0,2]// comment[72,148|74,148|72,74]// var[149,152] name[153,157] =[158,159] [[160,161] ][161,162] ;[162,163] function[164,172] name[173,177] ([177,178] name[178,184] )[184,185] {[186,187] name[189,193] .[193,194] name[194,198] ([198,199] string[199,205|200,204]="made" )[205,206] ;[206,207] return[209,215] name[216,222] ;[222,223] }[224,225] for[226,229] ([230,231] var[231,234] name[235,238] in[239,241] name[242,246] ([246,247] {[247,248] name[249,250] :[250,251] num[252,253] }[254,255] )[255,256] )[256,257] name[258,262] .[262,263] name[263,267] ([267,268] name[268,271] )[271,272] ;[272,273] function[274,282] name[283,287] ([287,288] name[288,293] )[293,294] {[295,296] name[298,302] .[302,303] name[303,307] ([307,308] string[308,316|309,315]="listed" )[316,317] ;[317,318] return[320,326] name[327,332] ;[332,333] }[334,335] for[336,339] ([340,341] var[341,344] name[345,349] name[350,352] name[353,357] ([357,358] [[358,359] num[359,360] ][360,361] )[361,362] )[362,363] name[364,368] .[368,369] name[369,373] ([373,374] name[374,378] )[378,379] ;[379,380] function[381,389] name[390,394] ([394,395] name[395,401] )[401,402] {[403,404] name[406,410] .[410,411] name[411,415] ([415,416] string[416,424|417,423]="picked" )[424,425] ;[425,426] return[428,434] name[435,441] ;[441,442] }[443,444] for[445,448] ([449,450] var[450,453] name[454,458] in[459,461] name[462,466] ([466,467] {[467,468] name[469,470] :[470,471] num[472,473] }[474,475] )[475,476] ?[477,478] {[479,480] name[481,482] :[482,483] num[484,485] }[486,487] :[488,489] {[490,491] }[491,492] )[492,493] name[494,498] .[498,499] name[499,503] ([503,504] name[504,508] )[508,509] ;[509,510] name[511,518] .[518,519] name[519,522] ([522,523] name[523,527] .[527,528] name[528,532] ([532,533] )[533,534] )[534,535] ;[535,536] end=537
```

## parses: tree

```
Program[0,537] sourceType="module"
  body[0]: VariableDeclaration[149,163] kind="var"
    declarations: VariableDeclarator[153,162]
      id: Identifier[153,157] name="seen"
      init: ArrayExpression[160,162]
  body[1]: FunctionDeclaration[164,225]
    id: Identifier[173,177] name="make"
    params: Identifier[178,184] name="object"
    body: BlockStatement[186,225]
      body[0]: ExpressionStatement[189,207]
        expression: CallExpression[189,206]
          callee: MemberExpression[189,198]
            object: Identifier[189,193] name="seen"
            property: Identifier[194,198] name="push"
          arguments: Literal[199,205] value="made" raw="\"made\""
      body[1]: ReturnStatement[209,223]
        argument: Identifier[216,222] name="object"
  body[2]: ForInStatement[226,273]
    left: VariableDeclaration[231,238] kind="var"
      declarations: VariableDeclarator[235,238]
        id: Identifier[235,238] name="key"
    right: CallExpression[242,256]
      callee: Identifier[242,246] name="make"
      arguments: ObjectExpression[247,255]
        properties: Property[249,253] kind="init"
          key: Identifier[249,250] name="a"
          value: Literal[252,253] value=1 raw="1"
    body: ExpressionStatement[258,273]
      expression: CallExpression[258,272]
        callee: MemberExpression[258,267]
          object: Identifier[258,262] name="seen"
          property: Identifier[263,267] name="push"
        arguments: Identifier[268,271] name="key"
  body[3]: FunctionDeclaration[274,335]
    id: Identifier[283,287] name="list"
    params: Identifier[288,293] name="array"
    body: BlockStatement[295,335]
      body[0]: ExpressionStatement[298,318]
        expression: CallExpression[298,317]
          callee: MemberExpression[298,307]
            object: Identifier[298,302] name="seen"
            property: Identifier[303,307] name="push"
          arguments: Literal[308,316] value="listed" raw="\"listed\""
      body[1]: ReturnStatement[320,333]
        argument: Identifier[327,332] name="array"
  body[4]: ForOfStatement[336,380]
    left: VariableDeclaration[341,349] kind="var"
      declarations: VariableDeclarator[345,349]
        id: Identifier[345,349] name="item"
    right: CallExpression[353,362]
      callee: Identifier[353,357] name="list"
      arguments: ArrayExpression[358,361]
        elements: Literal[359,360] value=2 raw="2"
    body: ExpressionStatement[364,380]
      expression: CallExpression[364,379]
        callee: MemberExpression[364,373]
          object: Identifier[364,368] name="seen"
          property: Identifier[369,373] name="push"
        arguments: Identifier[374,378] name="item"
  body[5]: FunctionDeclaration[381,444]
    id: Identifier[390,394] name="pick"
    params: Identifier[395,401] name="object"
    body: BlockStatement[403,444]
      body[0]: ExpressionStatement[406,426]
        expression: CallExpression[406,425]
          callee: MemberExpression[406,415]
            object: Identifier[406,410] name="seen"
            property: Identifier[411,415] name="push"
          arguments: Literal[416,424] value="picked" raw="\"picked\""
      body[1]: ReturnStatement[428,442]
        argument: Identifier[435,441] name="object"
  body[6]: ForInStatement[445,510]
    left: VariableDeclaration[450,458] kind="var"
      declarations: VariableDeclarator[454,458]
        id: Identifier[454,458] name="name"
    right: ConditionalExpression[462,492]
      test: CallExpression[462,476]
        callee: Identifier[462,466] name="pick"
        arguments: ObjectExpression[467,475]
          properties: Property[469,473] kind="init"
            key: Identifier[469,470] name="b"
            value: Literal[472,473] value=1 raw="1"
      consequent: ObjectExpression[479,487]
        properties: Property[481,485] kind="init"
          key: Identifier[481,482] name="c"
          value: Literal[484,485] value=1 raw="1"
      alternate: ObjectExpression[490,492]
    body: ExpressionStatement[494,510]
      expression: CallExpression[494,509]
        callee: MemberExpression[494,503]
          object: Identifier[494,498] name="seen"
          property: Identifier[499,503] name="push"
        arguments: Identifier[504,508] name="name"
  body[7]: ExpressionStatement[511,536]
    expression: CallExpression[511,535]
      callee: MemberExpression[511,522]
        object: Identifier[511,518] name="console"
        property: Identifier[519,522] name="log"
      arguments: CallExpression[523,534]
        callee: MemberExpression[523,532]
          object: Identifier[523,527] name="seen"
          property: Identifier[528,532] name="join"
```

## prints {"mode":"beautify"}: code

```
var seen = [];
function make(object) {
  seen.push("made");
  return object;
}
for (var key in make({ a: 1 })) seen.push(key);
function list(array) {
  seen.push("listed");
  return array;
}
for (var item of list([2])) seen.push(item);
function pick(object) {
  seen.push("picked");
  return object;
}
for (var name in pick({ b: 1 }) ? { c: 1 } : {}) seen.push(name);
console.log(seen.join());
```

## prints {"mode":"minify"}: code

```
var seen=[];function make(object){seen.push("made");return object}for(var key in make({a:1}))seen.push(key);function list(array){seen.push("listed");return array}for(var item of list([2]))seen.push(item);function pick(object){seen.push("picked");return object}for(var name in pick({b:1})?{c:1}:{})seen.push(name);console.log(seen.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var seen=[];for(var key in seen.push("made"),{a:1})seen.push(key);for(var item of(seen.push("listed"),[2]))seen.push(item);for(var name in(seen.push("picked"),{b:1})?{c:1}:{})seen.push(name);console.log(seen.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var seen=[];function make(object){return seen.push("made"),object}for(var key in make({a:1}))seen.push(key);function list(array){return seen.push("listed"),array}for(var item of list([2]))seen.push(item);function pick(object){return seen.push("picked"),object}for(var name in pick({b:1})?{c:1}:{})seen.push(name);console.log(seen.join());
```

## prints {"mode":"copy"}: code

```
// A call printing as what its function runs, then returns, prints that
// sequence bare as a `for`-`in`'s object, in parentheses as a `for`-`of`'s.
var seen = [];
function make(object) {
	seen.push("made");
	return object;
}
for (var key in make({ a: 1 })) seen.push(key);
function list(array) {
	seen.push("listed");
	return array;
}
for (var item of list([2])) seen.push(item);
function pick(object) {
	seen.push("picked");
	return object;
}
for (var name in pick({ b: 1 }) ? { c: 1 } : {}) seen.push(name);
console.log(seen.join());

```
