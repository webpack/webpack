## tokenizes: tokens

```
var[0,3] name[4,10] =[11,12] ([13,14] function[14,22] ([23,24] ...[24,27] name[27,31] )[31,32] {[33,34] return[36,42] {[43,44] name[45,59] :[59,60] name[61,65] }[66,67] ;[67,68] }[69,70] )[70,71] ([71,72] num[72,73] ,[73,74] string[75,78|76,77]="x" ,[78,79] false[80,85] ,[85,86] null[87,91] )[91,92] ;[92,93] name[94,101] .[101,102] name[102,105] ([105,106] name[106,110] .[110,111] name[111,120] ([120,121] name[121,127] )[127,128] )[128,129] ;[129,130] var[132,135] name[136,141] =[142,143] ([144,145] function[145,153] ([154,155] ...[155,158] name[158,165] )[165,166] {[167,168] return[170,176] {[177,178] name[179,186] :[186,187] name[188,195] }[196,197] ;[197,198] }[199,200] )[200,201] ([201,202] num[202,203] ,[203,204] string[205,208|206,207]="y" ,[208,209] true[210,214] )[214,215] ;[215,216] name[217,224] .[224,225] name[225,228] ([228,229] name[229,233] .[233,234] name[234,243] ([243,244] name[244,249] )[249,250] )[250,251] ;[251,252] end=253
```

## parses: tree

```
Program[0,253] sourceType="module"
  body[0]: VariableDeclaration[0,93] kind="var"
    declarations: VariableDeclarator[4,92]
      id: Identifier[4,10] name="values"
      init: CallExpression[13,92]
        callee: FunctionExpression[14,70]
          params: RestElement[24,31]
            argument: Identifier[27,31] name="rest"
          body: BlockStatement[33,70]
            body: ReturnStatement[36,68]
              argument: ObjectExpression[43,67]
                properties: Property[45,65] kind="init"
                  key: Identifier[45,59] name="memoizeOptions"
                  value: Identifier[61,65] name="rest"
        arguments[0]: Literal[72,73] value=1 raw="1"
        arguments[1]: Literal[75,78] value="x" raw="\"x\""
        arguments[2]: Literal[80,85] value=false raw="false"
        arguments[3]: Literal[87,91] raw="null"
  body[1]: ExpressionStatement[94,130]
    expression: CallExpression[94,129]
      callee: MemberExpression[94,105]
        object: Identifier[94,101] name="console"
        property: Identifier[102,105] name="log"
      arguments: CallExpression[106,128]
        callee: MemberExpression[106,120]
          object: Identifier[106,110] name="JSON"
          property: Identifier[111,120] name="stringify"
        arguments: Identifier[121,127] name="values"
  body[2]: VariableDeclaration[132,216] kind="var"
    declarations: VariableDeclarator[136,215]
      id: Identifier[136,141] name="named"
      init: CallExpression[144,215]
        callee: FunctionExpression[145,200]
          params: RestElement[155,165]
            argument: Identifier[158,165] name="options"
          body: BlockStatement[167,200]
            body: ReturnStatement[170,198]
              argument: ObjectExpression[177,197]
                properties: Property[179,195] kind="init"
                  key: Identifier[179,186] name="options"
                  value: Identifier[188,195] name="options"
        arguments[0]: Literal[202,203] value=2 raw="2"
        arguments[1]: Literal[205,208] value="y" raw="\"y\""
        arguments[2]: Literal[210,214] value=true raw="true"
  body[3]: ExpressionStatement[217,252]
    expression: CallExpression[217,251]
      callee: MemberExpression[217,228]
        object: Identifier[217,224] name="console"
        property: Identifier[225,228] name="log"
      arguments: CallExpression[229,250]
        callee: MemberExpression[229,243]
          object: Identifier[229,233] name="JSON"
          property: Identifier[234,243] name="stringify"
        arguments: Identifier[244,249] name="named"
```

## prints {"mode":"beautify"}: code

```
var values =
  function (...rest) {
    return { memoizeOptions: rest };
  }(1, "x", false, null);
console.log(JSON.stringify(values));

var named =
  function (...options) {
    return { options: options };
  }(2, "y", true);
console.log(JSON.stringify(named));
```

## prints {"mode":"minify"}: code

```
var values=function(...rest){return{memoizeOptions:rest}}(1,"x",false,null);console.log(JSON.stringify(values));var named=function(...options){return{options:options}}(2,"y",true);console.log(JSON.stringify(named));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":true}: code

```
var values={memoizeOptions:[1,`x`,!1,null]};console.log(JSON.stringify(values));var named={options:[2,`y`,!0]};console.log(JSON.stringify(named));
```

## prints {"mode":"minify","ecma":2020,"compress":{"passes":2},"mangle":true}: code

```
var values={memoizeOptions:[1,`x`,!1,null]};console.log(JSON.stringify(values));var named={options:[2,`y`,!0]};console.log(JSON.stringify(named));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var values={memoizeOptions:[1,`x`,!1,null]};console.log(JSON.stringify(values));var named={options:[2,`y`,!0]};console.log(JSON.stringify(named));
```

## prints {"mode":"copy"}: code

```
var values = (function (...rest) {
	return { memoizeOptions: rest };
})(1, "x", false, null);
console.log(JSON.stringify(values));

var named = (function (...options) {
	return { options: options };
})(2, "y", true);
console.log(JSON.stringify(named));

```
