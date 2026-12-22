## tokenizes: tokens

```
([0,1] ([1,2] )[2,3] =>[3,5] name[5,6] )[6,7] ;[7,8] end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: ExpressionStatement[0,8]
    expression: ArrowFunctionExpression[1,6] expression
      body: Identifier[5,6] name="a"
```

## prints {"mode":"beautify"}: code

```
() => a;
```

## prints {"mode":"minify"}: code

```
()=>a;
```

## prints {"mode":"copy"}: code

```
(()=>a);
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","do":"replace","with":"{}"}]}}: code

```
()=>{};
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","do":"replace","with":"{}"}]}}: visits

```
Identifier[5,6] !replace
```
