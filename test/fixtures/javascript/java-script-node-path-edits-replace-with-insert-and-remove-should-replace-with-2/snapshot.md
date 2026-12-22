## tokenizes: tokens

```
name[0,1] ([1,2] name[2,3] ,[3,4] name[4,5] )[5,6] ;[6,7] end=7
```

## parses: tree

```
Program[0,7] sourceType="module"
  body: ExpressionStatement[0,7]
    expression: CallExpression[0,6]
      callee: Identifier[0,1] name="f"
      arguments[0]: Identifier[2,3] name="a"
      arguments[1]: Identifier[4,5] name="b"
```

## prints {"mode":"beautify"}: code

```
f(a, b);
```

## prints {"mode":"minify"}: code

```
f(a,b);
```

## prints {"mode":"copy"}: code

```
f(a,b);
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","name":"a","do":"replaceWith","args":[[]]}]}}: code

```
f(b);
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","name":"a","do":"replaceWith","args":[[]]}]}}: visits

```
Identifier[0,1]
Identifier[2,3] !replaceWith
Identifier[4,5]
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["CallExpression"],"exit":false,"at":[{"type":"CallExpression","do":"replaceWith","args":[{"node":"arguments:1"},{"node":"arguments"}]}]}}: code

```
f(b);
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["CallExpression"],"exit":false,"at":[{"type":"CallExpression","do":"replaceWith","args":[{"node":"arguments:1"},{"node":"arguments"}]}]}}: visits

```
CallExpression[0,6] !replaceWith
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["CallExpression"],"fields":["source"],"exit":false,"at":[{"type":"CallExpression","do":"insert","args":[{"Field":"arguments"},"c"]}]}}: code

```
f(a,b,c);
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["CallExpression"],"fields":["source"],"exit":false,"at":[{"type":"CallExpression","do":"insert","args":[{"Field":"arguments"},"c"]}]}}: visits

```
CallExpression[0,6] source="f(a,b)" !insert
```
