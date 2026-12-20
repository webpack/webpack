## tokenizes: tokens

```
name[0,9] name[10,11] {[12,13] new[18,21] ([22,23] name[23,24] :[24,25] name[26,32] )[32,33] :[33,34] void[35,39] ;[39,40] }[41,42] end=43
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[0,9]:unexpected-reserved-word error[10,11]:unexpected-token
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'interface' is reserved (1:0)
```
