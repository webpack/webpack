## tokenizes: tokens

```
name[0,1] ;[1,2] end=2
```

## parses: tree

```
Program[0,2] sourceType="module"
  body: ExpressionStatement[0,2]
    expression: Identifier[0,1] name="a"
```

## prints {"mode":"beautify"}: code

```
a;
```

## prints {"mode":"minify","sourceType":"commonjs","format":{"ecma":2020},"visit":{"types":["ExpressionStatement"],"exit":false,"at":[{"type":"ExpressionStatement","do":"insert","args":["after","return"]}]}}: code

```
a;return;
```

## prints {"mode":"minify","sourceType":"commonjs","format":{"ecma":2020},"visit":{"types":["ExpressionStatement"],"exit":false,"at":[{"type":"ExpressionStatement","do":"insert","args":["after","return"]}]}}: visits

```
ExpressionStatement[0,2] !insert
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Program"],"exit":false,"at":[{"type":"Program","do":"replace","with":"b"}]}}: visits

```
Program[0,2] !replace: javascript syntax: the Program is in no field
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","do":"setText","args":[{"Part":"operator"},"+"]}]}}: visits

```
Identifier[0,1] !setText: javascript syntax: an Identifier has no part operator
```
