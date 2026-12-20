## tokenizes: tokens

```
for[0,3] ([4,5] name[5,10] name[11,13] name[14,15] )[15,16] {[17,18] }[18,19] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: ForOfStatement[0,19]
    left: Identifier[5,10] name="using"
    right: Identifier[14,15] name="y"
    body: BlockStatement[17,19]
```

## prints {"mode":"beautify"}: code

```
for (using of y) {}
```

## prints {"mode":"minify"}: code

```
for(using of y){}
```

## prints {"mode":"copy"}: code

```
for (using
of y) {}
```
