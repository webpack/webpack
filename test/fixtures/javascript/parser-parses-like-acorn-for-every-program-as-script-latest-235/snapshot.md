## tokenizes: tokens

```
for[0,3] ([4,5] const[5,10] name[11,12] ;[12,13] ;[14,15] )[15,16] {[17,18] }[18,19] end=19
```

## parses: tree

```
undefined
```

## parses: errors

```
error[12,13]:declaration-missing-initializer
```

## prints {"mode":"beautify"}: code

```
throws: Missing initializer in const declaration (1:12)
```
