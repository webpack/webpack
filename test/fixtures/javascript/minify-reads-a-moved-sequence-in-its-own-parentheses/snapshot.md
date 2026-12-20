## tokenizes: tokens

```
comment[0,79|2,79|0,2]// comment[80,153|82,153|80,82]// comment[154,217|156,217|154,156]// function[218,226] name[227,231] ([231,232] )[232,233] {[234,235] name[237,244] .[244,245] name[245,248] ([248,249] string[249,255|250,254]="read" )[255,256] ;[256,257] return[259,265] num[266,267] ;[267,268] }[269,270] function[271,279] name[280,286] ([286,287] )[287,288] {[289,290] for[292,295] ([296,297] var[297,300] name[301,302] =[303,304] name[305,309] ([309,310] )[310,311] ,[311,312] name[313,314] =[315,316] !/~[317,318] name[318,319] ;[319,320] ;[321,322] )[323,324] return[325,331] name[332,333] ;[333,334] }[335,336] function[337,345] name[346,349] ([349,350] name[350,351] ,[351,352] name[353,354] )[354,355] {[356,357] void[359,363] num[364,365] ;[365,366] return[368,374] name[375,376] +/-[377,378] name[379,380] ;[380,381] }[382,383] function[384,392] name[393,399] ([399,400] name[400,401] ,[401,402] name[403,404] )[404,405] {[406,407] var[409,412] name[413,414] =[415,416] name[417,420] ([420,421] name[421,422] ,[422,423] name[424,425] )[425,426] ;[426,427] var[429,432] name[433,434] =[435,436] !/~[437,438] name[438,439] ;[439,440] name[442,449] .[449,450] name[450,453] ([453,454] string[454,462|455,461]="summed" )[462,463] ;[463,464] return[466,472] name[473,474] ;[474,475] }[476,477] name[478,485] .[485,486] name[486,489] ([489,490] name[490,496] ([496,497] )[497,498] ,[498,499] name[500,506] ([506,507] name[507,511] .[511,512] name[512,517] ([517,518] string[518,521|519,520]="1" )[521,522] ,[522,523] name[524,528] .[528,529] name[529,534] ([534,535] string[535,539|536,538]="-1" )[539,540] )[540,541] )[541,542] ;[542,543] end=544
```

## parses: tree

```
Program[0,544] sourceType="module"
  body[0]: FunctionDeclaration[218,270]
    id: Identifier[227,231] name="read"
    body: BlockStatement[234,270]
      body[0]: ExpressionStatement[237,257]
        expression: CallExpression[237,256]
          callee: MemberExpression[237,248]
            object: Identifier[237,244] name="console"
            property: Identifier[245,248] name="log"
          arguments: Literal[249,255] value="read" raw="\"read\""
      body[1]: ReturnStatement[259,268]
        argument: Literal[266,267] value=0 raw="0"
  body[1]: FunctionDeclaration[271,336]
    id: Identifier[280,286] name="looped"
    body: BlockStatement[289,336]
      body: ForStatement[292,334]
        init: VariableDeclaration[297,319] kind="var"
          declarations[0]: VariableDeclarator[301,311]
            id: Identifier[301,302] name="a"
            init: CallExpression[305,311]
              callee: Identifier[305,309] name="read"
          declarations[1]: VariableDeclarator[313,319]
            id: Identifier[313,314] name="b"
            init: UnaryExpression[317,319] prefix operator="!"
              argument: Identifier[318,319] name="a"
        body: ReturnStatement[325,334]
          argument: Identifier[332,333] name="b"
  body[2]: FunctionDeclaration[337,383]
    id: Identifier[346,349] name="sum"
    params[0]: Identifier[350,351] name="x"
    params[1]: Identifier[353,354] name="y"
    body: BlockStatement[356,383]
      body[0]: ExpressionStatement[359,366]
        expression: UnaryExpression[359,365] prefix operator="void"
          argument: Literal[364,365] value=0 raw="0"
      body[1]: ReturnStatement[368,381]
        argument: BinaryExpression[375,380] operator="+"
          left: Identifier[375,376] name="x"
          right: Identifier[379,380] name="y"
  body[3]: FunctionDeclaration[384,477]
    id: Identifier[393,399] name="summed"
    params[0]: Identifier[400,401] name="x"
    params[1]: Identifier[403,404] name="y"
    body: BlockStatement[406,477]
      body[0]: VariableDeclaration[409,427] kind="var"
        declarations: VariableDeclarator[413,426]
          id: Identifier[413,414] name="a"
          init: CallExpression[417,426]
            callee: Identifier[417,420] name="sum"
            arguments[0]: Identifier[421,422] name="x"
            arguments[1]: Identifier[424,425] name="y"
      body[1]: VariableDeclaration[429,440] kind="var"
        declarations: VariableDeclarator[433,439]
          id: Identifier[433,434] name="b"
          init: UnaryExpression[437,439] prefix operator="!"
            argument: Identifier[438,439] name="a"
      body[2]: ExpressionStatement[442,464]
        expression: CallExpression[442,463]
          callee: MemberExpression[442,453]
            object: Identifier[442,449] name="console"
            property: Identifier[450,453] name="log"
          arguments: Literal[454,462] value="summed" raw="\"summed\""
      body[3]: ReturnStatement[466,475]
        argument: Identifier[473,474] name="b"
  body[4]: ExpressionStatement[478,543]
    expression: CallExpression[478,542]
      callee: MemberExpression[478,489]
        object: Identifier[478,485] name="console"
        property: Identifier[486,489] name="log"
      arguments[0]: CallExpression[490,498]
        callee: Identifier[490,496] name="looped"
      arguments[1]: CallExpression[500,541]
        callee: Identifier[500,506] name="summed"
        arguments[0]: CallExpression[507,522]
          callee: MemberExpression[507,517]
            object: Identifier[507,511] name="JSON"
            property: Identifier[512,517] name="parse"
          arguments: Literal[518,521] value="1" raw="\"1\""
        arguments[1]: CallExpression[524,540]
          callee: MemberExpression[524,534]
            object: Identifier[524,528] name="JSON"
            property: Identifier[529,534] name="parse"
          arguments: Literal[535,539] value="-1" raw="\"-1\""
```

## prints {"mode":"beautify"}: code

```
function read() {
  console.log("read");
  return 0;
}
function looped() {
  for (var a = read(), b = !a; ;) return b;
}
function sum(x, y) {
  void 0;
  return x + y;
}
function summed(x, y) {
  var a = sum(x, y);
  var b = !a;
  console.log("summed");
  return b;
}
console.log(looped(), summed(JSON.parse("1"), JSON.parse("-1")));
```

## prints {"mode":"minify"}: code

```
function read(){console.log("read");return 0}function looped(){for(var a=read(),b=!a;;)return b}function sum(x,y){void 0;return x+y}function summed(x,y){var a=sum(x,y);var b=!a;console.log("summed");return b}console.log(looped(),summed(JSON.parse("1"),JSON.parse("-1")));
```

## prints {"mode":"copy"}: code

```
// A value a call printing as its function's statements and returned value sets
// reads in the parentheses that call printed, a loop's head too; with no
// statement printing, the read parenthesizes the value itself.
function read() {
	console.log("read");
	return 0;
}
function looped() {
	for (var a = read(), b = !a; ; ) return b;
}
function sum(x, y) {
	void 0;
	return x + y;
}
function summed(x, y) {
	var a = sum(x, y);
	var b = !a;
	console.log("summed");
	return b;
}
console.log(looped(), summed(JSON.parse("1"), JSON.parse("-1")));

```
