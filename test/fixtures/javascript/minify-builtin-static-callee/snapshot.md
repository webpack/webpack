## tokenizes: tokens

```
function[0,8] name[9,18] ([18,19] name[19,23] ,[23,24] name[25,29] )[29,30] {[31,32] const[34,39] name[40,46] =[47,48] name[49,53] ([53,54] )[54,55] ;[55,56] return[58,64] name[65,72] .[72,73] name[73,82] ([82,83] name[83,89] ,[89,90] name[91,95] )[95,96] ;[96,97] }[98,99] function[100,108] name[109,113] ([113,114] name[114,118] )[118,119] {[120,121] const[123,128] name[129,135] =[136,137] name[138,142] ([142,143] )[143,144] ;[144,145] return[147,153] name[154,160] .[160,161] name[161,165] ([165,166] name[166,172] )[172,173] ;[173,174] }[175,176] function[177,185] name[186,192] ([192,193] name[193,197] )[197,198] {[199,200] const[202,207] name[208,213] =[214,215] name[216,220] ([220,221] )[221,222] ;[222,223] return[225,231] name[232,239] .[239,240] name[240,243] ([243,244] name[244,249] )[249,250] ;[250,251] }[252,253] function[254,262] name[263,271] ([271,272] name[272,276] )[276,277] {[278,279] const[281,286] name[287,292] =[293,294] name[295,299] ([299,300] )[300,301] ;[301,302] return[304,310] name[311,318] .[318,319] name[319,322] ([322,323] name[323,328] )[328,329] ;[329,330] }[331,332] name[333,340] .[340,341] name[341,344] ([344,345] name[347,356] ([356,357] ([357,358] )[358,359] =>[360,362] name[363,368] ,[368,369] [[370,371] num[371,372] ][372,373] )[373,374] .[374,375] name[375,381] ,[381,382] name[384,388] ([388,389] ([389,390] )[390,391] =>[392,394] ([395,396] {[396,397] name[398,399] :[399,400] num[401,402] }[403,404] )[404,405] )[405,406] ,[406,407] name[409,415] ([415,416] ([416,417] )[417,418] =>[419,421] num[422,423] )[423,424] ,[424,425] name[427,435] )[436,437] ;[437,438] end=439
```

## parses: tree

