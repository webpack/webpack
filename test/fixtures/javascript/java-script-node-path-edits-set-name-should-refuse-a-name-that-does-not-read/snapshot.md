## tokenizes: tokens

```
name[0,1] ;[1,2] end=2
```

## parses: tree

```
Program[0,2] sourceType="module"
  body: ExpressionStatement[0,2]
    expression: Identifier[0,1] name="x"
```

## prints {"mode":"beautify"}: code

```
x;
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","do":"setName","args":["class"]}]}}: visits

```
Identifier[0,1] !setName: javascript syntax: "class" cannot name an ExpressionStatement's expression: Unexpected token (1:6)
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","do":"setName","args":["a-b"]}]}}: visits

```
Identifier[0,1] !setName: javascript syntax: "a-b" is no identifier name
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","do":"setName","args":[""]}]}}: visits

```
Identifier[0,1] !setName: javascript syntax: "" is no identifier name
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["ExpressionStatement"],"exit":false,"at":[{"type":"ExpressionStatement","do":"setName","args":["y"]}]}}: visits

```
ExpressionStatement[0,2] !setName: javascript syntax: an ExpressionStatement has no name
```
