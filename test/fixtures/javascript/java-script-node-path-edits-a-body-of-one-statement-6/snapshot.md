## tokenizes: tokens

```
if[0,2] ([3,4] name[4,5] )[5,6] name[7,8] ([8,9] )[9,10] ;[10,11] else[12,16] name[17,18] ([18,19] )[19,20] ;[20,21] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: IfStatement[0,21]
    test: Identifier[4,5] name="x"
    consequent: ExpressionStatement[7,11]
      expression: CallExpression[7,10]
        callee: Identifier[7,8] name="a"
    alternate: ExpressionStatement[17,21]
      expression: CallExpression[17,20]
        callee: Identifier[17,18] name="b"
```

## prints {"mode":"beautify"}: code

```
if (x) a(); else b();
```

## prints {"mode":"minify"}: code

```
if(x)a();else b();
```

## prints {"mode":"copy"}: code

```
if (x) a(); else b();

```

## prints {"mode":"minify","sourceType":"script","format":{"ecma":2020},"visit":{"types":["ExpressionStatement"],"exit":false,"at":[{"type":"ExpressionStatement","do":"replace","with":"const y = 1;"}]}}: code

```
if(x)a();else b();
```

## prints {"mode":"minify","sourceType":"script","format":{"ecma":2020},"visit":{"types":["ExpressionStatement"],"exit":false,"at":[{"type":"ExpressionStatement","do":"replace","with":"const y = 1;"}]}}: visits

```
ExpressionStatement[7,11] !replace: javascript syntax: "const y = 1;" does not read as an IfStatement's consequent: Unexpected token (1:5)
ExpressionStatement[17,21] !replace: javascript syntax: "const y = 1;" does not read as an IfStatement's alternate: Unexpected token (1:5)
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["ExpressionStatement"],"exit":false,"at":[{"type":"ExpressionStatement","source":"a();","do":"replace","with":"if (b) c();"}]}}: code

```
if(x){if(b)c()}else b();
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["ExpressionStatement"],"exit":false,"at":[{"type":"ExpressionStatement","source":"a();","do":"replace","with":"if (b) c();"}]}}: visits

```
ExpressionStatement[7,11] !replace
ExpressionStatement[7,7]
ExpressionStatement[17,21]
```
