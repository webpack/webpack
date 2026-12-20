## tokenizes: tokens

```
for[0,3] ([4,5] ([5,6] name[6,11] )[11,12] name[13,15] name[16,17] )[17,18] {[19,20] }[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ForOfStatement[0,21]
    left: Identifier[6,11] name="async"
    right: Identifier[16,17] name="x"
    body: BlockStatement[19,21]
```

## prints {"mode":"beautify"}: code

```
for ((async) of x) {}
```

## prints {"mode":"minify"}: code

```
for((async)of x){}
```
