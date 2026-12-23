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

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","do":"setValue","args":[1]}]}}: visits

```
Identifier[0,1] !setValue: javascript syntax: an Identifier has no value
```
