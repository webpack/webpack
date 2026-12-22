## tokenizes: tokens

```
name[0,1] .[1,2] name[2,3] ;[3,4] end=4
```

## parses: tree

```
Program[0,4] sourceType="module"
  body: ExpressionStatement[0,4]
    expression: MemberExpression[0,3]
      object: Identifier[0,1] name="a"
      property: Identifier[2,3] name="b"
```

## prints {"mode":"beautify"}: code

```
a.b;
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["MemberExpression"],"exit":false,"at":[{"type":"MemberExpression","do":"setFlag","args":[{"Flag":"async"},true]}]}}: visits

```
MemberExpression[0,3] !setFlag: javascript syntax: a MemberExpression has no flag async
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["MemberExpression"],"exit":false,"at":[{"type":"MemberExpression","do":"setFlag","args":[{"Flag":"optional"},true]}]}}: visits

```
MemberExpression[0,3] !setFlag: javascript syntax: a MemberExpression's optional cannot be set: no ChainExpression holds it; replace it with one
```
