## tokenizes: tokens

```
comment[0,72|2,72|0,2]// var[73,76] name[77,80] ;[80,81] var[82,85] name[86,89] =[90,91] typeof[92,98] name[99,102] ;[102,103] name[104,111] .[111,112] name[112,115] ([115,116] name[116,119] )[119,120] ;[120,121] function[122,130] name[131,135] ([135,136] name[136,137] )[137,138] {[139,140] var[142,145] name[146,147] ;[147,148] var[150,153] name[154,155] =[156,157] name[158,159] &&[160,162] name[163,164] .[164,165] name[165,166] ;[166,167] return[169,175] name[176,177] ;[177,178] }[179,180] name[181,188] .[188,189] name[189,192] ([192,193] name[193,197] ([197,198] {[198,199] name[200,201] :[201,202] num[203,204] }[205,206] )[206,207] ,[207,208] name[209,213] ([213,214] null[214,218] )[218,219] )[219,220] ;[220,221] function[222,230] name[231,236] ([236,237] )[237,238] {[239,240] var[242,245] name[246,247] =[248,249] num[250,251] ;[251,252] var[254,257] name[258,259] ;[259,260] return[262,268] name[269,270] ;[270,271] }[272,273] name[274,281] .[281,282] name[282,285] ([285,286] name[286,291] ([291,292] )[292,293] )[293,294] ;[294,295] comment[296,342|298,342|296,298]// function[343,351] name[352,356] ([356,357] )[357,358] {[359,360] var[362,365] name[366,367] ;[367,368] if[370,372] ([373,374] num[374,375] )[375,376] {[377,378] var[381,384] name[385,386] =[387,388] num[389,390] ;[390,391] }[393,394] return[396,402] typeof[403,409] name[410,411] ;[411,412] }[413,414] name[415,422] .[422,423] name[423,426] ([426,427] name[427,431] ([431,432] )[432,433] )[433,434] ;[434,435] function[436,444] name[445,450] ([450,451] name[451,452] )[452,453] {[454,455] var[457,460] name[461,462] ;[462,463] name[465,466] ([466,467] name[467,468] )[468,469] ;[469,470] return[472,478] ;[478,479] var[481,484] name[485,486] =[487,488] num[489,490] ;[490,491] }[492,493] name[494,499] ([499,500] name[500,507] .[507,508] name[508,511] )[511,512] ;[512,513] function[514,522] name[523,527] ([527,528] name[528,529] )[529,530] {[531,532] var[534,537] name[538,539] ;[539,540] for[542,545] ([546,547] var[547,550] name[551,552] in[553,555] name[556,557] )[557,558] ;[558,559] return[561,567] name[568,569] ;[569,570] }[571,572] name[573,580] .[580,581] name[581,584] ([584,585] name[585,589] ([589,590] {[590,591] name[592,593] :[593,594] num[595,596] }[597,598] )[598,599] )[599,600] ;[600,601] end=602
```

## parses: tree

