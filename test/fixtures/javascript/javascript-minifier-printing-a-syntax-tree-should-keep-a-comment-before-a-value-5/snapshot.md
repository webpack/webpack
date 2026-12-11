## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] if[14,16] ([16,17] comment[17,27|19,27|17,19]// name[28,29] )[29,30] {[30,31] return[31,37] num[38,39] }[39,40] else[40,44] {[44,45] return[45,51] num[52,53] }[53,54] }[54,55] name[55,62] .[62,63] name[63,66] ([66,67] name[67,68] ([68,69] num[69,70] )[70,71] ,[71,72] name[72,73] ([73,74] num[74,75] )[75,76] )[76,77] end=77
```

## parses: tree

```
Program[0,77] sourceType="module"
  body[0]: FunctionDeclaration[0,55]
    id: Identifier[9,10] name="h"
    params: Identifier[11,12] name="c"
    body: BlockStatement[13,55]
      body: IfStatement[14,54]
        test: Identifier[28,29] name="c"
        consequent: BlockStatement[30,40]
          body: ReturnStatement[31,39]
            argument: Literal[38,39] value=1 raw="1"
        alternate: BlockStatement[44,54]
          body: ReturnStatement[45,53]
            argument: Literal[52,53] value=2 raw="2"
  body[1]: ExpressionStatement[55,77]
    expression: CallExpression[55,77]
      callee: MemberExpression[55,66]
        object: Identifier[55,62] name="console"
        property: Identifier[63,66] name="log"
      arguments[0]: CallExpression[67,71]
        callee: Identifier[67,68] name="h"
        arguments: Literal[69,70] value=0 raw="0"
      arguments[1]: CallExpression[72,76]
        callee: Identifier[72,73] name="h"
        arguments: Literal[74,75] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function h(c) {
  if (c) {
    return 1;
  } else {
    return 2;
  }
}
console.log(h(0), h(1));
```

## prints {"mode":"minify"}: code

```
function h(c){if(c){return 1}else{return 2}}console.log(h(0),h(1));
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function h(e){//@license
return e?1:2}console.log(h(0),h(1));
```

## prints {"mode":"copy"}: code

```
function h(c){if(//@license
c){return 1}else{return 2}}console.log(h(0),h(1))
```
