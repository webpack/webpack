## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[14,15] name[16,17] ;[17,18] }[19,20] name[21,22] ;[22,23] name[24,28] ;[28,29] name[30,31] ;[31,32] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body[0]: FunctionDeclaration[0,20]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[14,20]
      body: ExpressionStatement[16,18]
        expression: Identifier[16,17] name="b"
  body[1]: ExpressionStatement[21,23]
    expression: Identifier[21,22] name="c"
  body[2]: ExpressionStatement[24,29]
    expression: Identifier[24,28] name="stop"
  body[3]: ExpressionStatement[30,32]
    expression: Identifier[30,31] name="d"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  b;
}
c;
stop;
d;
```

## prints {"mode":"minify"}: code

```
function f(a){b}c;stop;d;
```

## prints {"mode":"copy"}: code

```
function f(a) { b; } c; stop; d;
```

## prints {"visit":{"types":["Identifier","FunctionDeclaration"],"fields":["source"],"exit":false,"at":[{"type":"FunctionDeclaration","do":"skipChildren"},{"type":"Identifier","name":"stop","do":"stop"}]}}: visits

```
FunctionDeclaration[0,20] source="function f(a) { b; }" !skipChildren
Identifier[21,22] source="c"
Identifier[24,28] source="stop" !stop
```
