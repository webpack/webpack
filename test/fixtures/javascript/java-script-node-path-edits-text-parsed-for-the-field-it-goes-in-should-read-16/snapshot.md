## tokenizes: tokens

```
for[0,3] ([3,4] ;[4,5] ;[5,6] )[6,7] ;[7,8] end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: ForStatement[0,8]
    body: EmptyStatement[7,8]
```

## prints {"mode":"beautify"}: code

```
for (;;) ;
```

## prints {"mode":"minify"}: code

```
for(;;);
```

## prints {"mode":"copy"}: code

```
for(;;);
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["ForStatement"],"exit":false,"at":[{"type":"ForStatement","do":"insert","args":[{"Field":"init"},"let i = 0"]}]}}: code

```
for(let i=0;;);
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["ForStatement"],"exit":false,"at":[{"type":"ForStatement","do":"insert","args":[{"Field":"init"},"let i = 0"]}]}}: visits

```
ForStatement[0,8] !insert
```
