## tokenizes: tokens

```
for[0,3] ([4,5] name[5,15]="async" name[16,18] name[19,20] )[20,21] {[22,23] }[23,24] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: ForOfStatement[0,24]
    left: Identifier[5,15] name="async"
    right: Identifier[19,20] name="x"
    body: BlockStatement[22,24]
```

## prints {"mode":"beautify"}: code

```
for ((async) of x) {}
```

## prints {"mode":"minify"}: code

```
for((async)of x){}
```

## prints {"mode":"copy"}: code

```
for (\u0061sync of x) {}
```
