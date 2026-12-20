## tokenizes: tokens

```
name[0,5] function[6,14] *[14,15] name[16,17] ([17,18] name[18,19] =[20,21] num[22,23] ,[23,24] {[25,26] name[27,28] }[29,30] )[30,31] {[32,33] name[34,39] *[39,40] name[41,46] name[47,48] ;[48,49] }[50,51] end=51
```

## parses: tree

```
Program[0,51] sourceType="module"
  body: FunctionDeclaration[0,51] generator async
    id: Identifier[16,17] name="g"
    params[0]: AssignmentPattern[18,23]
      left: Identifier[18,19] name="p"
      right: Literal[22,23] value=1 raw="1"
    params[1]: ObjectPattern[25,30]
      properties: Property[27,28] shorthand kind="init"
        key: Identifier[27,28] name="q"
        value: Identifier[27,28] name="q"
    body: BlockStatement[32,51]
      body: ExpressionStatement[34,49]
        expression: YieldExpression[34,48] delegate
          argument: AwaitExpression[41,48]
            argument: Identifier[47,48] name="r"
```

## prints {"mode":"beautify"}: code

```
async function* g(p = 1, { q }) {
  yield* await r;
}
```

## prints {"mode":"minify"}: code

```
async function*g(p=1,{q}){yield*await r}
```

## prints {"mode":"copy"}: code

```
async function* g(p = 1, { q }) { yield* await r; }
```
