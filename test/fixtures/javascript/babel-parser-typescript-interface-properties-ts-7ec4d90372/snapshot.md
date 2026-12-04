## tokenizes: tokens

```
name[0,9] name[10,11] {[12,13] name[18,19] ;[19,20] name[25,26] :[26,27] name[28,34] ;[34,35] name[40,41] ?[41,42] :[42,43] name[44,50] ;[50,51] }[52,53] end=54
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
