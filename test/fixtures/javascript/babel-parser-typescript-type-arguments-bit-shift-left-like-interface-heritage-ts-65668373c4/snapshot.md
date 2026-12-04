## tokenizes: tokens

```
name[0,9] name[10,11] extends[12,19] name[20,21] <</>>/>>>[21,23] name[23,24] </>/<=/>=[24,25] ([25,26] name[26,27] :[27,28] name[29,30] )[30,31] =>[32,34] void[35,39] </>/<=/>=[39,40] {[41,42] }[42,43] ;[43,44] end=45
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[0,9]:unexpected-reserved-word error[10,11]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'interface' is reserved (1:0)
```
