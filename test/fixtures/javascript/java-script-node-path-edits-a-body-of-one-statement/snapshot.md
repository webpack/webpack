## tokenizes: tokens

```
if[0,2] ([3,4] name[4,5] )[5,6] name[7,8] ([8,9] )[9,10] ;[10,11] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: IfStatement[0,11]
    test: Identifier[4,5] name="x"
    consequent: ExpressionStatement[7,11]
      expression: CallExpression[7,10]
        callee: Identifier[7,8] name="a"
```

## prints {"mode":"beautify"}: code

```
if (x) a();
```

## prints {"mode":"minify"}: code

```
if(x)a();
```

## prints {"mode":"copy"}: code

```
if (x) a();

```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["ExpressionStatement"],"exit":false,"at":[{"type":"ExpressionStatement","do":"replace","with":"let y = 1;"}]}}: code

```
if(x)a();
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["ExpressionStatement"],"exit":false,"at":[{"type":"ExpressionStatement","do":"replace","with":"let y = 1;"}]}}: visits

```
ExpressionStatement[7,11] !replace: javascript syntax: "let y = 1;" does not read as an IfStatement's consequent: The keyword 'let' is reserved (1:5)
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["ExpressionStatement"],"exit":false,"at":[{"type":"ExpressionStatement","do":"replace","with":"function g(){}"}]}}: code

```
if(x)a();
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["ExpressionStatement"],"exit":false,"at":[{"type":"ExpressionStatement","do":"replace","with":"function g(){}"}]}}: visits

```
ExpressionStatement[7,11] !replace: javascript syntax: "function g(){}" does not read as an IfStatement's consequent: Unexpected token (1:5)
```

## prints {"mode":"minify","sourceType":"script","format":{"ecma":2020},"visit":{"types":["ExpressionStatement"],"exit":false,"at":[{"type":"ExpressionStatement","do":"replace","with":"class C{}"}]}}: code

```
if(x)a();
```

## prints {"mode":"minify","sourceType":"script","format":{"ecma":2020},"visit":{"types":["ExpressionStatement"],"exit":false,"at":[{"type":"ExpressionStatement","do":"replace","with":"class C{}"}]}}: visits

```
ExpressionStatement[7,11] !replace: javascript syntax: "class C{}" does not read as an IfStatement's consequent: Unexpected token (1:5)
```

## prints {"mode":"minify","sourceType":"script","format":{"ecma":2020},"visit":{"types":["ExpressionStatement"],"exit":false,"at":[{"type":"ExpressionStatement","do":"replace","with":"b(); c();"}]}}: code

```
if(x)a();
```

## prints {"mode":"minify","sourceType":"script","format":{"ecma":2020},"visit":{"types":["ExpressionStatement"],"exit":false,"at":[{"type":"ExpressionStatement","do":"replace","with":"b(); c();"}]}}: visits

```
ExpressionStatement[7,11] !replace: javascript syntax: an IfStatement's consequent holds one node, not 2
```

## prints {"mode":"minify","sourceType":"script","format":{"ecma":2020},"visit":{"types":["ExpressionStatement"],"exit":false,"at":[{"type":"ExpressionStatement","do":"replace","with":"b(); else c();"}]}}: code

```
if(x)a();
```

## prints {"mode":"minify","sourceType":"script","format":{"ecma":2020},"visit":{"types":["ExpressionStatement"],"exit":false,"at":[{"type":"ExpressionStatement","do":"replace","with":"b(); else c();"}]}}: visits

```
ExpressionStatement[7,11] !replace: javascript syntax: an IfStatement's consequent holds one node, not 2
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["ExpressionStatement"],"exit":false,"at":[{"type":"ExpressionStatement","do":"replace","with":"var y = 1;"}]}}: code

```
if(x)var y=1;
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["ExpressionStatement"],"exit":false,"at":[{"type":"ExpressionStatement","do":"replace","with":"var y = 1;"}]}}: visits

```
ExpressionStatement[7,11] !replace
```

## prints {"mode":"minify","sourceType":"script","format":{"ecma":2020},"visit":{"types":["ExpressionStatement"],"exit":false,"at":[{"type":"ExpressionStatement","do":"replace","with":"function g(){}"}]}}: code

```
if(x)function g(){}
```

## prints {"mode":"minify","sourceType":"script","format":{"ecma":2020},"visit":{"types":["ExpressionStatement"],"exit":false,"at":[{"type":"ExpressionStatement","do":"replace","with":"function g(){}"}]}}: visits

```
ExpressionStatement[7,11] !replace
```
