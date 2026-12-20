## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[14,15] )[15,16] {[17,18] return[20,26] ([27,28] ([28,29] )[29,30] =>[31,33] typeof[34,40] ([41,42] name[42,43] +/-[44,45] name[46,47] )[47,48] )[48,49] ([49,50] )[50,51] .[51,52] name[52,58] ;[58,59] }[60,61] function[62,70] name[71,72] ([72,73] name[73,74] )[74,75] {[76,77] return[79,85] ([86,87] ([87,88] )[88,89] =>[90,92] new[93,96] ([97,98] name[98,99] .[99,100] name[100,101] ([101,102] )[102,103] )[103,104] ([104,105] )[105,106] )[106,107] ([107,108] )[108,109] .[109,110] name[110,116] ;[116,117] }[118,119] name[120,127] .[127,128] name[128,131] ([131,132] name[132,133] ([133,134] num[134,135] ,[135,136] num[137,138] )[138,139] )[139,140] ;[140,141] name[142,149] .[149,150] name[150,153] ([153,154] name[154,155] ([155,156] {[156,157] name[158,159] :[159,160] ([161,162] )[162,163] =>[164,166] name[167,172] }[173,174] )[174,175] )[175,176] ;[176,177] end=178
```

## parses: tree

```
Program[0,178] sourceType="module"
  body[0]: FunctionDeclaration[0,61]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[14,15] name="b"
    body: BlockStatement[17,61]
      body: ReturnStatement[20,59]
        argument: MemberExpression[27,58]
          object: CallExpression[27,51]
            callee: ArrowFunctionExpression[28,48] expression
              body: UnaryExpression[34,48] prefix operator="typeof"
                argument: BinaryExpression[42,47] operator="+"
                  left: Identifier[42,43] name="a"
                  right: Identifier[46,47] name="b"
          property: Identifier[52,58] name="length"
  body[1]: FunctionDeclaration[62,119]
    id: Identifier[71,72] name="h"
    params: Identifier[73,74] name="a"
    body: BlockStatement[76,119]
      body: ReturnStatement[79,117]
        argument: MemberExpression[86,116]
          object: CallExpression[86,109]
            callee: ArrowFunctionExpression[87,106] expression
              body: NewExpression[93,106]
                callee: CallExpression[98,103]
                  callee: MemberExpression[98,101]
                    object: Identifier[98,99] name="a"
                    property: Identifier[100,101] name="b"
          property: Identifier[110,116] name="length"
  body[2]: ExpressionStatement[120,141]
    expression: CallExpression[120,140]
      callee: MemberExpression[120,131]
        object: Identifier[120,127] name="console"
        property: Identifier[128,131] name="log"
      arguments: CallExpression[132,139]
        callee: Identifier[132,133] name="f"
        arguments[0]: Literal[134,135] value=1 raw="1"
        arguments[1]: Literal[137,138] value=2 raw="2"
  body[3]: ExpressionStatement[142,177]
    expression: CallExpression[142,176]
      callee: MemberExpression[142,153]
        object: Identifier[142,149] name="console"
        property: Identifier[150,153] name="log"
      arguments: CallExpression[154,175]
        callee: Identifier[154,155] name="h"
        arguments: ObjectExpression[156,174]
          properties: Property[158,172] kind="init"
            key: Identifier[158,159] name="b"
            value: ArrowFunctionExpression[161,172] expression
              body: Identifier[167,172] name="Array"
```

## prints {"mode":"beautify"}: code

```
function f(a, b) {
  return (() => typeof (a + b))().length;
}
function h(a) {
  return (() => new (a.b())())().length;
}
console.log(f(1, 2));
console.log(h({ b: () => Array }));
```

## prints {"mode":"minify"}: code

```
function f(a,b){return(()=>typeof(a+b))().length}function h(a){return(()=>new(a.b()))().length}console.log(f(1,2));console.log(h({b:()=>Array}));
```

## prints {"mode":"minify","compress":{}}: code

```
function f(n,o){return(typeof(n+o)).length}function h(n){return(new(n.b())).length}console.log(f(1,2)),console.log(h({b:()=>Array}));
```

## prints {"mode":"copy"}: code

```
function f(a, b) {
	return (() => typeof (a + b))().length;
}
function h(a) {
	return (() => new (a.b())())().length;
}
console.log(f(1, 2));
console.log(h({ b: () => Array }));

```
