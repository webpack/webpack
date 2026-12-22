## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[18,19] name[19,24] name[25,26] }[26,27] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: FunctionDeclaration[0,27] async
    id: Identifier[15,16] name="f"
    body: BlockStatement[18,27]
      body: ExpressionStatement[19,26]
        expression: AwaitExpression[19,26]
          argument: Identifier[25,26] name="a"
```

## prints {"mode":"beautify"}: code

```
async function f() {
  await a;
}
```

## prints {"mode":"minify"}: code

```
async function f(){await a}
```

## prints {"mode":"copy"}: code

```
async function f(){await a}
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["FunctionDeclaration"],"exit":false,"at":[{"type":"FunctionDeclaration","do":"setFlag","args":[{"Flag":"async"},false]}]}}: code

```
async function f(){await a}
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["FunctionDeclaration"],"exit":false,"at":[{"type":"FunctionDeclaration","do":"setFlag","args":[{"Flag":"async"},false]}]}}: visits

```
FunctionDeclaration[0,27] !setFlag: javascript syntax: a FunctionDeclaration's async cannot be cleared: its code holds await
```
