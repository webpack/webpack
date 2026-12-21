## tokenizes: tokens

```
name[0,1] :[1,2] name[3,4] ([4,5] )[5,6] ;[6,7] end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: LabeledStatement[0,7]
    label: Identifier[0,1] name="l"
    body: ExpressionStatement[3,7]
      expression: CallExpression[3,6]
        callee: Identifier[3,4] name="a"
```

## prints {"mode":"beautify"}: code

```
l: a();
```

## prints {"mode":"minify"}: code

```
l:a();
```

## prints {"mode":"copy"}: code

```
l: a();

```

## prints {"mode":"minify","sourceType":"script","format":{"ecma":2020},"visit":{"types":["ExpressionStatement"],"exit":false,"at":[{"type":"ExpressionStatement","do":"replace","with":"class C{}"}]}}: code

```
l:a();
```

## prints {"mode":"minify","sourceType":"script","format":{"ecma":2020},"visit":{"types":["ExpressionStatement"],"exit":false,"at":[{"type":"ExpressionStatement","do":"replace","with":"class C{}"}]}}: visits

```
ExpressionStatement[3,7] !replace: javascript syntax: "class C{}" does not read as a LabeledStatement's body: Unexpected token (1:2)
```

## prints {"mode":"minify","sourceType":"script","format":{"ecma":2020},"visit":{"types":["ExpressionStatement"],"exit":false,"at":[{"type":"ExpressionStatement","do":"replace","with":"b(); c();"}]}}: code

```
l:a();
```

## prints {"mode":"minify","sourceType":"script","format":{"ecma":2020},"visit":{"types":["ExpressionStatement"],"exit":false,"at":[{"type":"ExpressionStatement","do":"replace","with":"b(); c();"}]}}: visits

```
ExpressionStatement[3,7] !replace: javascript syntax: a LabeledStatement's body holds one node, not 2
```

## prints {"mode":"minify","sourceType":"script","format":{"ecma":2020},"visit":{"types":["ExpressionStatement"],"exit":false,"at":[{"type":"ExpressionStatement","do":"replace","with":"function g(){}"}]}}: code

```
l:function g(){}
```

## prints {"mode":"minify","sourceType":"script","format":{"ecma":2020},"visit":{"types":["ExpressionStatement"],"exit":false,"at":[{"type":"ExpressionStatement","do":"replace","with":"function g(){}"}]}}: visits

```
ExpressionStatement[3,7] !replace
```
