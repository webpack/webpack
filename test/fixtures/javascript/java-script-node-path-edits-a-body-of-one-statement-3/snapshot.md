## tokenizes: tokens

```
for[0,3] ([4,5] ;[5,6] ;[6,7] )[7,8] name[9,10] ([10,11] )[11,12] ;[12,13] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ForStatement[0,13]
    body: ExpressionStatement[9,13]
      expression: CallExpression[9,12]
        callee: Identifier[9,10] name="a"
```

## prints {"mode":"beautify"}: code

```
for (;;) a();
```

## prints {"mode":"minify"}: code

```
for(;;)a();
```

## prints {"mode":"copy"}: code

```
for (;;) a();

```

## prints {"mode":"minify","sourceType":"script","format":{"ecma":2020},"visit":{"types":["ExpressionStatement"],"exit":false,"at":[{"type":"ExpressionStatement","do":"replace","with":"const b = 1;"}]}}: code

```
for(;;)a();
```

## prints {"mode":"minify","sourceType":"script","format":{"ecma":2020},"visit":{"types":["ExpressionStatement"],"exit":false,"at":[{"type":"ExpressionStatement","do":"replace","with":"const b = 1;"}]}}: visits

```
ExpressionStatement[9,13] !replace: javascript syntax: "const b = 1;" does not read as a ForStatement's body: Unexpected token (1:7)
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["ExpressionStatement"],"exit":false,"at":[{"type":"ExpressionStatement","do":"replace","with":"continue;"}]}}: code

```
for(;;)continue;
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["ExpressionStatement"],"exit":false,"at":[{"type":"ExpressionStatement","do":"replace","with":"continue;"}]}}: visits

```
ExpressionStatement[9,13] !replace
```
