## tokenizes: tokens

```
name[0,9] name[10,11] {[12,13] }[13,14] ;[14,15] name[16,25] name[26,27] {[28,29] }[29,30] ;[30,31] end=32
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
