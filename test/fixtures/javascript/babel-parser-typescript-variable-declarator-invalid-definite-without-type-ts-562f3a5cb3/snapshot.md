## tokenizes: tokens

```
var[0,3] name[4,5] !/~[5,6] ;[6,7] name[8,11] name[12,13] !/~[13,14] ;[14,15] const[16,21] name[22,23] !/~[23,24] ;[24,25] {[26,27] name[30,35] name[36,37] !/~[37,38] ;[38,39] name[42,47] name[48,53] name[54,56] !/~[56,57] ;[57,58] }[59,60] end=61
```

## parses: tree

```
undefined
```

## parses: errors

```
error[5,6]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:5)
```
