## tokenizes: tokens

```
name[0,9] name[10,11] {[12,13] }[13,14] export[15,21] {[22,23] name[24,25] }[26,27] ;[27,28] end=28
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
