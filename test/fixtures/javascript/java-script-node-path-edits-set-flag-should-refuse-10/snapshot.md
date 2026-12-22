## tokenizes: tokens

```
([0,1] ([1,2] )[2,3] =>[3,5] num[5,6] )[6,7] ;[7,8] end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: ExpressionStatement[0,8]
    expression: ArrowFunctionExpression[1,6] expression
      body: Literal[5,6] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
() => 1;
```

## prints {"mode":"minify"}: code

```
()=>1;
```

## prints {"mode":"copy"}: code

```
(()=>1);
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["ArrowFunctionExpression"],"exit":false,"at":[{"type":"ArrowFunctionExpression","do":"setFlag","args":[{"Flag":"expression"},false]}]}}: code

```
()=>1;
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["ArrowFunctionExpression"],"exit":false,"at":[{"type":"ArrowFunctionExpression","do":"setFlag","args":[{"Flag":"expression"},false]}]}}: visits

```
ArrowFunctionExpression[1,6] !setFlag: javascript syntax: an ArrowFunctionExpression's expression cannot be cleared: it follows from where the node stands
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["ArrowFunctionExpression"],"exit":false,"at":[{"type":"ArrowFunctionExpression","do":"setFlag","args":[{"Flag":"generator"},true]}]}}: code

```
()=>1;
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["ArrowFunctionExpression"],"exit":false,"at":[{"type":"ArrowFunctionExpression","do":"setFlag","args":[{"Flag":"generator"},true]}]}}: visits

```
ArrowFunctionExpression[1,6] !setFlag: javascript syntax: an ArrowFunctionExpression's generator cannot be set: an arrow function is never a generator
```
