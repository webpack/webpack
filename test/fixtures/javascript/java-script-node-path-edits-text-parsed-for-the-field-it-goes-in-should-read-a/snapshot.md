## tokenizes: tokens

```
name[0,5] function[6,14] *[14,15] name[15,16] ([16,17] )[17,18] {[18,19] name[19,20] }[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: FunctionDeclaration[0,21] generator async
    id: Identifier[15,16] name="f"
    body: BlockStatement[18,21]
      body: ExpressionStatement[19,20]
        expression: Identifier[19,20] name="a"
```

## prints {"mode":"beautify"}: code

```
async function* f() {
  a;
}
```

## prints {"mode":"minify"}: code

```
async function*f(){a}
```

## prints {"mode":"copy"}: code

```
async function*f(){a}
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","name":"a","do":"replace","with":"await (yield b)"}]}}: code

```
async function*f(){await(yield b)}
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","name":"a","do":"replace","with":"await (yield b)"}]}}: visits

```
Identifier[15,16]
Identifier[19,20] !replace
Identifier[19,19]
```
