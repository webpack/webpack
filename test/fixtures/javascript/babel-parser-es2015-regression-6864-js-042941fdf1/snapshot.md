## tokenizes: tokens

```
function[0,8] *[9,10] name[10,11] ([11,12] )[12,13] {[14,15] ([18,19] name[19,24] name[25,26] =>[27,29] name[30,31] )[31,32] ;[32,33] ([36,37] name[37,42] name[43,48] name[49,50] =>[51,53] name[54,55] )[55,56] ;[56,57] ([60,61] name[61,66] name[67,72] ([73,74] name[74,75] )[75,76] =>[77,79] name[80,81] )[81,82] ;[82,83] }[84,85] end=86
```

## parses: tree

```
Program[0,86] sourceType="module"
  body: FunctionDeclaration[0,85] generator
    id: Identifier[10,11] name="f"
    body: BlockStatement[14,85]
      body[0]: ExpressionStatement[18,33]
        expression: YieldExpression[19,31]
          argument: ArrowFunctionExpression[25,31] expression
            params: Identifier[25,26] name="a"
            body: Identifier[30,31] name="a"
      body[1]: ExpressionStatement[36,57]
        expression: YieldExpression[37,55]
          argument: ArrowFunctionExpression[43,55] expression async
            params: Identifier[49,50] name="a"
            body: Identifier[54,55] name="a"
      body[2]: ExpressionStatement[60,83]
        expression: YieldExpression[61,81]
          argument: ArrowFunctionExpression[67,81] expression async
            params: Identifier[74,75] name="a"
            body: Identifier[80,81] name="a"
```

## prints {"mode":"beautify"}: code

```
function* f() {
  yield (a) => a;
  yield async (a) => a;
  yield async (a) => a;
}
```

## prints {"mode":"minify"}: code

```
function*f(){yield a=>a;yield async a=>a;yield async a=>a}
```

## prints {"mode":"copy"}: code

```
function *f() {
  (yield a => a);
  (yield async a => a);
  (yield async (a) => a);
}

```
