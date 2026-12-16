## tokenizes: tokens

```
function[0,8] name[9,22] ([22,23] name[23,29] )[29,30] {[31,32] var[34,37] name[38,40] ,[40,41] name[42,44] ;[44,45] return[47,53] ([54,55] name[55,57] =[58,59] ([62,63] name[63,65] =[66,67] name[68,74] .[74,75] name[75,80] )[80,81] ==/!=/===/!==[82,85] null[86,90] ||[91,93] name[94,96] ==/!=/===/!==[97,100] void[101,105] num[106,107] ?[108,109] void[110,114] num[115,116] :[117,118] name[119,121] .[121,122] name[122,127] )[127,128] ==/!=/===/!==[129,132] null[135,139] &&[140,142] name[143,145] ==/!=/===/!==[146,149] void[150,154] num[155,156] ?[159,160] name[161,163] :[166,167] string[168,174|169,173]="none" ;[174,175] }[176,177] function[179,187] name[188,203] ([203,204] name[204,210] )[210,211] {[212,213] var[215,218] name[219,221] ;[221,222] name[224,230] .[230,231] name[231,236] =[237,238] ([241,242] name[242,244] =[245,246] name[247,253] .[253,254] name[254,259] )[259,260] ==/!=/===/!==[261,264] null[265,269] &&[270,272] name[273,275] ==/!=/===/!==[276,279] void[280,284] num[285,286] ?[287,288] name[289,291] :[292,293] string[294,303|295,302]="default" ;[303,304] return[306,312] name[313,319] .[319,320] name[320,325] ;[325,326] }[327,328] name[330,337] .[337,338] name[338,341] ([341,342] name[344,357] ([357,358] {[358,359] name[360,365] :[365,366] {[367,368] name[369,374] :[374,375] num[376,377] }[378,379] }[380,381] )[381,382] ,[382,383] name[385,398] ([398,399] {[399,400] }[400,401] )[401,402] ,[402,403] name[405,420] ([420,421] {[421,422] name[423,428] :[428,429] num[430,431] }[432,433] )[433,434] ,[434,435] name[437,452] ([452,453] {[453,454] }[454,455] )[455,456] )[457,458] ;[458,459] end=460
```

## parses: tree

