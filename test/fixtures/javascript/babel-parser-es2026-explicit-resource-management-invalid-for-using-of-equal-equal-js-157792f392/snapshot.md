## tokenizes: tokens

```
for[0,3] ([4,5] name[5,10] name[11,13] ==/!=/===/!==[14,16] {[17,18] }[18,19] ;[19,20] ;[20,21] )[21,22] ;[22,23] end=24
```

## parses: tree

```
undefined
```

## parses: errors

```
error[14,16]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:14)
```