```
Program[0,439] sourceType="module"
  body[0]: FunctionDeclaration[0,99]
    id: Identifier[9,18] name="construct"
    params[0]: Identifier[19,23] name="pick"
    params[1]: Identifier[25,29] name="args"
    body: BlockStatement[31,99]
      body[0]: VariableDeclaration[34,56] kind="const"
        declarations: VariableDeclarator[40,55]
          id: Identifier[40,46] name="target"
          init: CallExpression[49,55]
            callee: Identifier[49,53] name="pick"
      body[1]: ReturnStatement[58,97]
        argument: CallExpression[65,96]
          callee: MemberExpression[65,82]
            object: Identifier[65,72] name="Reflect"
            property: Identifier[73,82] name="construct"
          arguments[0]: Identifier[83,89] name="target"
          arguments[1]: Identifier[91,95] name="args"
  body[1]: FunctionDeclaration[100,176]
    id: Identifier[109,113] name="keys"
    params: Identifier[114,118] name="pick"
    body: BlockStatement[120,176]
      body[0]: VariableDeclaration[123,145] kind="const"
        declarations: VariableDeclarator[129,144]
          id: Identifier[129,135] name="object"
          init: CallExpression[138,144]
            callee: Identifier[138,142] name="pick"
      body[1]: ReturnStatement[147,174]
        argument: CallExpression[154,173]
          callee: MemberExpression[154,165]
            object: Identifier[154,160] name="Object"
            property: Identifier[161,165] name="keys"
          arguments: Identifier[166,172] name="object"
  body[2]: FunctionDeclaration[177,253]
    id: Identifier[186,192] name="logged"
    params: Identifier[193,197] name="pick"
    body: BlockStatement[199,253]
      body[0]: VariableDeclaration[202,223] kind="const"
        declarations: VariableDeclarator[208,222]
          id: Identifier[208,213] name="value"
          init: CallExpression[216,222]
            callee: Identifier[216,220] name="pick"
      body[1]: ReturnStatement[225,251]
        argument: CallExpression[232,250]
          callee: MemberExpression[232,243]
            object: Identifier[232,239] name="console"
            property: Identifier[240,243] name="log"
          arguments: Identifier[244,249] name="value"
  body[3]: FunctionDeclaration[254,332]
    id: Identifier[263,271] name="exported"
    params: Identifier[272,276] name="pick"
    body: BlockStatement[278,332]
      body[0]: VariableDeclaration[281,302] kind="const"
        declarations: VariableDeclarator[287,301]
          id: Identifier[287,292] name="value"
          init: CallExpression[295,301]
            callee: Identifier[295,299] name="pick"
      body[1]: ReturnStatement[304,330]
        argument: CallExpression[311,329]
          callee: MemberExpression[311,322]
            object: Identifier[311,318] name="exports"
            property: Identifier[319,322] name="foo"
          arguments: Identifier[323,328] name="value"
  body[4]: ExpressionStatement[333,438]
    expression: CallExpression[333,437]
      callee: MemberExpression[333,344]
        object: Identifier[333,340] name="console"
        property: Identifier[341,344] name="log"
      arguments[0]: MemberExpression[347,381]
        object: CallExpression[347,374]
          callee: Identifier[347,356] name="construct"
          arguments[0]: ArrowFunctionExpression[357,368] expression
            body: Identifier[363,368] name="Array"
          arguments[1]: ArrayExpression[370,373]
            elements: Literal[371,372] value=3 raw="3"
        property: Identifier[375,381] name="length"
      arguments[1]: CallExpression[384,406]
        callee: Identifier[384,388] name="keys"
        arguments: ArrowFunctionExpression[389,405] expression
          body: ObjectExpression[396,404]
            properties: Property[398,402] kind="init"
              key: Identifier[398,399] name="a"
              value: Literal[401,402] value=1 raw="1"
      arguments[2]: CallExpression[409,424]
        callee: Identifier[409,415] name="logged"
        arguments: ArrowFunctionExpression[416,423] expression
          body: Literal[422,423] value=1 raw="1"
      arguments[3]: Identifier[427,435] name="exported"
```

## prints {"mode":"beautify"}: code

```
function construct(pick, args) {
  const target = pick();
  return Reflect.construct(target, args);
}
function keys(pick) {
  const object = pick();
  return Object.keys(object);
}
function logged(pick) {
  const value = pick();
  return console.log(value);
}
function exported(pick) {
  const value = pick();
  return exports.foo(value);
}
console.log(
  construct(() => Array, [3]).length,
  keys(() => ({ a: 1 })),
  logged(() => 1),
  exported
);
```

## prints {"mode":"minify"}: code

```
function construct(pick,args){const target=pick();return Reflect.construct(target,args)}function keys(pick){const object=pick();return Object.keys(object)}function logged(pick){const value=pick();return console.log(value)}function exported(pick){const value=pick();return exports.foo(value)}console.log(construct(()=>Array,[3]).length,keys(()=>({a:1})),logged(()=>1),exported);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function construct(pick,args){return Reflect.construct(pick(),args)}function keys(pick){return Object.keys(pick())}function logged(pick){let value=pick();return console.log(value)}function exported(pick){let value=pick();return exports.foo(value)}console.log(construct(()=>Array,[3]).length,keys(()=>({a:1})),logged(()=>1),exported);
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
function construct(pick,args){return Reflect.construct(pick(),args)}function keys(pick){return Object.keys(pick())}function logged(pick){let value=pick();return console.log(value)}function exported(pick){let value=pick();return exports.foo(value)}console.log(construct(()=>Array,[3]).length,keys(()=>({a:1})),logged(()=>1),exported);
```

## prints {"mode":"copy"}: code

```
function construct(pick, args) {
	const target = pick();
	return Reflect.construct(target, args);
}
function keys(pick) {
	const object = pick();
	return Object.keys(object);
}
function logged(pick) {
	const value = pick();
	return console.log(value);
}
function exported(pick) {
	const value = pick();
	return exports.foo(value);
}
console.log(
	construct(() => Array, [3]).length,
	keys(() => ({ a: 1 })),
	logged(() => 1),
	exported
);

```
