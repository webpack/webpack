## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,20] )[20,21] {[22,23] var[25,28] name[29,31] ;[31,32] return[34,40] ([41,42] name[42,44] =[45,46] name[47,53] .[53,54] name[54,59] )[59,60] ==/!=/===/!==[61,64] null[65,69] &&[70,72] name[73,75] ==/!=/===/!==[76,79] void[80,84] num[85,86] ?[87,88] name[89,91] :[92,93] string[94,100|95,99]="none" ;[100,101] }[102,103] name[104,111] .[111,112] name[112,115] ([115,116] name[116,120] ([120,121] {[121,122] name[123,128] :[128,129] num[130,131] }[132,133] )[133,134] ,[134,135] name[136,140] ([140,141] {[141,142] name[143,148] :[148,149] null[150,154] }[155,156] )[156,157] ,[157,158] name[159,163] ([163,164] {[164,165] }[165,166] )[166,167] )[167,168] ;[168,169] end=170
```

## parses: tree

```
Program[0,170] sourceType="module"
  body[0]: FunctionDeclaration[0,103]
    id: Identifier[9,13] name="pick"
    params: Identifier[14,20] name="source"
    body: BlockStatement[22,103]
      body[0]: VariableDeclaration[25,32] kind="var"
        declarations: VariableDeclarator[29,31]
          id: Identifier[29,31] name="_a"
      body[1]: ReturnStatement[34,101]
        argument: ConditionalExpression[41,100]
          test: LogicalExpression[41,86] operator="&&"
            left: BinaryExpression[41,69] operator="!=="
              left: AssignmentExpression[42,59] operator="="
                left: Identifier[42,44] name="_a"
                right: MemberExpression[47,59]
                  object: Identifier[47,53] name="source"
                  property: Identifier[54,59] name="value"
              right: Literal[65,69] raw="null"
            right: BinaryExpression[73,86] operator="!=="
              left: Identifier[73,75] name="_a"
              right: UnaryExpression[80,86] prefix operator="void"
                argument: Literal[85,86] value=0 raw="0"
          consequent: Identifier[89,91] name="_a"
          alternate: Literal[94,100] value="none" raw="\"none\""
  body[1]: ExpressionStatement[104,169]
    expression: CallExpression[104,168]
      callee: MemberExpression[104,115]
        object: Identifier[104,111] name="console"
        property: Identifier[112,115] name="log"
      arguments[0]: CallExpression[116,134]
        callee: Identifier[116,120] name="pick"
        arguments: ObjectExpression[121,133]
          properties: Property[123,131] kind="init"
            key: Identifier[123,128] name="value"
            value: Literal[130,131] value=0 raw="0"
      arguments[1]: CallExpression[136,157]
        callee: Identifier[136,140] name="pick"
        arguments: ObjectExpression[141,156]
          properties: Property[143,154] kind="init"
            key: Identifier[143,148] name="value"
            value: Literal[150,154] raw="null"
      arguments[2]: CallExpression[159,167]
        callee: Identifier[159,163] name="pick"
        arguments: ObjectExpression[164,166]
```

## prints {"mode":"beautify"}: code

```
function pick(source) {
  var _a;
  return (_a = source.value) !== null && _a !== void 0 ? _a : "none";
}
console.log(pick({ value: 0 }), pick({ value: null }), pick({}));
```

## prints {"mode":"minify"}: code

```
function pick(source){var _a;return(_a=source.value)!==null&&_a!==void 0?_a:"none"}console.log(pick({value:0}),pick({value:null}),pick({}));
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
function pick(source){return source.value??`none`}console.log(pick({value:0}),pick({value:null}),pick({}));
```

## prints {"mode":"copy"}: code

```
function pick(source) {
	var _a;
	return (_a = source.value) !== null && _a !== void 0 ? _a : "none";
}
console.log(pick({ value: 0 }), pick({ value: null }), pick({}));

```
