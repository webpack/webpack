## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] function[14,22] name[23,28] ([28,29] name[29,34] )[34,35] {[36,37] const[39,44] name[45,51] =[52,53] ([54,55] name[55,59] )[59,60] =>[61,63] name[64,68] ?[69,70] name[71,76] :[77,78] num[79,80] ;[80,81] return[83,89] [[90,91] name[91,97] ([97,98] name[98,103] )[103,104] ,[104,105] name[106,112] ([112,113] !/~[113,114] name[114,119] )[119,120] ,[120,121] name[122,128] ][128,129] ;[129,130] }[131,132] name[133,143] .[143,144] name[144,149] =[150,151] name[152,157] ;[157,158] name[159,166] .[166,167] name[167,170] ([170,171] name[171,176] ([176,177] num[177,179] )[179,180] [[180,181] num[181,182] ][182,183] ,[183,184] name[185,190] ([190,191] num[191,192] )[192,193] [[193,194] num[194,195] ][195,196] )[196,197] ;[197,198] end=199
```

## parses: tree

```
Program[0,199] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: FunctionDeclaration[14,132]
    id: Identifier[23,28] name="setup"
    params: Identifier[29,34] name="value"
    body: BlockStatement[36,132]
      body[0]: VariableDeclaration[39,81] kind="const"
        declarations: VariableDeclarator[45,80]
          id: Identifier[45,51] name="choose"
          init: ArrowFunctionExpression[54,80] expression
            params: Identifier[55,59] name="flag"
            body: ConditionalExpression[64,80]
              test: Identifier[64,68] name="flag"
              consequent: Identifier[71,76] name="value"
              alternate: Literal[79,80] value=0 raw="0"
      body[1]: ReturnStatement[83,130]
        argument: ArrayExpression[90,129]
          elements[0]: CallExpression[91,104]
            callee: Identifier[91,97] name="choose"
            arguments: Identifier[98,103] name="value"
          elements[1]: CallExpression[106,120]
            callee: Identifier[106,112] name="choose"
            arguments: UnaryExpression[113,119] prefix operator="!"
              argument: Identifier[114,119] name="value"
          elements[2]: Identifier[122,128] name="choose"
  body[2]: ExpressionStatement[133,158]
    expression: AssignmentExpression[133,157] operator="="
      left: MemberExpression[133,149]
        object: Identifier[133,143] name="globalThis"
        property: Identifier[144,149] name="setup"
      right: Identifier[152,157] name="setup"
  body[3]: ExpressionStatement[159,198]
    expression: CallExpression[159,197]
      callee: MemberExpression[159,170]
        object: Identifier[159,166] name="console"
        property: Identifier[167,170] name="log"
      arguments[0]: MemberExpression[171,183] computed
        object: CallExpression[171,180]
          callee: Identifier[171,176] name="setup"
          arguments: Literal[177,179] value=42 raw="42"
        property: Literal[181,182] value=0 raw="0"
      arguments[1]: MemberExpression[185,196] computed
        object: CallExpression[185,193]
          callee: Identifier[185,190] name="setup"
          arguments: Literal[191,192] value=0 raw="0"
        property: Literal[194,195] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
"use strict";
function setup(value) {
  const choose = (flag) => flag ? value : 0;
  return [choose(value), choose(!value), choose];
}
globalThis.setup = setup;
console.log(setup(42)[0], setup(0)[1]);
```

## prints {"mode":"minify"}: code

```
"use strict";function setup(value){const choose=flag=>flag?value:0;return[choose(value),choose(!value),choose]}globalThis.setup=setup;console.log(setup(42)[0],setup(0)[1]);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
"use strict";function setup(e){let o=o=>o?e:0;return[o(e),o(!e),o]}globalThis.setup=setup,console.log(setup(42)[0],setup(0)[1]);
```

## prints {"mode":"copy"}: code

```
"use strict";
function setup(value) {
	const choose = (flag) => flag ? value : 0;
	return [choose(value), choose(!value), choose];
}
globalThis.setup = setup;
console.log(setup(42)[0], setup(0)[1]);

```
