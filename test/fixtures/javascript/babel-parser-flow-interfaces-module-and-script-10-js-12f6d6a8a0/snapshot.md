## tokenizes: tokens

```
name[0,9] name[10,14] {[15,16] name[19,20] :[20,21] name[22,29] ;[29,30] name[33,39] ([40,41] )[41,42] :[42,43] void[44,48] ;[48,49] }[50,51] end=52
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[0,9]:unexpected-reserved-word error[10,14]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'interface' is reserved (1:0)
```
