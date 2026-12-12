## tokenizes: tokens

```
for[0,3] ([3,4] name[4,5] name[6,8] name[9,10] )[10,11] ;[11,12] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ForOfStatement[0,12]
    left: Identifier[4,5] name="a"
    right: Identifier[9,10] name="b"
    body: EmptyStatement[11,12]
```

## prints {"mode":"beautify"}: code

```
for (a of b) ;
```

## prints {"mode":"minify"}: code

```
for(a of b);
```

## prints {"mode":"copy"}: code

```
for(a of b);
```
