## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,19] )[19,20] {[21,22] return[24,30] name[31,36] ;[36,37] }[38,39] function[40,48] name[49,55] ([55,56] )[56,57] {[58,59] const[61,66] name[67,70] =[71,72] {[73,74] name[77,80] :[80,81] function[82,90] ([91,92] )[92,93] {[94,95] return[99,105] num[106,107] ;[107,108] }[111,112] }[114,115] ;[115,116] return[118,124] ([125,126] )[126,127] =>[128,130] name[131,134] .[134,135] name[135,138] ([138,139] )[139,140] ;[140,141] }[142,143] name[144,151] .[151,152] name[152,155] ([155,156] name[156,162] ([162,163] )[163,164] ([164,165] )[165,166] )[166,167] ;[167,168] function[169,177] name[178,183] ([183,184] )[184,185] {[186,187] return[189,195] num[196,197] ;[197,198] }[199,200] export[201,207] default[208,215] name[216,220] ([220,221] name[221,226] ([226,227] )[227,228] )[228,229] ;[229,230] end=231
```

## parses: tree

```
Program[0,231] sourceType="module"
  body[0]: FunctionDeclaration[0,39]
    id: Identifier[9,13] name="make"
    params: Identifier[14,19] name="value"
    body: BlockStatement[21,39]
      body: ReturnStatement[24,37]
        argument: Identifier[31,36] name="value"
  body[1]: FunctionDeclaration[40,143]
    id: Identifier[49,55] name="create"
    body: BlockStatement[58,143]
      body[0]: VariableDeclaration[61,116] kind="const"
        declarations: VariableDeclarator[67,115]
          id: Identifier[67,70] name="api"
          init: ObjectExpression[73,115]
            properties: Property[77,112] kind="init"
              key: Identifier[77,80] name="run"
              value: FunctionExpression[82,112]
                body: BlockStatement[94,112]
                  body: ReturnStatement[99,108]
                    argument: Literal[106,107] value=1 raw="1"
      body[1]: ReturnStatement[118,141]
        argument: ArrowFunctionExpression[125,140] expression
          body: CallExpression[131,140]
            callee: MemberExpression[131,138]
              object: Identifier[131,134] name="api"
              property: Identifier[135,138] name="run"
  body[2]: ExpressionStatement[144,168]
    expression: CallExpression[144,167]
      callee: MemberExpression[144,155]
        object: Identifier[144,151] name="console"
        property: Identifier[152,155] name="log"
      arguments: CallExpression[156,166]
        callee: CallExpression[156,164]
          callee: Identifier[156,162] name="create"
  body[3]: FunctionDeclaration[169,200]
    id: Identifier[178,183] name="build"
    body: BlockStatement[186,200]
      body: ReturnStatement[189,198]
        argument: Literal[196,197] value=2 raw="2"
  body[4]: ExportDefaultDeclaration[201,230]
    declaration: CallExpression[216,229]
      callee: Identifier[216,220] name="make"
      arguments: CallExpression[221,228]
        callee: Identifier[221,226] name="build"
```

## prints {"mode":"beautify"}: code

```
function make(value) {
  return value;
}
function create() {
  const api = {
    run: function () {
      return 1;
    },
  };
  return () => api.run();
}
console.log(create()());
function build() {
  return 2;
}
export default make(build());
```

## prints {"mode":"minify"}: code

```
function make(value){return value}function create(){const api={run:function(){return 1}};return()=>api.run()}console.log(create()());function build(){return 2}export default make(build());
```

## prints {"mode":"minify","compress":{"arrows":false},"mangle":false,"module":true}: code

```
console.log((()=>1)());export default 2;
```

## prints {"mode":"copy"}: code

```
function make(value) {
	return value;
}
function create() {
	const api = {
		run: function () {
			return 1;
		}
	};
	return () => api.run();
}
console.log(create()());
function build() {
	return 2;
}
export default make(build());

```
