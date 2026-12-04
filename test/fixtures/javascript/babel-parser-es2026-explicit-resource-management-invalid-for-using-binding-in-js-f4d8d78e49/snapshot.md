## tokenizes: tokens

```
for[0,3] ([4,5] name[5,10] name[11,14] in[15,17] {[18,19] }[19,20] )[20,21] ;[21,22] end=23
```

## parses: tree

```
undefined
```

## parses: errors

```
error[15,17]:for-in-using
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Using declaration is not allowed in for-in loops (1:15)
```
