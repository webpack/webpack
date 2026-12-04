## tokenizes: tokens

```
switch[0,6] ([7,8] name[8,9] )[9,10] {[11,12] default[13,20] :[20,21] continue[22,30] ;[30,31] }[32,33] end=33
```

## parses: tree

```
undefined
```

## parses: errors

```
error[22,30]:illegal-break-continue
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unsyntactic continue (1:22)
```
