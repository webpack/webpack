## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] name[17,18] )[18,19] {[19,20] var[20,23] name[24,25] =[25,26] name[26,35] .[35,36] name[36,42] </>/<=/>=[42,43] num[43,44] &&[44,46] name[46,55] [[55,56] num[56,57] ][57,58] ==/!=/===/!==[58,61] void[61,65] num[66,67] ?[67,68] name[68,77] [[77,78] num[78,79] ][79,80] :[80,81] name[81,86] name[87,88] ;[88,89] return[89,95] name[96,97] }[97,98] function[98,106] name[107,108] ([108,109] name[109,110] )[110,111] {[111,112] return[112,118] num[119,120] }[120,121] end=121
```

## parses: tree

```
Program[0,121] sourceType="module"
  body[0]: FunctionDeclaration[0,98] async
    id: Identifier[15,16] name="h"
    params: Identifier[17,18] name="a"
    body: BlockStatement[19,98]
      body[0]: VariableDeclaration[20,89] kind="var"
        declarations: VariableDeclarator[24,88]
          id: Identifier[24,25] name="b"
          init: ConditionalExpression[26,88]
            test: LogicalExpression[26,67] operator="&&"
              left: BinaryExpression[26,44] operator=">"
                left: MemberExpression[26,42]
                  object: Identifier[26,35] name="arguments"
                  property: Identifier[36,42] name="length"
                right: Literal[43,44] value=1 raw="1"
              right: BinaryExpression[46,67] operator="!=="
                left: MemberExpression[46,58] computed
                  object: Identifier[46,55] name="arguments"
                  property: Literal[56,57] value=1 raw="1"
                right: UnaryExpression[61,67] prefix operator="void"
                  argument: Literal[66,67] value=0 raw="0"
            consequent: MemberExpression[68,80] computed
              object: Identifier[68,77] name="arguments"
              property: Literal[78,79] value=1 raw="1"
            alternate: AwaitExpression[81,88]
              argument: Identifier[87,88] name="a"
      body[1]: ReturnStatement[89,97]
        argument: Identifier[96,97] name="b"
  body[1]: FunctionDeclaration[98,121]
    id: Identifier[107,108] name="f"
    params: Identifier[109,110] name="a"
    body: BlockStatement[111,121]
      body: ReturnStatement[112,120]
        argument: Literal[119,120] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
async function h(a) {
  var b =
    arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : await a;
  return b;
}
function f(a) {
  return 0;
}
```

## prints {"mode":"minify"}: code

```
async function h(a){var b=arguments.length>1&&arguments[1]!==void 0?arguments[1]:await a;return b}function f(a){return 0}
```

## prints {"mode":"copy"}: code

```
async function h(a){var b=arguments.length>1&&arguments[1]!==void 0?arguments[1]:await a;return b}function f(a){return 0}
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
async function h(a){return arguments.length>1&&arguments[1]!==void 0?arguments[1]:await a}function f(a){return 0}
```
