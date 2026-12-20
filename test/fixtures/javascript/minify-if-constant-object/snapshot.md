## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] const[16,21] name[22,29] =[30,31] {[32,33] name[34,41] :[41,42] true[43,47] }[48,49] ;[49,50] if[52,54] ([55,56] name[56,63] )[63,64] name[65,72] .[72,73] name[73,76] ([76,77] string[77,82|78,81]="set" )[82,83] ;[83,84] }[85,86] )[86,87] ([87,88] )[88,89] ;[89,90] ([91,92] function[92,100] ([101,102] )[102,103] {[104,105] const[107,112] name[113,120] =[121,122] {[123,124] name[125,130] :[130,131] num[132,133] }[134,135] ;[135,136] if[138,140] ([141,142] name[142,149] )[149,150] name[151,158] .[158,159] name[159,162] ([162,163] name[163,170] .[170,171] name[171,176] )[176,177] ;[177,178] else[180,184] name[185,192] .[192,193] name[193,196] ([196,197] string[197,204|198,203]="unset" )[204,205] ;[205,206] }[207,208] )[208,209] ([209,210] )[210,211] ;[211,212] ([213,214] function[214,222] ([223,224] )[224,225] {[226,227] const[229,234] name[235,242] =[243,244] {[245,246] name[247,252] :[252,253] num[254,255] }[256,257] ;[257,258] if[260,262] ([263,264] !/~[264,265] name[265,272] )[272,273] name[274,281] .[281,282] name[282,285] ([285,286] string[286,293|287,292]="unset" )[293,294] ;[294,295] else[297,301] name[302,309] .[309,310] name[310,313] ([313,314] string[314,319|315,318]="set" )[319,320] ;[320,321] }[322,323] )[323,324] ([324,325] )[325,326] ;[326,327] if[328,330] ([331,332] typeof[332,338] name[339,349] )[349,350] name[351,358] .[358,359] name[359,362] ([362,363] string[363,371|364,370]="typeof" )[371,372] ;[372,373] else[374,378] name[379,386] .[386,387] name[387,390] ([390,391] string[391,398|392,397]="never" )[398,399] ;[399,400] end=401
```

## parses: tree

```
Program[0,401] sourceType="module"
  body[0]: ExpressionStatement[0,90]
    expression: CallExpression[0,89]
      callee: FunctionExpression[1,86]
        body: BlockStatement[13,86]
          body[0]: VariableDeclaration[16,50] kind="const"
            declarations: VariableDeclarator[22,49]
              id: Identifier[22,29] name="options"
              init: ObjectExpression[32,49]
                properties: Property[34,47] kind="init"
                  key: Identifier[34,41] name="verbose"
                  value: Literal[43,47] value=true raw="true"
          body[1]: IfStatement[52,84]
            test: Identifier[56,63] name="options"
            consequent: ExpressionStatement[65,84]
              expression: CallExpression[65,83]
                callee: MemberExpression[65,76]
                  object: Identifier[65,72] name="console"
                  property: Identifier[73,76] name="log"
                arguments: Literal[77,82] value="set" raw="\"set\""
  body[1]: ExpressionStatement[91,212]
    expression: CallExpression[91,211]
      callee: FunctionExpression[92,208]
        body: BlockStatement[104,208]
          body[0]: VariableDeclaration[107,136] kind="const"
            declarations: VariableDeclarator[113,135]
              id: Identifier[113,120] name="options"
              init: ObjectExpression[123,135]
                properties: Property[125,133] kind="init"
                  key: Identifier[125,130] name="level"
                  value: Literal[132,133] value=2 raw="2"
          body[1]: IfStatement[138,206]
            test: Identifier[142,149] name="options"
            consequent: ExpressionStatement[151,178]
              expression: CallExpression[151,177]
                callee: MemberExpression[151,162]
                  object: Identifier[151,158] name="console"
                  property: Identifier[159,162] name="log"
                arguments: MemberExpression[163,176]
                  object: Identifier[163,170] name="options"
                  property: Identifier[171,176] name="level"
            alternate: ExpressionStatement[185,206]
              expression: CallExpression[185,205]
                callee: MemberExpression[185,196]
                  object: Identifier[185,192] name="console"
                  property: Identifier[193,196] name="log"
                arguments: Literal[197,204] value="unset" raw="\"unset\""
  body[2]: ExpressionStatement[213,327]
    expression: CallExpression[213,326]
      callee: FunctionExpression[214,323]
        body: BlockStatement[226,323]
          body[0]: VariableDeclaration[229,258] kind="const"
            declarations: VariableDeclarator[235,257]
              id: Identifier[235,242] name="options"
              init: ObjectExpression[245,257]
                properties: Property[247,255] kind="init"
                  key: Identifier[247,252] name="level"
                  value: Literal[254,255] value=3 raw="3"
          body[1]: IfStatement[260,321]
            test: UnaryExpression[264,272] prefix operator="!"
              argument: Identifier[265,272] name="options"
            consequent: ExpressionStatement[274,295]
              expression: CallExpression[274,294]
                callee: MemberExpression[274,285]
                  object: Identifier[274,281] name="console"
                  property: Identifier[282,285] name="log"
                arguments: Literal[286,293] value="unset" raw="\"unset\""
            alternate: ExpressionStatement[302,321]
              expression: CallExpression[302,320]
                callee: MemberExpression[302,313]
                  object: Identifier[302,309] name="console"
                  property: Identifier[310,313] name="log"
                arguments: Literal[314,319] value="set" raw="\"set\""
  body[3]: IfStatement[328,400]
    test: UnaryExpression[332,349] prefix operator="typeof"
      argument: Identifier[339,349] name="globalThis"
    consequent: ExpressionStatement[351,373]
      expression: CallExpression[351,372]
        callee: MemberExpression[351,362]
          object: Identifier[351,358] name="console"
          property: Identifier[359,362] name="log"
        arguments: Literal[363,371] value="typeof" raw="\"typeof\""
    alternate: ExpressionStatement[379,400]
      expression: CallExpression[379,399]
        callee: MemberExpression[379,390]
          object: Identifier[379,386] name="console"
          property: Identifier[387,390] name="log"
        arguments: Literal[391,398] value="never" raw="\"never\""
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    const options = { verbose: true };
    if (options) console.log("set");
  }
)();
(
  function () {
    const options = { level: 2 };
    if (options) console.log(options.level); else console.log("unset");
  }
)();
(
  function () {
    const options = { level: 3 };
    if (!options) console.log("unset"); else console.log("set");
  }
)();
if (typeof globalThis) console.log("typeof"); else console.log("never");
```

## prints {"mode":"minify"}: code

```
(function(){const options={verbose:true};if(options)console.log("set")})();(function(){const options={level:2};if(options)console.log(options.level);else console.log("unset")})();(function(){const options={level:3};if(!options)console.log("unset");else console.log("set")})();if(typeof globalThis)console.log("typeof");else console.log("never");
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log("set"),console.log(2),console.log("set"),console.log("typeof");
```

## prints {"mode":"copy"}: code

```
(function () {
	const options = { verbose: true };
	if (options) console.log("set");
})();
(function () {
	const options = { level: 2 };
	if (options) console.log(options.level);
	else console.log("unset");
})();
(function () {
	const options = { level: 3 };
	if (!options) console.log("unset");
	else console.log("set");
})();
if (typeof globalThis) console.log("typeof");
else console.log("never");

```
