## tokenizes: tokens

```
while[0,5] ([6,7] name[7,8] )[8,9] name[10,11] ([11,12] )[12,13] ;[13,14] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: WhileStatement[0,14]
    test: Identifier[7,8] name="x"
    body: ExpressionStatement[10,14]
      expression: CallExpression[10,13]
        callee: Identifier[10,11] name="a"
```

## prints {"mode":"beautify"}: code

```
while (x) a();
```

## prints {"mode":"minify"}: code

```
while(x)a();
```

## prints {"mode":"copy"}: code

```
while (x) a();

```

## prints {"mode":"minify","sourceType":"script","format":{"ecma":2020},"visit":{"types":["ExpressionStatement"],"exit":false,"at":[{"type":"ExpressionStatement","do":"replace","with":"function f(){}"}]}}: code

```
while(x)a();
```

## prints {"mode":"minify","sourceType":"script","format":{"ecma":2020},"visit":{"types":["ExpressionStatement"],"exit":false,"at":[{"type":"ExpressionStatement","do":"replace","with":"function f(){}"}]}}: visits

```
ExpressionStatement[10,14] !replace: javascript syntax: "function f(){}" does not read as a WhileStatement's body: Unexpected token (1:7)
```

## prints {"mode":"minify","sourceType":"script","format":{"ecma":2020},"visit":{"types":["ExpressionStatement"],"exit":false,"at":[{"type":"ExpressionStatement","do":"replace","with":"b(); c();"}]}}: code

```
while(x)a();
```

## prints {"mode":"minify","sourceType":"script","format":{"ecma":2020},"visit":{"types":["ExpressionStatement"],"exit":false,"at":[{"type":"ExpressionStatement","do":"replace","with":"b(); c();"}]}}: visits

```
ExpressionStatement[10,14] !replace: javascript syntax: a WhileStatement's body holds one node, not 2
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["ExpressionStatement"],"exit":false,"at":[{"type":"ExpressionStatement","do":"replace","with":"if (b) break;"}]}}: code

```
while(x)if(b)break;
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["ExpressionStatement"],"exit":false,"at":[{"type":"ExpressionStatement","do":"replace","with":"if (b) break;"}]}}: visits

```
ExpressionStatement[10,14] !replace
```
