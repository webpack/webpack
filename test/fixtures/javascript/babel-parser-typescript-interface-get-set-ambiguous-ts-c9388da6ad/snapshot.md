## tokenizes: tokens

```
name[0,9] name[10,13] {[14,15] name[18,21] name[24,27] ([27,28] )[28,29] :[29,30] name[31,37] ;[37,38] name[41,44] name[47,50] ([50,51] name[51,52] )[52,53] ;[53,54] }[55,56] end=57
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
