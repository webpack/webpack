## tokenizes: tokens

```
for[0,3] ([3,4] ;[4,5] ;[5,6] )[6,7] ;[7,8] end=9
```

## parses: tree

```
Program[0,9] sourceType="module"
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
