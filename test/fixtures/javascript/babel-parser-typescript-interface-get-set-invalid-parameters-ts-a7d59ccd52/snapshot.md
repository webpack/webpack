## tokenizes: tokens

```
name[0,9] name[10,13] {[14,15] name[18,21] name[22,25] ([25,26] name[26,31] )[31,32] :[32,33] name[34,40] ;[40,41] name[44,47] name[48,51] ([51,52] )[52,53] ;[53,54] }[55,56] end=57
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[0,9]:unexpected-reserved-word error[10,13]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'interface' is reserved (1:0)
```
