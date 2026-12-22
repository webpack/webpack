## tokenizes: tokens

```
function[0,8] *[8,9] name[9,10] ([10,11] )[11,12] {[12,13] name[13,18] }[18,19] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: FunctionDeclaration[0,19] generator
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,19]
      body: ExpressionStatement[13,18]
        expression: YieldExpression[13,18]
```

## prints {"mode":"beautify"}: code

```
function* f() {
  yield;
}
```

## prints {"mode":"minify"}: code

```
function*f(){yield}
```

## prints {"mode":"copy"}: code

```
function*f(){yield}
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["FunctionDeclaration"],"exit":false,"at":[{"type":"FunctionDeclaration","do":"setFlag","args":[{"Flag":"generator"},false]}]}}: code

```
function*f(){yield}
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["FunctionDeclaration"],"exit":false,"at":[{"type":"FunctionDeclaration","do":"setFlag","args":[{"Flag":"generator"},false]}]}}: visits

```
FunctionDeclaration[0,19] !setFlag: javascript syntax: a FunctionDeclaration's generator cannot be cleared: its code holds yield
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["YieldExpression"],"exit":false,"at":[{"type":"YieldExpression","do":"setFlag","args":[{"Flag":"delegate"},true]}]}}: code

```
function*f(){yield}
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["YieldExpression"],"exit":false,"at":[{"type":"YieldExpression","do":"setFlag","args":[{"Flag":"delegate"},true]}]}}: visits

```
YieldExpression[13,18] !setFlag: javascript syntax: a YieldExpression's delegate cannot be set: it yields nothing
```
