## tokenizes: tokens

```
name[0,5] function[6,14] *[15,16] name[16,17] ([17,18] )[18,19] {[19,20] name[21,26] ([27,28] name[28,33] name[34,35] )[35,36] ;[36,37] }[38,39] name[41,46] function[47,55] name[56,58] ([58,59] )[59,60] {[60,61] name[62,67] ([68,69] ([69,70] )[70,71] =>[72,74] {[75,76] }[76,77] )[77,78] ;[78,79] }[80,81] end=82
```

## parses: tree

```
Program[0,82] sourceType="module"
  body[0]: FunctionDeclaration[0,39] generator async
    id: Identifier[16,17] name="f"
    body: BlockStatement[19,39]
      body: ExpressionStatement[21,37]
        expression: AwaitExpression[21,36]
          argument: YieldExpression[28,35]
            argument: Identifier[34,35] name="x"
  body[1]: FunctionDeclaration[41,81] async
    id: Identifier[56,58] name="f2"
    body: BlockStatement[60,81]
      body: ExpressionStatement[62,79]
        expression: AwaitExpression[62,78]
          argument: ArrowFunctionExpression[69,77]
            body: BlockStatement[75,77]
```

## prints {"mode":"beautify"}: code

```
async function* f() {
  await (yield x);
}

async function f2() {
  await (() => {});
}
```

## prints {"mode":"minify"}: code

```
async function*f(){await(yield x)}async function f2(){await(()=>{})}
```

## prints {"mode":"copy"}: code

```
async function *f(){ await (yield x); }

async function f2(){ await (() => {}); }

```
