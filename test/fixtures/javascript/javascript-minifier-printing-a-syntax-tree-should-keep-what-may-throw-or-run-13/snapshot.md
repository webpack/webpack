## tokenizes: tokens

```
name[0,5] function[6,14] *[14,15] name[16,17] ([17,18] )[18,19] {[20,21] return[22,28] name[29,38] ;[38,39] }[40,41] name[42,47] function[48,56] name[57,58] ([58,59] )[59,60] {[61,62] return[63,69] void[70,74] num[75,76] ;[76,77] }[78,79] name[80,81] ([81,82] name[82,83] ,[83,84] name[85,86] )[86,87] ;[87,88] end=88
```

## parses: tree

```
Program[0,88] sourceType="module"
  body[0]: FunctionDeclaration[0,41] generator async
    id: Identifier[16,17] name="g"
    body: BlockStatement[20,41]
      body: ReturnStatement[22,39]
        argument: Identifier[29,38] name="undefined"
  body[1]: FunctionDeclaration[42,79] async
    id: Identifier[57,58] name="h"
    body: BlockStatement[61,79]
      body: ReturnStatement[63,77]
        argument: UnaryExpression[70,76] prefix operator="void"
          argument: Literal[75,76] value=0 raw="0"
  body[2]: ExpressionStatement[80,88]
    expression: CallExpression[80,87]
      callee: Identifier[80,81] name="t"
      arguments[0]: Identifier[82,83] name="g"
      arguments[1]: Identifier[85,86] name="h"
```

## prints {"mode":"beautify"}: code

```
async function* g() {
  return undefined;
}
async function h() {
  return void 0;
}
t(g, h);
```

## prints {"mode":"minify"}: code

```
async function*g(){return undefined}async function h(){return void 0}t(g,h);
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
async function*g(){return void 0}async function h(){}t(g,h);
```

## prints {"mode":"copy"}: code

```
async function* g() { return undefined; } async function h() { return void 0; } t(g, h);
```
