## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] return[14,20] [[20,21] ...[21,24] name[24,25] ([25,26] name[26,27] )[27,28] ][28,29] }[29,30] function[30,38] *[38,39] name[39,40] ([40,41] name[41,42] )[42,43] {[43,44] var[44,47] name[48,49] =[49,50] name[50,59] .[59,60] name[60,66] </>/<=/>=[66,67] num[67,68] &&[68,70] name[70,79] [[79,80] num[80,81] ][81,82] ==/!=/===/!==[82,85] void[85,89] num[90,91] ?[91,92] name[92,101] [[101,102] num[102,103] ][103,104] :[104,105] name[105,106] ([106,107] )[107,108] ;[108,109] name[109,114] name[115,116] +/-[116,117] name[117,118] }[118,119] end=119
```

## parses: tree

```
Program[0,119] sourceType="module"
  body[0]: FunctionDeclaration[0,30]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,30]
      body: ReturnStatement[14,29]
        argument: ArrayExpression[20,29]
          elements: SpreadElement[21,28]
            argument: CallExpression[24,28]
              callee: Identifier[24,25] name="h"
              arguments: Identifier[26,27] name="a"
  body[1]: FunctionDeclaration[30,119] generator
    id: Identifier[39,40] name="h"
    params: Identifier[41,42] name="a"
    body: BlockStatement[43,119]
      body[0]: VariableDeclaration[44,109] kind="var"
        declarations: VariableDeclarator[48,108]
          id: Identifier[48,49] name="b"
          init: ConditionalExpression[50,108]
            test: LogicalExpression[50,91] operator="&&"
              left: BinaryExpression[50,68] operator=">"
                left: MemberExpression[50,66]
                  object: Identifier[50,59] name="arguments"
                  property: Identifier[60,66] name="length"
                right: Literal[67,68] value=1 raw="1"
              right: BinaryExpression[70,91] operator="!=="
                left: MemberExpression[70,82] computed
                  object: Identifier[70,79] name="arguments"
                  property: Literal[80,81] value=1 raw="1"
                right: UnaryExpression[85,91] prefix operator="void"
                  argument: Literal[90,91] value=0 raw="0"
            consequent: MemberExpression[92,104] computed
              object: Identifier[92,101] name="arguments"
              property: Literal[102,103] value=1 raw="1"
            alternate: CallExpression[105,108]
              callee: Identifier[105,106] name="g"
      body[1]: ExpressionStatement[109,118]
        expression: YieldExpression[109,118]
          argument: BinaryExpression[115,118] operator="+"
            left: Identifier[115,116] name="a"
            right: Identifier[117,118] name="b"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  return [...h(a)];
}
function* h(a) {
  var b = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : g();
  yield a + b;
}
```

## prints {"mode":"minify"}: code

```
function f(a){return[...h(a)]}function*h(a){var b=arguments.length>1&&arguments[1]!==void 0?arguments[1]:g();yield a+b}
```

## prints {"mode":"copy"}: code

```
function f(a){return[...h(a)]}function*h(a){var b=arguments.length>1&&arguments[1]!==void 0?arguments[1]:g();yield a+b}
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
function f(a){return[...h(a)]}function*h(a){yield a+(arguments.length>1&&arguments[1]!==void 0?arguments[1]:g())}
```
