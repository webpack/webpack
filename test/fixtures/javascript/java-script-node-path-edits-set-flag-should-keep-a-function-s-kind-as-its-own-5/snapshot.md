## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[18,19] ([19,20] name[20,25] ([25,26] )[26,27] =>[27,29] name[29,34] name[35,36] )[36,37] }[37,38] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body: FunctionDeclaration[0,38] async
    id: Identifier[15,16] name="f"
    body: BlockStatement[18,38]
      body: ExpressionStatement[19,37]
        expression: ArrowFunctionExpression[20,36] expression async
          body: AwaitExpression[29,36]
            argument: Identifier[35,36] name="a"
```

## prints {"mode":"beautify"}: code

```
async function f() {
  async () => await a;
}
```

## prints {"mode":"minify"}: code

```
async function f(){async()=>await a}
```

## prints {"mode":"copy"}: code

```
async function f(){(async()=>await a)}
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["FunctionDeclaration"],"exit":false,"at":[{"type":"FunctionDeclaration","do":"setFlag","args":[{"Flag":"async"},false]}]}}: code

```
function f(){async()=>await a}
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["FunctionDeclaration"],"exit":false,"at":[{"type":"FunctionDeclaration","do":"setFlag","args":[{"Flag":"async"},false]}]}}: visits

```
FunctionDeclaration[0,38] !setFlag
```
