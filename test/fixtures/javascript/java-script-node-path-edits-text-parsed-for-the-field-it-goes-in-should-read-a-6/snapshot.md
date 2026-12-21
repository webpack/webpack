## tokenizes: tokens

```
name[0,1] :[1,2] name[2,3] :[3,4] for[4,7] ([7,8] ;[8,9] ;[9,10] )[10,11] {[11,12] name[12,13] ;[13,14] }[14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: LabeledStatement[0,15]
    label: Identifier[0,1] name="a"
    body: LabeledStatement[2,15]
      label: Identifier[2,3] name="b"
      body: ForStatement[4,15]
        body: BlockStatement[11,15]
          body: ExpressionStatement[12,14]
            expression: Identifier[12,13] name="x"
```

## prints {"mode":"beautify"}: code

```
a: b: for (;;) {
  x;
}
```

## prints {"mode":"minify"}: code

```
a:b:for(;;){x}
```

## prints {"mode":"copy"}: code

```
a:b:for(;;){x;}
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["ExpressionStatement"],"exit":false,"at":[{"type":"ExpressionStatement","do":"replace","with":"continue a"}]}}: code

```
a:b:for(;;){continue a}
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["ExpressionStatement"],"exit":false,"at":[{"type":"ExpressionStatement","do":"replace","with":"continue a"}]}}: visits

```
ExpressionStatement[12,14] !replace
```
