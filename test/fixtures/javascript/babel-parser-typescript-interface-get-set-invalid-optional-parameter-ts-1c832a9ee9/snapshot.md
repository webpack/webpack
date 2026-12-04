## tokenizes: tokens

```
name[0,9] name[10,13] {[14,15] name[18,21] name[22,25] ([25,26] name[26,29] ?[29,30] :[30,31] name[32,38] )[38,39] ;[39,40] }[41,42] end=43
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
