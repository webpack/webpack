## tokenizes: tokens

```
name[0,1] ([1,2] name[2,3] )[3,4] ;[4,5] end=5
```

## parses: tree

```
Program[0,5] sourceType="module"
  body: ExpressionStatement[0,5]
    expression: CallExpression[0,4]
      callee: Identifier[0,1] name="f"
      arguments: Identifier[2,3] name="a"
```

## prints {"mode":"beautify"}: code

```
f(a);
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Identifier"],"fields":["name","source"],"exit":false,"at":[{"type":"Identifier","name":"a","do":"insert","args":["after","b"]}]}}: code

```
f(a,b);
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Identifier"],"fields":["name","source"],"exit":false,"at":[{"type":"Identifier","name":"a","do":"insert","args":["after","b"]}]}}: visits

```
Identifier[0,1] name="f" source="f"
Identifier[2,3] name="a" source="a" !insert
Identifier[3,3] name="b" source=""
```
