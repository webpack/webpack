## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,18] )[18,19] {[20,21] var[23,26] name[27,31] =[32,33] ([34,35] )[35,36] =>[37,39] name[40,43] .[43,44] name[44,49] ;[49,50] function[52,60] name[61,65] ([65,66] name[66,73] =[74,75] {[76,77] }[77,78] )[78,79] {[80,81] return[84,90] {[91,92] ...[93,96] name[96,103] ,[103,104] name[105,110] :[110,111] name[112,116] ([116,117] )[117,118] }[119,120] ;[120,121] }[123,124] return[126,132] function[133,141] name[142,145] ([145,146] name[146,153] )[153,154] {[155,156] const[159,164] name[165,169] =[170,171] name[172,175] .[175,176] name[176,181] ;[181,182] return[185,191] {[192,193] ...[194,197] name[197,201] ([201,202] name[202,209] )[209,210] ,[210,211] name[212,217] :[217,218] name[219,223] }[224,225] ;[225,226] }[228,229] ;[229,230] }[231,232] const[233,238] name[239,242] =[243,244] name[245,250] ([250,251] {[251,252] name[253,258] :[258,259] num[260,261] ,[261,262] name[263,268] :[268,269] num[270,271] }[272,273] )[273,274] ;[274,275] name[276,283] .[283,284] name[284,287] ([287,288] name[288,292] .[292,293] name[293,302] ([302,303] name[303,306] ([306,307] {[307,308] name[309,313] :[313,314] true[315,319] }[320,321] )[321,322] )[322,323] ,[323,324] name[325,328] ([328,329] )[329,330] .[330,331] name[331,336] )[336,337] ;[337,338] end=339
```

## parses: tree

```
Program[0,339] sourceType="module"
  body[0]: FunctionDeclaration[0,232]
    id: Identifier[9,14] name="setup"
    params: Identifier[15,18] name="box"
    body: BlockStatement[20,232]
      body[0]: VariableDeclaration[23,50] kind="var"
        declarations: VariableDeclarator[27,49]
          id: Identifier[27,31] name="read"
          init: ArrowFunctionExpression[34,49] expression
            body: MemberExpression[40,49]
              object: Identifier[40,43] name="box"
              property: Identifier[44,49] name="value"
      body[1]: FunctionDeclaration[52,124]
        id: Identifier[61,65] name="make"
        params: AssignmentPattern[66,78]
          left: Identifier[66,73] name="options"
          right: ObjectExpression[76,78]
        body: BlockStatement[80,124]
          body: ReturnStatement[84,121]
            argument: ObjectExpression[91,120]
              properties[0]: SpreadElement[93,103]
                argument: Identifier[96,103] name="options"
              properties[1]: Property[105,118] kind="init"
                key: Identifier[105,110] name="value"
                value: CallExpression[112,118]
                  callee: Identifier[112,116] name="read"
      body[2]: ReturnStatement[126,230]
        argument: FunctionExpression[133,229]
          id: Identifier[142,145] name="use"
          params: Identifier[146,153] name="options"
          body: BlockStatement[155,229]
            body[0]: VariableDeclaration[159,182] kind="const"
              declarations: VariableDeclarator[165,181]
                id: Identifier[165,169] name="read"
                init: MemberExpression[172,181]
                  object: Identifier[172,175] name="box"
                  property: Identifier[176,181] name="other"
            body[1]: ReturnStatement[185,226]
              argument: ObjectExpression[192,225]
                properties[0]: SpreadElement[194,210]
                  argument: CallExpression[197,210]
                    callee: Identifier[197,201] name="make"
                    arguments: Identifier[202,209] name="options"
                properties[1]: Property[212,223] kind="init"
                  key: Identifier[212,217] name="other"
                  value: Identifier[219,223] name="read"
  body[1]: VariableDeclaration[233,275] kind="const"
    declarations: VariableDeclarator[239,274]
      id: Identifier[239,242] name="use"
      init: CallExpression[245,274]
        callee: Identifier[245,250] name="setup"
        arguments: ObjectExpression[251,273]
          properties[0]: Property[253,261] kind="init"
            key: Identifier[253,258] name="value"
            value: Literal[260,261] value=3 raw="3"
          properties[1]: Property[263,271] kind="init"
            key: Identifier[263,268] name="other"
            value: Literal[270,271] value=4 raw="4"
  body[2]: ExpressionStatement[276,338]
    expression: CallExpression[276,337]
      callee: MemberExpression[276,287]
        object: Identifier[276,283] name="console"
        property: Identifier[284,287] name="log"
      arguments[0]: CallExpression[288,323]
        callee: MemberExpression[288,302]
          object: Identifier[288,292] name="JSON"
          property: Identifier[293,302] name="stringify"
        arguments: CallExpression[303,322]
          callee: Identifier[303,306] name="use"
          arguments: ObjectExpression[307,321]
            properties: Property[309,319] kind="init"
              key: Identifier[309,313] name="flag"
              value: Literal[315,319] value=true raw="true"
      arguments[1]: MemberExpression[325,336]
        object: CallExpression[325,330]
          callee: Identifier[325,328] name="use"
        property: Identifier[331,336] name="value"
```

## prints {"mode":"beautify"}: code

```
function setup(box) {
  var read = () => box.value;
  function make(options = {}) {
    return { ...options, value: read() };
  }
  return function use(options) {
    const read = box.other;
    return { ...make(options), other: read };
  };
}
const use = setup({ value: 3, other: 4 });
console.log(JSON.stringify(use({ flag: true })), use().value);
```

## prints {"mode":"minify"}: code

```
function setup(box){var read=()=>box.value;function make(options={}){return{...options,value:read()}}return function use(options){const read=box.other;return{...make(options),other:read}}}const use=setup({value:3,other:4});console.log(JSON.stringify(use({flag:true})),use().value);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function setup(e){var o=()=>e.value;return function(t){let n=e.other;return{...function(e={}){return{...e,value:o()}}(t),other:n}}}const use=setup({value:3,other:4});console.log(JSON.stringify(use({flag:!0})),use().value);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function setup(box){var read=()=>box.value;function make(options={}){return{...options,value:read()}}return function(options){let read=box.other;return{...make(options),other:read}}}const use=setup({value:3,other:4});console.log(JSON.stringify(use({flag:!0})),use().value);
```

## prints {"mode":"minify","compress":{},"mangle":{"reserved":["read"]}}: code

```
function setup(e){var read=()=>e.value;function o(e={}){return{...e,value:read()}}return function(t){let read=e.other;return{...o(t),other:read}}}const use=setup({value:3,other:4});console.log(JSON.stringify(use({flag:!0})),use().value);
```

## prints {"mode":"copy"}: code

```
function setup(box) {
	var read = () => box.value;
	function make(options = {}) {
		return { ...options, value: read() };
	}
	return function use(options) {
		const read = box.other;
		return { ...make(options), other: read };
	};
}
const use = setup({ value: 3, other: 4 });
console.log(JSON.stringify(use({ flag: true })), use().value);

```
