## tokenizes: tokens

```
name[0,1] :[1,2] for[2,5] ([5,6] ;[6,7] ;[7,8] )[8,9] break[9,14] name[15,16] ;[16,17] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: LabeledStatement[0,17]
    label: Identifier[0,1] name="a"
    body: ForStatement[2,17]
      body: BreakStatement[9,17]
        label: Identifier[15,16] name="a"
```

## prints {"mode":"beautify"}: code

```
a: for (;;) break a;
```

## prints {"mode":"minify"}: code

```
a:for(;;)break a;
```

## prints {"mode":"copy"}: code

```
a:for(;;)break a;
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["BreakStatement"],"exit":false,"at":[{"type":"BreakStatement","do":"replace","with":"continue a"}]}}: code

```
a:for(;;)continue a;
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["BreakStatement"],"exit":false,"at":[{"type":"BreakStatement","do":"replace","with":"continue a"}]}}: visits

```
BreakStatement[9,17] !replace
```