```
Program[0,602] sourceType="module"
  body[0]: VariableDeclaration[73,81] kind="var"
    declarations: VariableDeclarator[77,80]
      id: Identifier[77,80] name="top"
  body[1]: VariableDeclaration[82,103] kind="var"
    declarations: VariableDeclarator[86,102]
      id: Identifier[86,89] name="top"
      init: UnaryExpression[92,102] prefix operator="typeof"
        argument: Identifier[99,102] name="top"
  body[2]: ExpressionStatement[104,121]
    expression: CallExpression[104,120]
      callee: MemberExpression[104,115]
        object: Identifier[104,111] name="console"
        property: Identifier[112,115] name="log"
      arguments: Identifier[116,119] name="top"
  body[3]: FunctionDeclaration[122,180]
    id: Identifier[131,135] name="same"
    params: Identifier[136,137] name="o"
    body: BlockStatement[139,180]
      body[0]: VariableDeclaration[142,148] kind="var"
        declarations: VariableDeclarator[146,147]
          id: Identifier[146,147] name="a"
      body[1]: VariableDeclaration[150,167] kind="var"
        declarations: VariableDeclarator[154,166]
          id: Identifier[154,155] name="a"
          init: LogicalExpression[158,166] operator="&&"
            left: Identifier[158,159] name="o"
            right: MemberExpression[163,166]
              object: Identifier[163,164] name="o"
              property: Identifier[165,166] name="b"
      body[2]: ReturnStatement[169,178]
        argument: Identifier[176,177] name="a"
  body[4]: ExpressionStatement[181,221]
    expression: CallExpression[181,220]
      callee: MemberExpression[181,192]
        object: Identifier[181,188] name="console"
        property: Identifier[189,192] name="log"
      arguments[0]: CallExpression[193,207]
        callee: Identifier[193,197] name="same"
        arguments: ObjectExpression[198,206]
          properties: Property[200,204] kind="init"
            key: Identifier[200,201] name="b"
            value: Literal[203,204] value=1 raw="1"
      arguments[1]: CallExpression[209,219]
        callee: Identifier[209,213] name="same"
        arguments: Literal[214,218] raw="null"
  body[5]: FunctionDeclaration[222,273]
    id: Identifier[231,236] name="after"
    body: BlockStatement[239,273]
      body[0]: VariableDeclaration[242,252] kind="var"
        declarations: VariableDeclarator[246,251]
          id: Identifier[246,247] name="a"
          init: Literal[250,251] value=1 raw="1"
      body[1]: VariableDeclaration[254,260] kind="var"
        declarations: VariableDeclarator[258,259]
          id: Identifier[258,259] name="a"
      body[2]: ReturnStatement[262,271]
        argument: Identifier[269,270] name="a"
  body[6]: ExpressionStatement[274,295]
    expression: CallExpression[274,294]
      callee: MemberExpression[274,285]
        object: Identifier[274,281] name="console"
        property: Identifier[282,285] name="log"
      arguments: CallExpression[286,293]
        callee: Identifier[286,291] name="after"
  body[7]: FunctionDeclaration[343,414]
    id: Identifier[352,356] name="dead"
    body: BlockStatement[359,414]
      body[0]: VariableDeclaration[362,368] kind="var"
        declarations: VariableDeclarator[366,367]
          id: Identifier[366,367] name="a"
      body[1]: IfStatement[370,394]
        test: Literal[374,375] value=0 raw="0"
        consequent: BlockStatement[377,394]
          body: VariableDeclaration[381,391] kind="var"
            declarations: VariableDeclarator[385,390]
              id: Identifier[385,386] name="a"
              init: Literal[389,390] value=1 raw="1"
      body[2]: ReturnStatement[396,412]
        argument: UnaryExpression[403,411] prefix operator="typeof"
          argument: Identifier[410,411] name="a"
  body[8]: ExpressionStatement[415,435]
    expression: CallExpression[415,434]
      callee: MemberExpression[415,426]
        object: Identifier[415,422] name="console"
        property: Identifier[423,426] name="log"
      arguments: CallExpression[427,433]
        callee: Identifier[427,431] name="dead"
  body[9]: FunctionDeclaration[436,493]
    id: Identifier[445,450] name="exits"
    params: Identifier[451,452] name="f"
    body: BlockStatement[454,493]
      body[0]: VariableDeclaration[457,463] kind="var"
        declarations: VariableDeclarator[461,462]
          id: Identifier[461,462] name="a"
      body[1]: ExpressionStatement[465,470]
        expression: CallExpression[465,469]
          callee: Identifier[465,466] name="f"
          arguments: Identifier[467,468] name="a"
      body[2]: ReturnStatement[472,479]
      body[3]: VariableDeclaration[481,491] kind="var"
        declarations: VariableDeclarator[485,490]
          id: Identifier[485,486] name="a"
          init: Literal[489,490] value=1 raw="1"
  body[10]: ExpressionStatement[494,513]
    expression: CallExpression[494,512]
      callee: Identifier[494,499] name="exits"
      arguments: MemberExpression[500,511]
        object: Identifier[500,507] name="console"
        property: Identifier[508,511] name="log"
  body[11]: FunctionDeclaration[514,572]
    id: Identifier[523,527] name="loop"
    params: Identifier[528,529] name="o"
    body: BlockStatement[531,572]
      body[0]: VariableDeclaration[534,540] kind="var"
        declarations: VariableDeclarator[538,539]
          id: Identifier[538,539] name="k"
      body[1]: ForInStatement[542,559]
        left: VariableDeclaration[547,552] kind="var"
          declarations: VariableDeclarator[551,552]
            id: Identifier[551,552] name="k"
        right: Identifier[556,557] name="o"
        body: EmptyStatement[558,559]
      body[2]: ReturnStatement[561,570]
        argument: Identifier[568,569] name="k"
  body[12]: ExpressionStatement[573,601]
    expression: CallExpression[573,600]
      callee: MemberExpression[573,584]
        object: Identifier[573,580] name="console"
        property: Identifier[581,584] name="log"
      arguments: CallExpression[585,599]
        callee: Identifier[585,589] name="loop"
        arguments: ObjectExpression[590,598]
          properties: Property[592,596] kind="init"
            key: Identifier[592,593] name="x"
            value: Literal[595,596] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
var top;
var top = typeof top;
console.log(top);
function same(o) {
  var a;
  var a = o && o.b;
  return a;
}
console.log(same({ b: 1 }), same(null));
function after() {
  var a = 1;
  var a;
  return a;
}
console.log(after());
function dead() {
  var a;
  if (0) {
    var a = 1;
  }
  return typeof a;
}
console.log(dead());
function exits(f) {
  var a;
  f(a);
  return;
  var a = 1;
}
exits(console.log);
function loop(o) {
  var k;
  for (var k in o) ;
  return k;
}
console.log(loop({ x: 1 }));
```

