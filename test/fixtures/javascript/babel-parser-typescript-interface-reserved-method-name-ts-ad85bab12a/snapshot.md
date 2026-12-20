## tokenizes: tokens

```
name[0,9] name[10,11] {[12,13] catch[18,23] ([23,24] )[24,25] :[25,26] void[27,31] ;[31,32] }[33,34] end=35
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
