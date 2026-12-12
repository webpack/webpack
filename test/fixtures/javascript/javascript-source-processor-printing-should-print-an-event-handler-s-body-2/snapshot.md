## tokenizes: tokens

```
for[0,3] ([4,5] ;[5,6] ;[6,7] )[7,8] ;[8,9] end=9
```

## parses: tree

```
Program[0,9] sourceType="module"
  body: ForStatement[0,9]
    body: EmptyStatement[8,9]
```

## prints {"mode":"beautify"}: code

```
for (;;) ;
```

## prints {"mode":"minify"}: code

```
for(;;);
```

## prints {"mode":"minify","sourceType":"event-handler"}: code

```
for(;;);
```

## prints {"mode":"copy"}: code

```
for (;;);
```
