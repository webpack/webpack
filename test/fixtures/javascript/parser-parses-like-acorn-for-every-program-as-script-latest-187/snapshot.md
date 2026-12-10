## tokenizes: tokens

```
for[0,3] name[4,9] ([10,11] name[11,12] name[13,15] name[16,17] )[17,18] {[19,20] }[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ForOfStatement[0,21] await
    left: Identifier[11,12] name="x"
    right: Identifier[16,17] name="y"
    body: BlockStatement[19,21]
```

## prints {"mode":"beautify"}: code

```
for await (x of y) {}
```

## prints {"mode":"minify"}: code

```
for await(x of y){}
```
