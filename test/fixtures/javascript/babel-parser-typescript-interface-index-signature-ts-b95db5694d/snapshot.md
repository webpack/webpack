## tokenizes: tokens

```
name[0,9] name[10,11] {[12,13] [[18,19] name[19,20] :[20,21] name[22,28] ][28,29] :[29,30] name[31,37] ;[37,38] }[39,40] end=41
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
