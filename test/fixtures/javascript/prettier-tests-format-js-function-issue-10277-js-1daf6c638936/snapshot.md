## tokenizes: tokens

```
([0,1] name[1,5] =>[6,8] name[9,13] )[13,14] ([14,15] name[15,19] =>[20,22] name[23,30] =>[31,33] function[34,42] name[43,49] ([49,50] name[50,51] )[51,52] {[53,54] return[54,60] name[61,68] ([68,69] name[69,73] ([73,74] name[74,80] )[80,81] ([81,82] name[82,83] )[83,84] )[84,85] }[85,86] )[86,87] end=88
```

## parses: tree

```
Program[0,88] sourceType="module"
  body: ExpressionStatement[0,87]
    expression: CallExpression[0,87]
      callee: ArrowFunctionExpression[1,13] expression
        params: Identifier[1,5] name="fold"
        body: Identifier[9,13] name="fold"
      arguments: ArrowFunctionExpression[15,86] expression
        params: Identifier[15,19] name="fmap"
        body: ArrowFunctionExpression[23,86] expression
          params: Identifier[23,30] name="algebra"
          body: FunctionExpression[34,86]
            id: Identifier[43,49] name="doFold"
            params: Identifier[50,51] name="v"
            body: BlockStatement[53,86]
              body: ReturnStatement[54,85]
                argument: CallExpression[61,85]
                  callee: Identifier[61,68] name="algebra"
                  arguments: CallExpression[69,84]
                    callee: CallExpression[69,81]
                      callee: Identifier[69,73] name="fmap"
                      arguments: Identifier[74,80] name="doFold"
                    arguments: Identifier[82,83] name="v"
```

## prints {"mode":"beautify"}: code

```
((fold) => fold)(
  (fmap) => (algebra) => function doFold(v) {
    return algebra(fmap(doFold)(v));
  }
);
```

## prints {"mode":"minify"}: code

```
(fold=>fold)(fmap=>algebra=>function doFold(v){return algebra(fmap(doFold)(v))});
```

## prints {"mode":"copy"}: code

```
(fold => fold)(fmap => algebra => function doFold(v) {return algebra(fmap(doFold)(v))})

```
