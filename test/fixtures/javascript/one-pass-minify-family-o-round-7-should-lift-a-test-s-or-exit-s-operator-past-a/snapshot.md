## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[18,19] if[19,21] ([21,22] name[22,27] ([27,28] name[28,29] ([29,30] )[30,31] ,[31,32] name[32,33] )[33,34] )[34,35] name[35,36] ([36,37] )[37,38] }[38,39] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body: FunctionDeclaration[0,39] async
    id: Identifier[15,16] name="f"
    body: BlockStatement[18,39]
      body: IfStatement[19,38]
        test: AwaitExpression[22,34]
          argument: SequenceExpression[28,33]
            expressions[0]: CallExpression[28,31]
              callee: Identifier[28,29] name="a"
            expressions[1]: Identifier[32,33] name="b"
        consequent: ExpressionStatement[35,38]
          expression: CallExpression[35,38]
            callee: Identifier[35,36] name="c"
```

## prints {"mode":"beautify"}: code

```
async function f() {
  if (await (a(), b)) c();
}
```

## prints {"mode":"minify"}: code

```
async function f(){if(await(a(),b))c()}
```

## prints {"mode":"copy"}: code

```
async function f(){if(await(a(),b))c()}
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false}: code

```
async function f(){await(a(),b)&&c()}
```
