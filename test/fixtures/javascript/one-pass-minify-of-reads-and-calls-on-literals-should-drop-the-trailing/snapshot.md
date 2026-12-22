## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] name[23,24] }[24,25] var[25,28] name[29,30] =[30,31] ([31,32] name[32,33] ,[33,34] name[34,35] )[35,36] =>[36,38] name[38,39] ,[39,40] name[40,41] =[41,42] {[42,43] name[43,46] name[47,48] ([48,49] name[49,50] )[50,51] {[51,52] }[52,53] ,[53,54] name[54,55] ([55,56] name[56,57] )[57,58] {[58,59] }[59,60] }[60,61] ;[61,62] function[62,70] name[71,72] ([72,73] name[73,74] )[74,75] {[75,76] return[76,82] name[83,92] }[92,93] function[93,101] name[102,103] ([103,104] name[104,105] )[105,106] {[106,107] name[107,111] ([111,112] string[112,115|113,114]="a" )[115,116] }[116,117] name[117,124] .[124,125] name[125,128] ([128,129] name[129,130] .[130,131] name[131,137] ,[137,138] name[138,139] .[139,140] name[140,146] ,[146,147] name[147,148] .[148,149] name[149,150] .[150,151] name[151,157] ,[157,158] name[158,159] .[159,160] name[160,166] ,[166,167] name[167,168] .[168,169] name[169,175] )[175,176] end=176
```

## parses: tree

```
Program[0,176] sourceType="module"
  body[0]: FunctionDeclaration[0,25]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[13,14] name="b"
    body: BlockStatement[15,25]
      body: ReturnStatement[16,24]
        argument: Identifier[23,24] name="a"
  body[1]: VariableDeclaration[25,62] kind="var"
    declarations[0]: VariableDeclarator[29,39]
      id: Identifier[29,30] name="g"
      init: ArrowFunctionExpression[31,39] expression
        params[0]: Identifier[32,33] name="a"
        params[1]: Identifier[34,35] name="b"
        body: Identifier[38,39] name="a"
    declarations[1]: VariableDeclarator[40,61]
      id: Identifier[40,41] name="o"
      init: ObjectExpression[42,61]
        properties[0]: Property[43,53] kind="set"
          key: Identifier[47,48] name="x"
          value: FunctionExpression[48,53]
            params: Identifier[49,50] name="v"
            body: BlockStatement[51,53]
        properties[1]: Property[54,60] method kind="init"
          key: Identifier[54,55] name="m"
          value: FunctionExpression[55,60]
            params: Identifier[56,57] name="a"
            body: BlockStatement[58,60]
  body[2]: FunctionDeclaration[62,93]
    id: Identifier[71,72] name="h"
    params: Identifier[73,74] name="a"
    body: BlockStatement[75,93]
      body: ReturnStatement[76,92]
        argument: Identifier[83,92] name="arguments"
  body[3]: FunctionDeclaration[93,117]
    id: Identifier[102,103] name="k"
    params: Identifier[104,105] name="a"
    body: BlockStatement[106,117]
      body: ExpressionStatement[107,116]
        expression: CallExpression[107,116]
          callee: Identifier[107,111] name="eval"
          arguments: Literal[112,115] value="a" raw="\"a\""
  body[4]: ExpressionStatement[117,176]
    expression: CallExpression[117,176]
      callee: MemberExpression[117,128]
        object: Identifier[117,124] name="console"
        property: Identifier[125,128] name="log"
      arguments[0]: MemberExpression[129,137]
        object: Identifier[129,130] name="f"
        property: Identifier[131,137] name="length"
      arguments[1]: MemberExpression[138,146]
        object: Identifier[138,139] name="g"
        property: Identifier[140,146] name="length"
      arguments[2]: MemberExpression[147,157]
        object: MemberExpression[147,150]
          object: Identifier[147,148] name="o"
          property: Identifier[149,150] name="m"
        property: Identifier[151,157] name="length"
      arguments[3]: MemberExpression[158,166]
        object: Identifier[158,159] name="h"
        property: Identifier[160,166] name="length"
      arguments[4]: MemberExpression[167,175]
        object: Identifier[167,168] name="k"
        property: Identifier[169,175] name="length"
```

## prints {"mode":"beautify"}: code

```
function f(a, b) {
  return a;
}
var g = (a, b) => a, o = { set x(v) {}, m(a) {} };
function h(a) {
  return arguments;
}
function k(a) {
  eval("a");
}
console.log(f.length, g.length, o.m.length, h.length, k.length);
```

## prints {"mode":"minify"}: code

```
function f(a,b){return a}var g=(a,b)=>a,o={set x(v){},m(a){}};function h(a){return arguments}function k(a){eval("a")}console.log(f.length,g.length,o.m.length,h.length,k.length);
```

## prints {"mode":"copy"}: code

```
function f(a,b){return a}var g=(a,b)=>a,o={set x(v){},m(a){}};function h(a){return arguments}function k(a){eval("a")}console.log(f.length,g.length,o.m.length,h.length,k.length)
```

## prints {"mode":"minify","compress":{"keep_fargs":false},"mangle":false}: code

```
function f(a){return a}var g=a=>a,o={set x(v){},m(){}};function h(a){return arguments}function k(a){eval("a")}console.log(f.length,g.length,o.m.length,1,1);
```
