## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] if[16,18] ([18,19] name[19,20] )[20,21] return[21,27] name[28,29] ([29,30] name[30,31] )[31,32] ;[32,33] else[33,37] return[38,44] name[45,46] ;[46,47] function[47,55] name[56,57] ([57,58] name[58,59] )[59,60] {[60,61] return[61,67] name[68,69] +/-[69,70] num[70,71] }[71,72] name[72,73] ([73,74] name[74,75] ,[75,76] name[76,77] )[77,78] }[78,79] function[79,87] name[88,89] ([89,90] name[90,91] ,[91,92] name[92,93] )[93,94] {[94,95] if[95,97] ([97,98] name[98,99] ==/!=/===/!==[99,102] num[102,103] )[103,104] return[104,110] name[111,112] ([112,113] name[113,114] ,[114,115] name[115,116] )[116,117] ;[117,118] else[118,122] return[123,129] !/~[129,130] num[130,131] ;[131,132] function[132,140] name[141,142] ([142,143] name[143,144] )[144,145] {[145,146] return[146,152] name[153,154] +/-[154,155] num[155,156] }[156,157] }[157,158] function[158,166] name[167,168] ([168,169] )[169,170] {[170,171] }[171,172] name[172,179] .[179,180] name[180,183] ([183,184] name[184,185] ([185,186] num[186,187] ,[187,188] num[188,189] )[189,190] ,[190,191] name[191,192] ([192,193] num[193,194] ,[194,195] num[195,196] )[196,197] ,[197,198] name[198,199] ([199,200] num[200,201] ,[201,202] ([202,203] )[203,204] =>[204,206] num[206,207] )[207,208] ,[208,209] name[209,210] ([210,211] num[211,212] )[212,213] )[213,214] ;[214,215] end=215
```

## parses: tree

```
Program[0,215] sourceType="module"
  body[0]: FunctionDeclaration[0,79]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[13,14] name="b"
    body: BlockStatement[15,79]
      body[0]: IfStatement[16,47]
        test: Identifier[19,20] name="a"
        consequent: ReturnStatement[21,33]
          argument: CallExpression[28,32]
            callee: Identifier[28,29] name="g"
            arguments: Identifier[30,31] name="b"
        alternate: ReturnStatement[38,47]
          argument: Identifier[45,46] name="a"
      body[1]: FunctionDeclaration[47,72]
        id: Identifier[56,57] name="g"
        params: Identifier[58,59] name="x"
        body: BlockStatement[60,72]
          body: ReturnStatement[61,71]
            argument: BinaryExpression[68,71] operator="+"
              left: Identifier[68,69] name="x"
              right: Literal[70,71] value=1 raw="1"
      body[2]: ExpressionStatement[72,78]
        expression: CallExpression[72,78]
          callee: Identifier[72,73] name="h"
          arguments[0]: Identifier[74,75] name="g"
          arguments[1]: Identifier[76,77] name="g"
  body[1]: FunctionDeclaration[79,158]
    id: Identifier[88,89] name="k"
    params[0]: Identifier[90,91] name="a"
    params[1]: Identifier[92,93] name="b"
    body: BlockStatement[94,158]
      body[0]: IfStatement[95,132]
        test: BinaryExpression[98,103] operator="==="
          left: Identifier[98,99] name="a"
          right: Literal[102,103] value=1 raw="1"
        consequent: ReturnStatement[104,118]
          argument: CallExpression[111,117]
            callee: Identifier[111,112] name="b"
            arguments[0]: Identifier[113,114] name="g"
            arguments[1]: Identifier[115,116] name="g"
        alternate: ReturnStatement[123,132]
          argument: UnaryExpression[129,131] prefix operator="!"
            argument: Literal[130,131] value=1 raw="1"
      body[1]: FunctionDeclaration[132,157]
        id: Identifier[141,142] name="g"
        params: Identifier[143,144] name="x"
        body: BlockStatement[145,157]
          body: ReturnStatement[146,156]
            argument: BinaryExpression[153,156] operator="+"
              left: Identifier[153,154] name="x"
              right: Literal[155,156] value=1 raw="1"
  body[2]: FunctionDeclaration[158,172]
    id: Identifier[167,168] name="h"
    body: BlockStatement[170,172]
  body[3]: ExpressionStatement[172,215]
    expression: CallExpression[172,214]
      callee: MemberExpression[172,183]
        object: Identifier[172,179] name="console"
        property: Identifier[180,183] name="log"
      arguments[0]: CallExpression[184,190]
        callee: Identifier[184,185] name="f"
        arguments[0]: Literal[186,187] value=1 raw="1"
        arguments[1]: Literal[188,189] value=2 raw="2"
      arguments[1]: CallExpression[191,197]
        callee: Identifier[191,192] name="f"
        arguments[0]: Literal[193,194] value=0 raw="0"
        arguments[1]: Literal[195,196] value=2 raw="2"
      arguments[2]: CallExpression[198,208]
        callee: Identifier[198,199] name="k"
        arguments[0]: Literal[200,201] value=1 raw="1"
        arguments[1]: ArrowFunctionExpression[202,207] expression
          body: Literal[206,207] value=3 raw="3"
      arguments[3]: CallExpression[209,213]
        callee: Identifier[209,210] name="k"
        arguments: Literal[211,212] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function f(a, b) {
  if (a) return g(b); else return a;
  function g(x) {
    return x + 1;
  }
  h(g, g);
}
function k(a, b) {
  if (a === 1) return b(g, g); else return !1;
  function g(x) {
    return x + 1;
  }
}
function h() {}
console.log(f(1, 2), f(0, 2), k(1, () => 3), k(2));
```

## prints {"mode":"minify"}: code

```
function f(a,b){if(a)return g(b);else return a;function g(x){return x+1}h(g,g)}function k(a,b){if(a===1)return b(g,g);else return!1;function g(x){return x+1}}function h(){}console.log(f(1,2),f(0,2),k(1,()=>3),k(2));
```

## prints {"mode":"copy"}: code

```
function f(a,b){if(a)return g(b);else return a;function g(x){return x+1}h(g,g)}function k(a,b){if(a===1)return b(g,g);else return!1;function g(x){return x+1}}function h(){}console.log(f(1,2),f(0,2),k(1,()=>3),k(2));
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false}: code

```
function f(a,b){return a&&g(b);function g(x){return x+1}}function k(a,b){return a===1&&b(g,g);function g(x){return x+1}}function h(){}console.log(f(1,2),f(0,2),k(1,()=>3),k(2));
```
