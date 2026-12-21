## tokenizes: tokens

```
name[0,1] :[1,2] {[2,3] name[3,4] ;[4,5] }[5,6] end=6
```

## parses: tree

```
Program[0,6] sourceType="module"
  body: LabeledStatement[0,6]
    label: Identifier[0,1] name="a"
    body: BlockStatement[2,6]
      body: ExpressionStatement[3,5]
        expression: Identifier[3,4] name="x"
```

## prints {"mode":"beautify"}: code

```
a: {
  x;
}
```

## prints {"mode":"minify"}: code

```
a:{x}
```

## prints {"mode":"copy"}: code

```
a:{x;}
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["ExpressionStatement"],"exit":false,"at":[{"type":"ExpressionStatement","do":"replace","with":"continue a"}]}}: code

```
a:{x}
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["ExpressionStatement"],"exit":false,"at":[{"type":"ExpressionStatement","do":"replace","with":"continue a"}]}}: visits

```
ExpressionStatement[3,5] !replace: javascript syntax: "continue a" does not read as a BlockStatement's body: Unsyntactic continue (1:3)
```