## prints {"mode":"minify"}: code

```
var top;var top=typeof top;console.log(top);function same(o){var a;var a=o&&o.b;return a}console.log(same({b:1}),same(null));function after(){var a=1;var a;return a}console.log(after());function dead(){var a;if(0){var a=1}return typeof a}console.log(dead());function exits(f){var a;f(a);return;var a=1}exits(console.log);function loop(o){var k;for(var k in o);return k}console.log(loop({x:1}));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var top=typeof top;console.log(top);function same(o){return o&&o.b}console.log(same({b:1}),same(null)),console.log(1),console.log(function(){var a;return typeof a}()),function(f){f(void 0)}(console.log),console.log(function(o){var k;for(var k in o);return k}({x:1}));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var top=typeof top;console.log(top);function same(o){return o&&o.b}console.log(same({b:1}),same(null));function after(){return 1}console.log(after());function dead(){var a;return typeof a}console.log(dead());function exits(f){f(void 0)}exits(console.log);function loop(o){var k;for(var k in o);return k}console.log(loop({x:1}));
```

## prints {"mode":"copy"}: code

```
// A `var` with no value declared again where a declarator sets it goes.
var top;
var top = typeof top;
console.log(top);
function same(o) {
	var a;
	var a = o && o.b;
	return a;
}
console.log(same({ b: 1 }), same(null));
function after() {
	var a = 1;
	var a;
	return a;
}
console.log(after());
// One dead code sets declares the name still.
function dead() {
	var a;
	if (0) {
		var a = 1;
	}
	return typeof a;
}
console.log(dead());
function exits(f) {
	var a;
	f(a);
	return;
	var a = 1;
}
exits(console.log);
function loop(o) {
	var k;
	for (var k in o);
	return k;
}
console.log(loop({ x: 1 }));

```
