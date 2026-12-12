## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,21] )[21,22] {[23,24] var[26,29] name[30,43] =[44,45] +/-[46,47] num[47,48] ;[48,49] if[51,53] ([54,55] name[55,60] .[60,61] name[61,67] ==/!=/===/!==[68,71] name[72,85] )[85,86] return[87,93] string[94,101|95,100]="unset" ;[101,102] return[104,110] string[111,116|112,115]="set" ;[116,117] }[118,119] function[120,128] name[129,134] ([134,135] name[135,139] )[139,140] {[141,142] var[144,147] name[148,154] =[155,156] +/-[157,158] num[158,159] ;[159,160] return[162,168] name[169,173] ([173,174] )[174,175] +/-[176,177] name[178,184] ;[184,185] }[186,187] name[188,195] .[195,196] name[196,199] ([199,200] name[200,206] ([206,207] {[207,208] name[209,215] :[215,216] +/-[217,218] num[218,219] }[220,221] )[221,222] ,[222,223] name[224,230] ([230,231] {[231,232] name[233,239] :[239,240] num[241,242] }[243,244] )[244,245] )[245,246] ;[246,247] name[248,255] .[255,256] name[256,259] ([259,260] name[260,265] ([265,266] ([266,267] )[267,268] =>[269,271] num[272,273] )[273,274] )[274,275] ;[275,276] end=277
```

## parses: tree

```
Program[0,277] sourceType="module"
  body[0]: FunctionDeclaration[0,119]
    id: Identifier[9,15] name="status"
    params: Identifier[16,21] name="state"
    body: BlockStatement[23,119]
      body[0]: VariableDeclaration[26,49] kind="var"
        declarations: VariableDeclarator[30,48]
          id: Identifier[30,43] name="uninitialized"
          init: UnaryExpression[46,48] prefix operator="-"
            argument: Literal[47,48] value=1 raw="1"
      body[1]: IfStatement[51,102]
        test: BinaryExpression[55,85] operator="==="
          left: MemberExpression[55,67]
            object: Identifier[55,60] name="state"
            property: Identifier[61,67] name="status"
          right: Identifier[72,85] name="uninitialized"
        consequent: ReturnStatement[87,102]
          argument: Literal[94,101] value="unset" raw="\"unset\""
      body[2]: ReturnStatement[104,117]
        argument: Literal[111,116] value="set" raw="\"set\""
  body[1]: FunctionDeclaration[120,187]
    id: Identifier[129,134] name="shift"
    params: Identifier[135,139] name="read"
    body: BlockStatement[141,187]
      body[0]: VariableDeclaration[144,160] kind="var"
        declarations: VariableDeclarator[148,159]
          id: Identifier[148,154] name="offset"
          init: UnaryExpression[157,159] prefix operator="-"
            argument: Literal[158,159] value=1 raw="1"
      body[1]: ReturnStatement[162,185]
        argument: BinaryExpression[169,184] operator="-"
          left: CallExpression[169,175]
            callee: Identifier[169,173] name="read"
          right: Identifier[178,184] name="offset"
  body[2]: ExpressionStatement[188,247]
    expression: CallExpression[188,246]
      callee: MemberExpression[188,199]
        object: Identifier[188,195] name="console"
        property: Identifier[196,199] name="log"
      arguments[0]: CallExpression[200,222]
        callee: Identifier[200,206] name="status"
        arguments: ObjectExpression[207,221]
          properties: Property[209,219] kind="init"
            key: Identifier[209,215] name="status"
            value: UnaryExpression[217,219] prefix operator="-"
              argument: Literal[218,219] value=1 raw="1"
      arguments[1]: CallExpression[224,245]
        callee: Identifier[224,230] name="status"
        arguments: ObjectExpression[231,244]
          properties: Property[233,242] kind="init"
            key: Identifier[233,239] name="status"
            value: Literal[241,242] value=0 raw="0"
  body[3]: ExpressionStatement[248,276]
    expression: CallExpression[248,275]
      callee: MemberExpression[248,259]
        object: Identifier[248,255] name="console"
        property: Identifier[256,259] name="log"
      arguments: CallExpression[260,274]
        callee: Identifier[260,265] name="shift"
        arguments: ArrowFunctionExpression[266,273] expression
          body: Literal[272,273] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function status(state) {
  var uninitialized = -1;
  if (state.status === uninitialized) return "unset";
  return "set";
}
function shift(read) {
  var offset = -1;
  return read() - offset;
}
console.log(status({ status: -1 }), status({ status: 0 }));
console.log(shift(() => 2));
```

## prints {"mode":"minify"}: code

```
function status(state){var uninitialized=-1;if(state.status===uninitialized)return"unset";return"set"}function shift(read){var offset=-1;return read()-offset}console.log(status({status:-1}),status({status:0}));console.log(shift(()=>2));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function status(state){return state.status===-1?"unset":"set"}function shift(read){return read()- -1}console.log(status({status:-1}),status({status:0})),console.log(shift(()=>2));
```

## prints {"mode":"copy"}: code

```
function status(state) {
	var uninitialized = -1;
	if (state.status === uninitialized) return "unset";
	return "set";
}
function shift(read) {
	var offset = -1;
	return read() - offset;
}
console.log(status({ status: -1 }), status({ status: 0 }));
console.log(shift(() => 2));

```
