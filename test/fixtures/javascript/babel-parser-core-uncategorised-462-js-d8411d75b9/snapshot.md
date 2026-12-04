## tokenizes: tokens

```
name[0,1] :[1,2] while[3,8] ([9,10] true[10,14] )[14,15] {[16,17] ([18,19] function[19,27] ([28,29] )[29,30] {[31,32] continue[33,41] name[42,43] ;[43,44] }[45,46] )[46,47] ;[47,48] }[49,50] end=50
```

## parses: tree

```
undefined
```

## parses: errors

```
error[33,41]:illegal-break-continue
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unsyntactic continue (1:33)
```
