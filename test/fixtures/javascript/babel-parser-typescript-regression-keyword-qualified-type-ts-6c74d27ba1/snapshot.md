## tokenizes: tokens

```
name[0,9] name[10,11] extends[12,19] name[20,21] .[21,22] if[22,24] {[25,26] }[26,27] name[28,32] name[33,34] =[35,36] typeof[37,43] this[44,48] .[48,49] this[49,53] ;[53,54] end=55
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
