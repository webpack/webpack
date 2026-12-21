## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[14,15] return[16,22] name[23,24] +/-[25,26] num[27,28] }[29,30] name[31,32] ([32,33] name[33,34] )[34,35] ;[35,36] name[37,41] ([41,42] )[42,43] ;[43,44] function[45,53] name[54,55] ([55,56] )[56,57] {[58,59] name[60,61] }[62,63] end=63
```

## parses: tree

```
Program[0,63] sourceType="module"
  body[0]: FunctionDeclaration[0,30]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[14,30]
      body: ReturnStatement[16,28]
        argument: BinaryExpression[23,28] operator="+"
          left: Identifier[23,24] name="a"
          right: Literal[27,28] value=1 raw="1"
  body[1]: ExpressionStatement[31,36]
    expression: CallExpression[31,35]
      callee: Identifier[31,32] name="g"
      arguments: Identifier[33,34] name="f"
  body[2]: ExpressionStatement[37,44]
    expression: CallExpression[37,43]
      callee: Identifier[37,41] name="stop"
  body[3]: FunctionDeclaration[45,63]
    id: Identifier[54,55] name="h"
    body: BlockStatement[58,63]
      body: ExpressionStatement[60,61]
        expression: Identifier[60,61] name="b"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  return a + 1;
}
g(f);
stop();
function h() {
  b;
}
```

## prints {"mode":"minify"}: code

```
function f(a){return a+1}g(f);stop();function h(){b}
```

## prints {"mode":"copy"}: code

```
function f(a) { return a + 1 } g(f); stop(); function h() { b }
```

## prints {"mode":"minify","visit":{"types":["Identifier","FunctionDeclaration"],"fields":["source"],"exit":false,"at":[{"type":"FunctionDeclaration","do":"skipChildren"},{"type":"Identifier","name":"stop","do":"stop"}]}}: code

```
function f(a){return a+1}g(f);stop();function h(){b}
```

## prints {"mode":"minify","visit":{"types":["Identifier","FunctionDeclaration"],"fields":["source"],"exit":false,"at":[{"type":"FunctionDeclaration","do":"skipChildren"},{"type":"Identifier","name":"stop","do":"stop"}]}}: visits

```
FunctionDeclaration[0,30] source="function f(a) { return a + 1 }" !skipChildren
Identifier[31,32] source="g"
Identifier[33,34] source="f"
Identifier[37,41] source="stop" !stop
```
