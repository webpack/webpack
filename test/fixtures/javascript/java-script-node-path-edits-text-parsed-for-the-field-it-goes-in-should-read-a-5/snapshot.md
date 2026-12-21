## tokenizes: tokens

```
name[0,1] :[1,2] {[2,3] for[3,6] ([6,7] ;[7,8] ;[8,9] )[9,10] {[10,11] name[11,12] ;[12,13] }[13,14] }[14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: LabeledStatement[0,15]
    label: Identifier[0,1] name="a"
    body: BlockStatement[2,15]
      body: ForStatement[3,14]
        body: BlockStatement[10,14]
          body: ExpressionStatement[11,13]
            expression: Identifier[11,12] name="x"
```

## prints {"mode":"beautify"}: code

```
a: {
  for (;;) {
    x;
  }
}
```

## prints {"mode":"minify"}: code

```
a:{for(;;){x}}
```

## prints {"mode":"copy"}: code

```
a:{for(;;){x;}}
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["ExpressionStatement"],"exit":false,"at":[{"type":"ExpressionStatement","do":"replace","with":"break a"}]}}: code

```
a:{for(;;){break a}}
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["ExpressionStatement"],"exit":false,"at":[{"type":"ExpressionStatement","do":"replace","with":"break a"}]}}: visits

```
ExpressionStatement[11,13] !replace
```
