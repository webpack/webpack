## tokenizes: tokens

```
for[0,3] ([4,5] +/-[5,6] name[6,7] in[8,10] {[11,12] }[12,13] )[13,14] ;[14,15] end=15
```

## parses: tree

```
undefined
```

## parses: errors

```
error[5,6]:invalid-lhs
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Assigning to rvalue (1:5)
```
