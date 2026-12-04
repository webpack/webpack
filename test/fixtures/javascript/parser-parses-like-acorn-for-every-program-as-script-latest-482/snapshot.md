## tokenizes: tokens

```
for[0,3] ([4,5] name[5,10] name[11,12] in[13,15] name[16,17] )[17,18] {[19,20] }[20,21] end=21
```

## parses: tree

```
undefined
```

## parses: errors

```
error[13,15]:for-in-using
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Using declaration is not allowed in for-in loops (1:13)
```
