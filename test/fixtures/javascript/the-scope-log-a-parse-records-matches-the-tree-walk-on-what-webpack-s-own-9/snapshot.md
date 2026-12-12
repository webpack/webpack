## tokenizes: tokens

```
name[0,1] ([1,2] name[2,7] name[8,9] =>[10,12] name[13,14] ,[14,15] name[16,21] name[22,23] =>[24,26] {[27,28] name[29,34] name[35,36] ;[36,37] }[38,39] )[39,40] ;[40,41] ([42,43] class[43,48] {[49,50] }[50,51] )[51,52] ;[52,53] ([54,55] class[55,60] name[61,62] {[63,64] name[65,66] ([66,67] )[67,68] {[69,70] name[71,72] ;[72,73] }[74,75] }[76,77] )[77,78] ;[78,79] end=79
```

## parses: tree

```
Program[0,79] sourceType="module"
  body[0]: ExpressionStatement[0,41]
    expression: CallExpression[0,40]
      callee: Identifier[0,1] name="f"
      arguments[0]: ArrowFunctionExpression[2,14] expression async
        params: Identifier[8,9] name="x"
        body: Identifier[13,14] name="x"
      arguments[1]: ArrowFunctionExpression[16,39] async
        params: Identifier[22,23] name="y"
        body: BlockStatement[27,39]
          body: ExpressionStatement[29,37]
            expression: AwaitExpression[29,36]
              argument: Identifier[35,36] name="y"
  body[1]: ExpressionStatement[42,53]
    expression: ClassExpression[43,51]
      body: ClassBody[49,51]
  body[2]: ExpressionStatement[54,79]
    expression: ClassExpression[55,77]
      id: Identifier[61,62] name="K"
      body: ClassBody[63,77]
        body: MethodDefinition[65,75] kind="method"
          key: Identifier[65,66] name="m"
          value: FunctionExpression[66,75]
            body: BlockStatement[69,75]
              body: ExpressionStatement[71,73]
                expression: Identifier[71,72] name="K"
```

## prints {"mode":"beautify"}: code

```
f(
  async x => x,
  async y => {
    await y;
  }
);
(class {});
(
  class K {
    m() {
      K;
    }
  }
);
```

## prints {"mode":"minify"}: code

```
f(async x=>x,async y=>{await y});(class{});(class K{m(){K}});
```

## prints {"mode":"copy"}: code

```
f(async x => x, async y => { await y; }); (class {}); (class K { m() { K; } });
```
