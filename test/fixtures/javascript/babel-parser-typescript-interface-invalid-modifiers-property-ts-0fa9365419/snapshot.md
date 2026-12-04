## tokenizes: tokens

```
name[0,9] name[10,13] {[14,15] name[18,25] name[26,27] ;[27,28] name[31,37] name[38,39] ;[39,40] name[43,52] name[53,54] ;[54,55] name[58,64] name[65,66] ;[66,67] name[70,77] name[78,79] ;[79,80] name[83,91] name[92,93] ;[93,94] }[95,96] end=97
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
