## tokenizes: tokens

```
for[0,3] ([4,5] name[5,8] .[8,9] name[9,10] name[11,13] [[14,15] ][15,16] )[16,17] {[18,19] }[19,20] end=20
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[5,8]:unexpected-reserved-word error[5,8]:for-of-let
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'let' is reserved (1:5)
```
