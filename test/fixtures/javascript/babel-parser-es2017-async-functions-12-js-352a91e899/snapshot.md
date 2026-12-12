## tokenizes: tokens

```
name[0,5] function[6,14] name[15,18] ([18,19] name[19,26] )[26,27] {[28,29] name[30,35] name[36,43] ;[43,44] }[45,46] end=46
```

## parses: tree

```
Program[0,46] sourceType="module"
  body: FunctionDeclaration[0,46] async
    id: Identifier[15,18] name="foo"
    params: Identifier[19,26] name="promise"
    body: BlockStatement[28,46]
      body: ExpressionStatement[30,44]
        expression: AwaitExpression[30,43]
          argument: Identifier[36,43] name="promise"
```

## prints {"mode":"beautify"}: code

```
async function foo(promise) {
  await promise;
}
```

## prints {"mode":"minify"}: code

```
async function foo(promise){await promise}
```

## prints {"mode":"copy"}: code

```
async function foo(promise) { await promise; }
```
