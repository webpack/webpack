## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] if[14,16] ([16,17] comment[17,20|19,20|17,19]// name[21,22] )[22,23] {[23,24] return[24,30] num[31,32] }[32,33] else[33,37] {[37,38] return[38,44] num[45,46] }[46,47] }[47,48] name[48,55] .[55,56] name[56,59] ([59,60] name[60,61] ([61,62] num[62,63] )[63,64] ,[64,65] name[65,66] ([66,67] num[67,68] )[68,69] )[69,70] end=70
```

## parses: tree

```
Program[0,70] sourceType="module"
  body[0]: FunctionDeclaration[0,48]
    id: Identifier[9,10] name="h"
    params: Identifier[11,12] name="c"
    body: BlockStatement[13,48]
      body: IfStatement[14,47]
        test: Identifier[21,22] name="c"
        consequent: BlockStatement[23,33]
          body: ReturnStatement[24,32]
            argument: Literal[31,32] value=1 raw="1"
        alternate: BlockStatement[37,47]
          body: ReturnStatement[38,46]
            argument: Literal[45,46] value=2 raw="2"
  body[1]: ExpressionStatement[48,70]
    expression: CallExpression[48,70]
      callee: MemberExpression[48,59]
        object: Identifier[48,55] name="console"
        property: Identifier[56,59] name="log"
      arguments[0]: CallExpression[60,64]
        callee: Identifier[60,61] name="h"
        arguments: Literal[62,63] value=0 raw="0"
      arguments[1]: CallExpression[65,69]
        callee: Identifier[65,66] name="h"
        arguments: Literal[67,68] value=1 raw="1"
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

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"}}: code

```
function h(e){//c
return e?1:2}console.log(h(0),h(1));
```

## prints {"mode":"copy"}: code

```
function h(c){if(//c
c){return 1}else{return 2}}console.log(h(0),h(1))
```
