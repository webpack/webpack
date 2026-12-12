## tokenizes: tokens

```
for[0,3] ([3,4] ;[4,5] ;[5,6] )[6,7] {[7,8] }[8,9] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: ForStatement[0,9]
    body: BlockStatement[7,9]
```

## prints {"mode":"beautify"}: code

```
for (;;) {}
```

## prints {"mode":"minify"}: code

```
for(;;){}
```

## prints {"mode":"copy"}: code

```
for(;;){}

```
