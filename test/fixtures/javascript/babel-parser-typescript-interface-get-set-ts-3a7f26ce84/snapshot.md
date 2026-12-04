## tokenizes: tokens

```
name[0,9] name[10,13] {[14,15] name[18,21] name[22,25] ([25,26] )[26,27] :[27,28] name[29,35] ;[35,36] name[39,42] name[43,46] ([46,47] name[47,48] )[48,49] ;[49,50] }[51,52] end=53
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