```
Program[0,460] sourceType="module"
  body[0]: FunctionDeclaration[0,177]
    id: Identifier[9,22] name="deepTemporary"
    params: Identifier[23,29] name="source"
    body: BlockStatement[31,177]
      body[0]: VariableDeclaration[34,45] kind="var"
        declarations[0]: VariableDeclarator[38,40]
          id: Identifier[38,40] name="_a"
        declarations[1]: VariableDeclarator[42,44]
          id: Identifier[42,44] name="_b"
      body[1]: ReturnStatement[47,175]
        argument: ConditionalExpression[54,174]
          test: LogicalExpression[54,156] operator="&&"
            left: BinaryExpression[54,139] operator="!=="
              left: AssignmentExpression[55,127] operator="="
                left: Identifier[55,57] name="_b"
                right: ConditionalExpression[62,127]
                  test: LogicalExpression[62,107] operator="||"
                    left: BinaryExpression[62,90] operator="==="
                      left: AssignmentExpression[63,80] operator="="
                        left: Identifier[63,65] name="_a"
                        right: MemberExpression[68,80]
                          object: Identifier[68,74] name="source"
                          property: Identifier[75,80] name="inner"
                      right: Literal[86,90] raw="null"
                    right: BinaryExpression[94,107] operator="==="
                      left: Identifier[94,96] name="_a"
                      right: UnaryExpression[101,107] prefix operator="void"
                        argument: Literal[106,107] value=0 raw="0"
                  consequent: UnaryExpression[110,116] prefix operator="void"
                    argument: Literal[115,116] value=0 raw="0"
                  alternate: MemberExpression[119,127]
                    object: Identifier[119,121] name="_a"
                    property: Identifier[122,127] name="value"
              right: Literal[135,139] raw="null"
            right: BinaryExpression[143,156] operator="!=="
              left: Identifier[143,145] name="_b"
              right: UnaryExpression[150,156] prefix operator="void"
                argument: Literal[155,156] value=0 raw="0"
          consequent: Identifier[161,163] name="_b"
          alternate: Literal[168,174] value="none" raw="\"none\""
  body[1]: FunctionDeclaration[179,328]
    id: Identifier[188,203] name="assignTemporary"
    params: Identifier[204,210] name="target"
    body: BlockStatement[212,328]
      body[0]: VariableDeclaration[215,222] kind="var"
        declarations: VariableDeclarator[219,221]
          id: Identifier[219,221] name="_a"
      body[1]: ExpressionStatement[224,304]
        expression: AssignmentExpression[224,303] operator="="
          left: MemberExpression[224,236]
            object: Identifier[224,230] name="target"
            property: Identifier[231,236] name="value"
          right: ConditionalExpression[241,303]
            test: LogicalExpression[241,286] operator="&&"
              left: BinaryExpression[241,269] operator="!=="
                left: AssignmentExpression[242,259] operator="="
                  left: Identifier[242,244] name="_a"
                  right: MemberExpression[247,259]
                    object: Identifier[247,253] name="target"
                    property: Identifier[254,259] name="given"
                right: Literal[265,269] raw="null"
              right: BinaryExpression[273,286] operator="!=="
                left: Identifier[273,275] name="_a"
                right: UnaryExpression[280,286] prefix operator="void"
                  argument: Literal[285,286] value=0 raw="0"
            consequent: Identifier[289,291] name="_a"
            alternate: Literal[294,303] value="default" raw="\"default\""
      body[2]: ReturnStatement[306,326]
        argument: MemberExpression[313,325]
          object: Identifier[313,319] name="target"
          property: Identifier[320,325] name="value"
  body[2]: ExpressionStatement[330,459]
    expression: CallExpression[330,458]
      callee: MemberExpression[330,341]
        object: Identifier[330,337] name="console"
        property: Identifier[338,341] name="log"
      arguments[0]: CallExpression[344,382]
        callee: Identifier[344,357] name="deepTemporary"
        arguments: ObjectExpression[358,381]
          properties: Property[360,379] kind="init"
            key: Identifier[360,365] name="inner"
            value: ObjectExpression[367,379]
              properties: Property[369,377] kind="init"
                key: Identifier[369,374] name="value"
                value: Literal[376,377] value=0 raw="0"
      arguments[1]: CallExpression[385,402]
        callee: Identifier[385,398] name="deepTemporary"
        arguments: ObjectExpression[399,401]
      arguments[2]: CallExpression[405,434]
        callee: Identifier[405,420] name="assignTemporary"
        arguments: ObjectExpression[421,433]
          properties: Property[423,431] kind="init"
            key: Identifier[423,428] name="given"
            value: Literal[430,431] value=0 raw="0"
      arguments[3]: CallExpression[437,456]
        callee: Identifier[437,452] name="assignTemporary"
        arguments: ObjectExpression[453,455]
```

## prints {"mode":"beautify"}: code

```
function deepTemporary(source) {
  var _a, _b;
  return (
        _b = (_a = source.inner) === null || _a === void 0 ? void 0 : _a.value
      ) !==
      null &&
    _b !== void 0 ? _b : "none";
}

function assignTemporary(target) {
  var _a;
  target.value = (_a = target.given) !== null && _a !== void 0 ? _a : "default";
  return target.value;
}

console.log(
  deepTemporary({ inner: { value: 0 } }),
  deepTemporary({}),
  assignTemporary({ given: 0 }),
  assignTemporary({})
);
```

## prints {"mode":"minify"}: code

```
function deepTemporary(source){var _a,_b;return(_b=(_a=source.inner)===null||_a===void 0?void 0:_a.value)!==null&&_b!==void 0?_b:"none"}function assignTemporary(target){var _a;target.value=(_a=target.given)!==null&&_a!==void 0?_a:"default";return target.value}console.log(deepTemporary({inner:{value:0}}),deepTemporary({}),assignTemporary({given:0}),assignTemporary({}));
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
function deepTemporary(source){return source.inner?.value??`none`}function assignTemporary(target){return target.value=target.given??`default`,target.value}console.log(deepTemporary({inner:{value:0}}),deepTemporary({}),assignTemporary({given:0}),assignTemporary({}));
```

## prints {"mode":"copy"}: code

```
function deepTemporary(source) {
	var _a, _b;
	return (_b =
		(_a = source.inner) === null || _a === void 0 ? void 0 : _a.value) !==
		null && _b !== void 0
		? _b
		: "none";
}

function assignTemporary(target) {
	var _a;
	target.value =
		(_a = target.given) !== null && _a !== void 0 ? _a : "default";
	return target.value;
}

console.log(
	deepTemporary({ inner: { value: 0 } }),
	deepTemporary({}),
	assignTemporary({ given: 0 }),
	assignTemporary({})
);

```
