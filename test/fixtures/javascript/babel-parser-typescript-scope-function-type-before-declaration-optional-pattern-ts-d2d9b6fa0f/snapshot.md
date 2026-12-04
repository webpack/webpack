## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] {[11,12] }[12,13] ?[13,14] )[14,15] :[15,16] void[17,21] ;[21,22] function[23,31] name[32,33] ([33,34] )[34,35] {[36,37] }[37,38] export[40,46] {[47,48] name[49,50] }[51,52] ;[52,53] end=53
```

## parses: tree

```
undefined
```

## parses: errors

```
error[13,14]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:13)
```
