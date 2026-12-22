## tokenizes: tokens

```
with[0,4] ([5,6] name[6,7] )[7,8] name[9,10] ([10,11] )[11,12] ;[12,13] end=14
```

## parses: tree

```
Program[0,14] sourceType="script"
  body: WithStatement[0,13]
    object: Identifier[6,7] name="o"
    body: ExpressionStatement[9,13]
      expression: CallExpression[9,12]
        callee: Identifier[9,10] name="a"
```

## prints {"mode":"beautify"}: code

```
throws: 'with' in strict mode (1:0)
```

## prints {"mode":"minify","sourceType":"script","format":{"ecma":2020},"visit":{"types":["ExpressionStatement"],"exit":false,"at":[{"type":"ExpressionStatement","do":"replace","with":"let y = 1;"}]}}: code

```
with(o)a();
```

## prints {"mode":"minify","sourceType":"script","format":{"ecma":2020},"visit":{"types":["ExpressionStatement"],"exit":false,"at":[{"type":"ExpressionStatement","do":"replace","with":"let y = 1;"}]}}: visits

```
ExpressionStatement[9,13] !replace: javascript syntax: "let y = 1;" does not read as a WithStatement's body: Unexpected token (1:11)
```

## prints {"mode":"minify","sourceType":"script","format":{"ecma":2020},"visit":{"types":["ExpressionStatement"],"exit":false,"at":[{"type":"ExpressionStatement","do":"replace","with":"b(); c();"}]}}: code

```
with(o)a();
```

## prints {"mode":"minify","sourceType":"script","format":{"ecma":2020},"visit":{"types":["ExpressionStatement"],"exit":false,"at":[{"type":"ExpressionStatement","do":"replace","with":"b(); c();"}]}}: visits

```
ExpressionStatement[9,13] !replace: javascript syntax: a WithStatement's body holds one node, not 2
```
