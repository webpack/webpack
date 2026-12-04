## tokenizes: tokens

```
for[0,3] ([4,5] name[5,8] .[8,9] name[9,12] name[13,15] [[16,17] ][17,18] )[18,19] ;[19,20] for[21,24] ([25,26] name[26,29] ([29,30] )[30,31] .[31,32] name[32,35] name[36,38] [[39,40] ][40,41] )[41,42] ;[42,43] for[44,47] ([48,49] name[49,52] `[52,53] template[53,53] `[53,54] .[54,55] name[55,58] name[59,61] [[62,63] ][63,64] )[64,65] ;[65,66] end=67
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
